// Used Memory offset from https://github.com/KatDevsGames/z3randomizer/blob/master/sram.asm

interface MemoryTree extends MemoryTreeBranch {
    start: number,
    end: number,
}

interface MemoryTreeBranch {
    name: string,
    content: (MemoryTreeLeaf | MemoryTreeBranch)[]
}

type LeafValue = string | number | boolean | undefined
type LeafValueMap = Record<number, LeafValue>

type LeafParseReturn = "boolean" | "integer" | LeafValueMap
type LeafParse = LeafParseReturn | ((value: number) => LeafValue)

interface CristalMetadata {
    type: "cristal",
    index: number,
    dungeon: string,
    color: "red" | "blue"
}

interface PendentMetadata {
    type: "pendent",
    color: "green" | "blue" | "red"
}


type Metadata = CristalMetadata | PendentMetadata

interface MemoryTreeLeaf {
    name: string,
    offset: number,
    bitfield?: number, // Used for bitfields from lower to higher bits, can only be used for boolean values
    length?: number, // if length is not specified, it is assumed to be 1
    parse?: LeafParse, // if type is not specified, it is assumed to be boolean
    metadata?: Metadata
}

const BottleContents: LeafValueMap = {
    0x01: "Mushroom", // Not sure what is this
    0x02: "Empty Bottle",
    0x03: "Red Potion",
    0x04: "Green Potion",
    0x05: "Blue Potion",
    0x06: "Fairy",
    0x07: "Bee",
    0x08: "Good Bee"
}

function dungeon(name: string, index: number): MemoryTreeBranch {
    return {
        name,
        content: [
            { name: "Map", offset: 0x28, length: 2, bitfield: index },
            { name: "Compass", offset: 0x24, length: 2, bitfield: index },
            { name: "Big key", offset: 0x26, length: 2, bitfield: index },
            { name: "Small keys", offset: 0x3C + index, parse: "integer" },
            { name: "Absorbed keys", offset: 0x170 + index, parse: "integer" },
            { name: "Locations checked", offset: 0x180 + index, parse: "integer" },
            { name: "Collected keys", offset: 0x1A0 + index, parse: "integer" },
        ]
    }
}

function pendant(name: string, color: PendentMetadata["color"], bitfield: number): MemoryTreeLeaf {
    return {
        name: `Pendent of ${name} (${color})`,
        offset: 0x34,
        bitfield,
        metadata: { type: "pendent", color }
    }
}

function cristal(index: number, dungeon: string, color: CristalMetadata["color"], bitfield: number): MemoryTreeLeaf {
    return {
        name: `Crystal ${index} (${dungeon}) (${color})`,
        offset: 0x3A,
        bitfield,
        metadata: { type: "cristal", index, dungeon, color }
    }
}


