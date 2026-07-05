import { computed, onBeforeUnmount, onScopeDispose, ref, shallowRef } from "vue";

export const USB2SNES_KEYS = {
    OPCODE: "Opcode",
    SPACE: "Space",
    FLAGS: "Flags",
    OPERANDS: "Operands",
    RESULTS: "Results",
} as const;

export const USB2SNES_SPACES = {
    SNES: "SNES",
    CMD: "CMD",
} as const;

export const USB2SNES_OPCODES = {
    DEVICE_LIST: "DeviceList",
    ATTACH: "Attach",
    APP_VERSION: "AppVersion",
    NAME: "Name",
    CLOSE: "Close",
    INFO: "Info",
    BOOT: "Boot",
    MENU: "Menu",
    RESET: "Reset",
    BINARY: "Binary",
    STREAM: "Stream",
    FENCE: "Fence",
    GET_ADDRESS: "GetAddress",
    PUT_ADDRESS: "PutAddress",
    PUT_IPS: "PutIPS",
    GET_FILE: "GetFile",
    PUT_FILE: "PutFile",
    LIST: "List",
    REMOVE: "Remove",
    RENAME: "Rename",
    MAKE_DIR: "MakeDir",
} as const;

export type USB2SNESSpace = (typeof USB2SNES_SPACES)[keyof typeof USB2SNES_SPACES];
export type USB2SNESOpcode = (typeof USB2SNES_OPCODES)[keyof typeof USB2SNES_OPCODES] | string;
export type USB2SNESResponse = unknown | DataView;
export type USB2SNESStatus = "CLOSED" | "CONNECTING" | "OPEN" | "ATTACHED" | "ERROR";

export interface USB2SNESResponseMap {
    [USB2SNES_OPCODES.DEVICE_LIST]: string[];
    [USB2SNES_OPCODES.GET_ADDRESS]: DataView;
    [USB2SNES_OPCODES.APP_VERSION]: string[];
    [USB2SNES_OPCODES.LIST]: string[];
}

export type USB2SNESResponseFor<TOpcode extends USB2SNESOpcode> =
    TOpcode extends keyof USB2SNESResponseMap ? USB2SNESResponseMap[TOpcode] : USB2SNESResponse;

interface CommandPayload {
    opcode: USB2SNESOpcode;
    operands: string[];
    flags: string[];
    space: USB2SNESSpace;
}

interface QueuedCommand extends CommandPayload {
    resolve: (value: USB2SNESResponse) => void;
}

interface UseUSB2SNESOptions {
    autoConnect?: boolean;
}

interface USB2SNESWatcher {
    address: number;
    length: number;
    interval: number;
    callback: (data: DataView) => void;
    timeoutId: ReturnType<typeof setTimeout> | null;
    stopped: boolean;
    running: boolean;
}

interface UseMemoryOptions {
    interval?: number;
    immediate?: boolean;
}


export interface MemoryTree<MetaData = never> extends MemoryTreeBranch<MetaData> {
    start: number,
    end: number,
}

export interface MemoryTreeBranch<MetaData = never> {
    name: string,
    content: (MemoryTreeLeaf<MetaData> | MemoryTreeBranch<MetaData>)[]
}

export interface LeafValues {
    [key: string]: LeafValue | LeafValues;
}

export type LeafValue = string | number | boolean | undefined
export type LeafValueMap = Record<number, LeafValue>

export type LeafParseReturn = "boolean" | "integer" | LeafValueMap
export type LeafParse = LeafParseReturn | ((value: number) => LeafValue)

export interface MemoryTreeLeaf<MetaData extends any = never> {
    name: string,
    offset?: number,
    bitfield?: number, // Used for bitfields from lower to higher bits, can only be used for boolean values
    length?: 1 | 2 | 4, // if length is not specified, it is assumed to be 1
    parse?: LeafParse, // if type is not specified, it is assumed to be boolean
    metadata?: MetaData
}


function parseMemoryTreeBranch<Metadata, Branch extends MemoryTreeBranch<Metadata>>(branch: Branch, value: DataView, baseOffset: number = 0) {
    var data: LeafValues = {};

    for (const item of branch.content) {
        if ("content" in item) {
            data[item.name] = parseMemoryTreeBranch(item, value, baseOffset);
        }

        if ("offset" in item && item.offset !== undefined) {
            const offset = baseOffset + item.offset;
            const length = item.length ?? 1;
            const parse = item.parse ?? "boolean";
            let rawValue: number;
            switch (length) {
                case 1:
                    rawValue = value.getUint8(offset);
                    break;
                case 2:
                    rawValue = value.getUint16(offset, true);
                    break;
                case 4:
                    rawValue = value.getUint32(offset, true);
                    break;
            }
            
            switch (parse) {
                case "boolean":
                    if ("bitfield" in item && item.bitfield !== undefined) {
                        const bitValue = (rawValue & (1 << item.bitfield)) !== 0;
                        data[item.name] = bitValue;
                    } else {
                        data[item.name] = rawValue !== 0;
                    }
                    break;
                case "integer":
                    data[item.name] = rawValue;
                    break;
                default:
                    if (typeof parse === "function") {
                        data[item.name] = parse(rawValue);
                    } else if (typeof parse === "object") {
                        data[item.name] = parse[rawValue];
                    }
            }
        }
    }
    return data;
}

function isLeafValues(value: LeafValue | LeafValues): value is LeafValues {
    return typeof value === "object" && value !== null;
}

interface ChangedLeafValue {
    path: string[];
    previous: any;
    current: any;
}

function collectChangedLeafPaths(previous: LeafValues, current: LeafValues, path: string[] = []): ChangedLeafValue[] {
    const modified: ChangedLeafValue[] = [];

    const keys = new Set([...Object.keys(previous), ...Object.keys(current)]);
    for (const key of keys) {
        const previousValue = previous[key];
        const currentValue = current[key];
        const nextPath = [...path, key];

        if (previousValue === undefined || currentValue === undefined) {
            if (previousValue !== currentValue) {
                modified.push({ path: nextPath, previous: previousValue, current: currentValue });
            }
            continue;
        }

        if (isLeafValues(previousValue) && isLeafValues(currentValue)) {
            modified.push(...collectChangedLeafPaths(previousValue, currentValue, nextPath));
            continue;
        }

        if (previousValue !== currentValue) {
            modified.push({ path: nextPath, previous: previousValue, current: currentValue });
        }
    }

    return modified;
}

const MIN_WATCH_INTERVAL = 1000 / 60;

/**
 * Vue composable wrapper for the USB2SNES WebSocket client.
 * Based on https://github.com/djrideout/node-usb2snes-client
 */