export const ALTTP: MemoryTree = {
    start: 0x7EF340,
    end: 0x7EF4FF,
    name: "ALTTP",
    content: [
        {
            name: "Player",
            content: [
                { name: "Bonk", offset: 0xE0, parse: "integer" },

                { name: "Rupees spent", offset: 0xEB, length: 2, parse: "integer" },
                { name: "Damage taken", offset: 0x12A, length: 2, parse: "integer" },
                { name: "Magic used", offset: 0x12C, length: 2, parse: "integer" },

                { name: "Flute used", offset: 0x10B, parse: "integer" },

                { name: "Total item counter", offset: 0xE3, length: 2, parse: "integer" },
                { name: "Chests opened", offset: 0x102, parse: "integer" },
                { name: "Chest turn", offset: 0x128, parse: "integer" },

                { name: "Save and quit", offset: 0xED, parse: "integer" },
                { name: "Total deaths", offset: 0x109, length: 2, parse: "integer" },
                { name: "Total play time (in second)", offset: 0xC1, length: 4, parse: value => value / 60.0988 },

                { name: "Total loop frames", offset: 0xD1, length: 4, parse: "integer" },
                { name: "Total NMI frames", offset: 0xC1, length: 4, parse: "integer" },
                { name: "Total menu frames", offset: 0xBB, length: 4, parse: "integer" },

                { name: "Overworld mirror", offset: 0xFA, parse: "integer" },
                { name: "Dungeon mirror", offset: 0xFB, parse: "integer" },
                { name: "Screen transitions", offset: 0xFB, length: 2, parse: "integer" },

            ]
        },
        {
            name: "Consumables",
            content: [
                { name: "Ruppes", offset: 0x20, length: 2, parse: "integer" },

                { name: "Maximum Bombs", offset: 0x30, parse: "integer" },
                { name: "Current Bombs", offset: 0x03, parse: "integer" },

                { name: "Maximum Arrow", offset: 0x31, parse: "integer" },
                { name: "Current Arrow", offset: 0x37, parse: "integer" },

                { name: "Maximum Health", offset: 0x2C, parse: (value) => value / 8 },
                { name: "Current Health", offset: 0x2D, parse: (value) => value / 8 },

                { name: "Maximum Magic", offset: 0x2F, parse: (_value) => 0x80 },
                { name: "Current Magic", offset: 0x2E, parse: "integer" },

                { name: "Current generic keys", offset: 0x4B, parse: "integer" },
            ]
        },
        {
            name: "Equipement",
            content: [
                // Used Bow at offset 0x00
                // Used Boomerang at offset 0x01
                { name: "Blue Boomerang", offset: 0x4D, bitfield: 0 },
                { name: "Red Boomerang", offset: 0x4D, bitfield: 1 },
                { name: "Mushroom", offset: 0x4D, parse: (value) => (value & 1 << 2) === 1 << 2 ? true : (value & 1 << 4) === 1 << 4 ? "Given to witch" : undefined },

                { name: "Magic Powder", offset: 0x4D, bitfield: 3 },

                { name: "Flute", offset: 0x4D, parse: (value) => (value & 1 << 6) === 1 << 6 ? "Inactive" : (value & 1 << 7) === 1 << 7 ? "Active" : undefined },

                {
                    name: "Bow", offset: 0x4F, parse: (value) => {
                        var silverUpgrade = (value & 1 << 6) === 1 << 6
                        if ((value & 1 << 7) === 1 << 7) {
                            return silverUpgrade ? "Bow & Silver Arrows" : "Bow"
                        } else {
                            return silverUpgrade ? "Silver Arrows" : undefined
                        }
                    }
                },

                { name: "Hookshot", offset: 0x02 },
                // Bombs in Consumables at offset 0x03
                // Mushroom / Magic Powder at offset 0x04
                { name: "Fire Rod", offset: 0x05 },
                { name: "Ice Rod", offset: 0x06 },
                { name: "Bombos", offset: 0x07 },
                { name: "Ether", offset: 0x08 },
                { name: "Quake", offset: 0x09 },
                { name: "Lamp", offset: 0x0A },
                { name: "Hammer", offset: 0x0B },
                // Flute / Shovel at offset 0x0C
                { name: "Bug Catching Net", offset: 0x0D },
                { name: "Book of Mudora", offset: 0x0E },
                // Selected Bottle index at offset 0x0F
                { name: "Cane of Somaria", offset: 0x10 },
                { name: "Cane of Byrna", offset: 0x11 },
                { name: "Magic Cape", offset: 0x12 },
                {
                    name: "Mirror", offset: 0x13, parse: {
                        0x01: "Scroll",
                        0x02: "Magic Mirror",
                    }
                },
                {
                    name: "Glove", offset: 0x14, parse: {
                        0x01: "Power Glove",
                        0x02: "Titans Mitts"
                    }
                },
                { name: "Pegasus Boots", offset: 0x15 },
                { name: "Flippers", offset: 0x16 },
                { name: "Moon Pearl", offset: 0x17 },
                // Unused offset 0x18
                {
                    name: "Sword", offset: 0x19, parse: {
                        0x01: "Fighter",
                        0x02: "Master",
                        0x03: "Tempered",
                        0x04: "Golden"
                    }
                },
                {
                    name: "Shield", offset: 0x1A, parse: {
                        0x01: "Fighter",
                        0x02: "Red",
                        0x03: "Mirror"
                    }
                },
                {
                    name: "Mail", offset: 0x1B, parse: {
                        0x00: "Green",
                        0x01: "Blue",
                        0x02: "Red"
                    }
                },
                { name: "Bottle One", offset: 0x1C, parse: BottleContents },
                { name: "Bottle Two", offset: 0x1D, parse: BottleContents },
                { name: "Bottle Three", offset: 0x1E, parse: BottleContents },
                { name: "Bottle Four", offset: 0x1F, parse: BottleContents },
                // Rupees in Consumables at offset 0x20
            ]
        },
        {
            name: "Dungeons",
            content: [
                // The index are not in the same order as the dungeons in the game
                // What the difference between Sewers and Hyrule castle ??
                dungeon("Sewers", 0),
                dungeon("Hyrule Castle", 1),
                // Light world dungeons
                dungeon("Eastern Palace", 2),
                dungeon("Desert Palace", 3),
                dungeon("Tower of Hera", 10),

                dungeon("Castle Tower", 4),

                // Dark world dungeons
                dungeon("Palace of Darkness", 6),
                dungeon("Swamp Palace", 5),
                dungeon("Skull Woods", 8),
                dungeon("Thieves Town", 11),
                dungeon("Ice Palace", 9),
                dungeon("Misery Mire", 7),
                dungeon("Turtle Rock", 12),

                dungeon("Ganon's Tower", 13)
            ]
        },
        {
            name: "Dungeons prices",
            content: [
                pendant("Courage", "green", 5),
                pendant("Power", "blue", 6),
                pendant("Wisdom", "red", 7),
                cristal(1, "Palace of Darkness", "blue", 6),
                cristal(2, "Swamp Palace", "blue", 3),
                cristal(3, "Skull Woods", "blue", 1),
                cristal(4, "Thieves Town", "blue", 2),
                cristal(5, "Ice Palace", "red", 5),
                cristal(6, "Misery Mire", "red", 7),
                cristal(7, "Turtle Rock", "blue", 4),
            ]
        }
    ],

}