export function useUSB2SNES(addr: string, options: UseUSB2SNESOptions = {}) {
    const ws = shallowRef<WebSocket | null>(null);
    const status = ref<USB2SNESStatus>("CLOSED");
    const data = ref<USB2SNESResponse | null>(null);
    const errorMessage = ref("");
    const isOpen = computed(() => status.value === "OPEN");
    const isAttached = computed(() => status.value === "ATTACHED");

    const commands: QueuedCommand[] = [];
    const watchers = new Map<number, USB2SNESWatcher>();
    let connectPromise: Promise<WebSocket> | null = null;
    let nextWatcherId = 1;
    let processing = false;

    /**
     * Serialize and send a single USB2SNES command frame.
     */
    const sendInternal = (command: CommandPayload): void => {
        if (!ws.value || ws.value.readyState !== WebSocket.OPEN) {
            throw new Error("USB2SNES socket is not open");
        }

        const payload: Record<string, unknown> = {
            [USB2SNES_KEYS.OPCODE]: command.opcode,
            [USB2SNES_KEYS.SPACE]: command.space,
        };

        if (command.operands.length > 0) {
            payload[USB2SNES_KEYS.OPERANDS] = command.operands;
        }
        if (command.flags.length > 0) {
            payload[USB2SNES_KEYS.FLAGS] = command.flags;
        }

        ws.value.send(JSON.stringify(payload));

        switch (command.opcode) {
            case USB2SNES_OPCODES.ATTACH:
                status.value = "ATTACHED";
                break;
        }
    };

    /**
     * Resolve the oldest queued command when a response arrives.
     */
    const onMessage = (event: MessageEvent<string | ArrayBuffer>): void => {
        const command = commands.shift();
        if (!command) {
            processing = false;
            return;
        }

        let result: USB2SNESResponse;
        if (typeof event.data === "string") {
            try {
                const parsed = JSON.parse(event.data) as Record<string, unknown>;
                result = parsed[USB2SNES_KEYS.RESULTS] ?? parsed;
            } catch {
                result = event.data;
            }
        } else {
            result = new DataView(event.data);
        }

        data.value = result;
        command.resolve(result);

        if (commands.length > 0) {
            sendInternal(commands[0]!);
        } else {
            processing = false;
        }
    };

    /**
     * Start the queue processor if no command is currently in flight.
     */
    const processCommands = (): void => {
        if (processing || commands.length === 0) {
            return;
        }

        processing = true;
        sendInternal(commands[0]!);
    };

    /**
     * Open the WebSocket connection if it is not already open.
     */
    const open = async (): Promise<WebSocket> => {
        if (ws.value && ws.value.readyState === WebSocket.OPEN) {
            return ws.value;
        }

        if (connectPromise) {
            return connectPromise;
        }

        status.value = "CONNECTING";
        errorMessage.value = "";

        connectPromise = new Promise<WebSocket>((resolve, reject) => {
            try {
                const nextWs = new WebSocket(addr);
                nextWs.binaryType = "arraybuffer";

                const cleanup = () => {
                    nextWs.removeEventListener("error", onError);
                    nextWs.removeEventListener("open", onOpen);
                };

                const onError = (event: Event) => {
                    cleanup();
                    status.value = "ERROR";
                    const message = event instanceof ErrorEvent && event.message ? `: ${event.message}` : "";
                    errorMessage.value = `Error connecting to USB2SNES server${message}`;
                    reject(new Error(errorMessage.value));
                };

                const onOpen = () => {
                    cleanup();
                    ws.value = nextWs;
                    ws.value.addEventListener("message", onMessage);
                    ws.value.addEventListener("close", onClose);
                    status.value = "OPEN";
                    resolve(nextWs);
                };

                const onClose = (event: CloseEvent) => {
                    ws.value = null;
                    processing = false;
                    commands.length = 0;
                    status.value = "CLOSED";
                    if (event.code !== 1000) {
                        errorMessage.value = `Connection closed (${event.code})${event.reason ? `: ${event.reason}` : ""}`;
                    }
                };

                nextWs.addEventListener("error", onError);
                nextWs.addEventListener("open", onOpen);
            } catch (error) {
                status.value = "ERROR";
                const message = error instanceof Error && error.message ? `: ${error.message}` : "";
                errorMessage.value = `Error creating USB2SNES client${message}`;
                reject(error instanceof Error ? error : new Error(errorMessage.value));
            }
        }).finally(() => {
            connectPromise = null;
        });

        return connectPromise;
    };

    /**
     * Close the WebSocket connection and clear the current queue.
     */
    const close = (): void => {
        const nextWs = ws.value;
        stopAllWatchers();

        if (!nextWs) {
            return;
        }

        nextWs.removeEventListener("message", onMessage);

        if (nextWs.readyState === WebSocket.OPEN) {
            sendImmediate(USB2SNES_OPCODES.CLOSE);
        }

        nextWs.close();
        ws.value = null;
        processing = false;
        commands.length = 0;
        status.value = "CLOSED";
    };

    /**
     * Send a command and resolve with the next response frame.
     */
    const send = async <TOpcode extends USB2SNESOpcode>(
        opcode: TOpcode,
        operands: string[] = [],
        flags: string[] = [],
        space: USB2SNESSpace = USB2SNES_SPACES.SNES,
    ): Promise<USB2SNESResponseFor<TOpcode>> => {
        await open();

        const response = await new Promise<USB2SNESResponse>((resolve) => {
            commands.push({
                opcode,
                operands,
                flags,
                space,
                resolve,
            });
            processCommands();
        });

        data.value = response;
        return response as USB2SNESResponseFor<TOpcode>;
    };

    /**
     * Send a command without waiting for a response.
     */
    const sendImmediate = (
        opcode: USB2SNESOpcode,
        operands: string[] = [],
        flags: string[] = [],
        space: USB2SNESSpace = USB2SNES_SPACES.SNES,
    ): void => {
        sendInternal({
            opcode,
            operands,
            flags,
            space,
        });
    };

    const read = (address: number, length: number = 1): Promise<DataView> => {
        return send(
            USB2SNES_OPCODES.GET_ADDRESS,
            [(0xf50000 + (address - 0x7e0000)).toString(16), length.toString(16)],
            [],
            USB2SNES_SPACES.SNES
        );
    };

    /**
     * Stop a single memory watcher by its identifier.
     */
    const stopWatcher = (watcherId: number): void => {
        const watcher = watchers.get(watcherId);
        if (!watcher) {
            return;
        }

        watcher.stopped = true;
        if (watcher.timeoutId) {
            clearTimeout(watcher.timeoutId);
            watcher.timeoutId = null;
        }

        watchers.delete(watcherId);
    };

    /**
     * Stop all active memory watchers.
     */
    const stopAllWatchers = (): void => {
        for (const watcherId of watchers.keys()) {
            stopWatcher(watcherId);
        }
    };

    /**
     * Poll a memory address repeatedly and return the watcher identifier.
     */
    const createWatcher = (
        callback: (data: DataView) => void,
        address: number,
        length: number = 1,
        interval: number = 500,
    ): number => {
        const resolvedInterval = Math.max(interval, MIN_WATCH_INTERVAL);
        const watcherId = nextWatcherId++;

        const watcher: USB2SNESWatcher = {
            address,
            length,
            interval: resolvedInterval,
            callback,
            timeoutId: null,
            stopped: false,
            running: false,
        };

        const scheduleNextTick = () => {
            if (watcher.stopped) {
                return;
            }

            watcher.timeoutId = setTimeout(runTick, watcher.interval);
        };

        const runTick = async () => {
            if (watcher.stopped || watcher.running || status.value !== "ATTACHED") {
                scheduleNextTick();
                return;
            }

            watcher.running = true;

            try {
                const data = await read(watcher.address, watcher.length);
                if (!watcher.stopped) {
                    watcher.callback(data);
                }
            } finally {
                watcher.running = false;
                scheduleNextTick();
            }
        };

        watchers.set(watcherId, watcher);
        void runTick();

        return watcherId;
    };

    /**
     * Bind a memory address to a reactive ref that updates automatically.
     */
    const useMemory = (
        address: number,
        length: number = 1,
        options: UseMemoryOptions = {},
    ) => {
        const value = ref<DataView | null>(null);
        const watcherId = ref<number | null>(null);
        const isWatching = computed(() => watcherId.value !== null);
        const interval = options.interval ?? 500;
        const immediate = options.immediate ?? true;

        const stop = () => {
            if (watcherId.value === null) {
                return;
            }

            stopWatcher(watcherId.value);
            watcherId.value = null;
        };

        const start = () => {
            stop();
            watcherId.value = createWatcher((data: DataView) => {
                value.value = data;
            }, address, length, interval);
        };

        if (immediate) {
            start();
        }

        onScopeDispose(() => {
            stop();
        });

        return {
            value,
            watcherId,
            isWatching,
            start,
            stop,
            refresh: async () => {
                const data = await read(address, length);
                value.value = data;
                return data;
            },
        };
    };

    const useMemoryTree = <Metadata, Tree extends MemoryTree<Metadata>>(tree: Tree, options: UseMemoryOptions = {}) => {

        var memory = useMemory(tree.start, tree.end - tree.start + 1, {
            immediate: true,
            interval: 1000,
        });

        var data = ref({});
        var changed = ref<ChangedLeafValue[]>([]);
        let previousData: LeafValues | null = null;

        watch(memory.value, (newValue) => {
            if (!newValue) {
                return;
            }
            const newData = parseMemoryTreeBranch(tree, newValue);
            changed.value = previousData ? collectChangedLeafPaths(previousData, newData) : [];
            console.log("changed", JSON.stringify(changed.value));
            data.value = newData;
            previousData = newData;
        });

        return {
            memory,
            data,
            changed,
        }
    };



    if (options.autoConnect) {
        void open();
    }

    onBeforeUnmount(() => {
        close();
    });

    return {
        ws,
        status,
        isOpen,
        isAttached,
        data,
        errorMessage,
        open,
        close,
        send,
        sendImmediate,
        read,
        useMemory,
        createWatcher,
        stopWatcher,
        stopAllWatchers,
        useMemoryTree,
    };
}
