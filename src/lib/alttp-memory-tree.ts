// Used Memory offset from https://github.com/KatDevsGames/z3randomizer/blob/master/sram.asm


// Vanilla offsets
const EquipmentWRAM = 0x7EF340
const BowEquipment = 0x7EF340
const BoomerangEquipment = 0x7EF341
const HookshotEquipment = 0x7EF342
const BombsEquipment = 0x7EF343
const PowderEquipment = 0x7EF344
const FireRodEquipment = 0x7EF345
const IceRodEquipment = 0x7EF346
const BombosEquipment = 0x7EF347
const EtherEquipment = 0x7EF348
const QuakeEquipment = 0x7EF349
const LampEquipment = 0x7EF34A
const HammerEquipment = 0x7EF34B
const FluteEquipment = 0x7EF34C
const BugNetEquipment = 0x7EF34D
const BookOfMudoraEquipment = 0x7EF34E
const BottleIndex = 0x7EF34F
const SomariaEquipment = 0x7EF350
const ByrnaEquipment = 0x7EF351
const CapeEquipment = 0x7EF352
const MirrorEquipment = 0x7EF353
const GloveEquipment = 0x7EF354
const BootsEquipment = 0x7EF355
const FlippersEquipment = 0x7EF356
const MoonPearlEquipment = 0x7EF357
const SwordEquipment = 0x7EF359
const ShieldEquipment = 0x7EF35A
const ArmorEquipment = 0x7EF35B
const BottleContentsOne = 0x7EF35C
const BottleContentsTwo = 0x7EF35D
const BottleContentsThree = 0x7EF35E
const BottleContentsFour = 0x7EF35F
const CurrentRupees = 0x7EF360
const DisplayRupees = 0x7EF362

const CompassField = 0x7EF364
const BigKeyField = 0x7EF366
const MapField = 0x7EF368

const HeartPieceQuarter = 0x7EF36B
const MaximumHealth = 0x7EF36C
const CurrentHealth = 0x7EF36D
const CurrentMagic = 0x7EF36E
const CurrentSmallKeys = 0x7EF36F
const BombCapacity = 0x7EF370
const ArrowCapacity = 0x7EF371
const HeartsFiller = 0x7EF372
const MagicFiller = 0x7EF373
const PendantsField = 0x7EF374
const BombsFiller = 0x7EF375
const ArrowsFiller = 0x7EF376
const CurrentArrows = 0x7EF377
const AbilityFlags = 0x7EF379
const CrystalsField = 0x7EF37A
const MagicConsumption = 0x7EF37B

const DungeonKeys = 0x7EF37C
const SewerKeys = 0x7EF37C
const HyruleCastleKeys = 0x7EF37D
const EasternKeys = 0x7EF37E
const DesertKeys = 0x7EF37F
const CastleTowerKeys = 0x7EF380
const SwampKeys = 0x7EF381
const PalaceOfDarknessKeys = 0x7EF382
const MireKeys = 0x7EF383
const SkullWoodsKeys = 0x7EF384
const IcePalaceKeys = 0x7EF385
const HeraKeys = 0x7EF386
const ThievesTownKeys = 0x7EF387
const TurtleRockKeys = 0x7EF388
const GanonsTowerKeys = 0x7EF389
const CurrentGenericKeys = 0x7EF38B

const ProgressIndicator = 0x7EF3C5
const ProgressFlags = 0x7EF3C6
const MapIcons = 0x7EF3C7
const StartingEntrance = 0x7EF3C8
const NpcFlagsVanilla = 0x7EF3C9
const CurrentWorld = 0x7EF3CA
const FollowerIndicator = 0x7EF3CC
const FollowerXCoord = 0x7EF3CD
const FollowerYCoord = 0x7EF3CF
const DroppedFollowerIndoors = 0x7EF3D1
const DroppedFollowerLayer = 0x7EF3D2
const FollowerDropped = 0x7EF3D3
const FileNameVanillaWRAM = 0x7EF3D9
const FileValidity = 0x7EF3E1
const InverseChecksumWRAM = 0x7EF4FE


// Randomizer offsets
const InventoryTracking = 0x7EF38C
const BowTracking = 0x7EF38E
const ItemLimitCounts = 0x7EF390

const GameCounter = 0x7EF3FF
const PostGameCounter = 0x7EF401
const CompassCountDisplay = 0x7EF403
const Aga2Duck = 0x7EF40F
const NpcFlags = 0x7EF410
const MapOverlay = 0x7EF414
const HudFlag = 0x7EF416
const IgnoreFaeries = 0x7EF416
const HasGroveItem = 0x7EF416
const GeneralFlags = 0x7EF416
const HighestSword = 0x7EF417
const GoalCounter = 0x7EF418
const ProgrammableItemOne = 0x7EF41A
const ProgrammableItemTwo = 0x7EF41C
const ProgrammableItemThree = 0x7EF41E
const BonkCounter = 0x7EF420
const YAItemCounter = 0x7EF421
const HighestShield = 0x7EF422
const TotalItemCounter = 0x7EF423
const SwordBossKills = 0x7EF425
const BigKeysBigChests = 0x7EF427
const MapsCompasses = 0x7EF428
const PendantCounter = 0x7EF429
const PreGTBKLocations = 0x7EF42A
const RupeesSpent = 0x7EF42B
const SaveQuitCounter = 0x7EF42D
const LoopFrames = 0x7EF42E
const PreBootsLocations = 0x7EF432
const PreMirrorLocations = 0x7EF434
const PreFluteLocations = 0x7EF436
const OverworldMirrors = 0x7EF43A
const UnderworldMirrors = 0x7EF43B
const ScreenTransitions = 0x7EF43C
const NMIFrames = 0x7EF43E
const ChestsOpened = 0x7EF442
const StatsLocked = 0x7EF443
const MenuFrames = 0x7EF444
const HeartContainerCounter = 0x7EF448
const DeathCounter = 0x7EF449
const FluteCounter = 0x7EF44B
const RNGItem = 0x7EF450
const SwordlessBossKills = 0x7EF452
const FaerieRevivalCounter = 0x7EF453
const ChallengeTimer = 0x7EF454
const SwordTime = 0x7EF458
const BootsTime = 0x7EF45C
const FluteTime = 0x7EF460
const MirrorTime = 0x7EF464
const ChestTurnCounter = 0x7EF468
const CapacityUpgrades = 0x7EF469
const DamageCounter = 0x7EF46A
const MagicCounter = 0x7EF46C
const HighestMail = 0x7EF46E
const SmallKeyCounter = 0x7EF46F
const HeartPieceCounter = 0x7EF470
const DungeonsCompleted = 0x7EF472
const MapCountDisplay = 0x7EF474
const CrystalCounter = 0x7EF476

const ServiceSequence = 0x7EF4A0
const ServiceSequenceRx = 0x7EF4A0
const ServiceSequenceTx = 0x7EF4A8

const DungeonAbsorbedKeys = 0x7EF4B0
const SewerAbsorbedKeys = 0x7EF4B0
const HCAbsorbedKeys = 0x7EF4B1
const EPAbsorbedKeys = 0x7EF4B2
const DPAbsorbedKeys = 0x7EF4B3
const CTAbsorbedKeys = 0x7EF4B4
const SPAbsorbedKeys = 0x7EF4B5
const PDAbsorbedKeys = 0x7EF4B6
const MMAbsorbedKeys = 0x7EF4B7
const SWAbsorbedKeys = 0x7EF4B8
const IPAbsorbedKeys = 0x7EF4B9
const THAbsorbedKeys = 0x7EF4BA
const TTAbsorbedKeys = 0x7EF4BB
const TRAbsorbedKeys = 0x7EF4BC
const GTAbsorbedKeys = 0x7EF4BD
const DungeonLocationsChecked = 0x7EF4C0
const SewersLocations = 0x7EF4C0
const HCLocations = 0x7EF4C1
const EPLocations = 0x7EF4C2
const DPLocations = 0x7EF4C3
const CTLocations = 0x7EF4C4
const SPLocations = 0x7EF4C5
const PDLocations = 0x7EF4C6
const MMLocations = 0x7EF4C7
const SWLocations = 0x7EF4C8
const IPLocations = 0x7EF4C9
const THLocations = 0x7EF4CA
const TTLocations = 0x7EF4CB
const TRLocations = 0x7EF4CC
const GTLocations = 0x7EF4CD
const DungeonCollectedKeys = 0x7EF4E0
const SewerCollectedKeys = 0x7EF4E0
const HCCollectedKeys = 0x7EF4E1
const EPCollectedKeys = 0x7EF4E2
const DPCollectedKeys = 0x7EF4E3
const CTCollectedKeys = 0x7EF4E4
const SPCollectedKeys = 0x7EF4E5
const PDCollectedKeys = 0x7EF4E6
const MMCollectedKeys = 0x7EF4E7
const SWCollectedKeys = 0x7EF4E8
const IPCollectedKeys = 0x7EF4E9
const THCollectedKeys = 0x7EF4EA
const TTCollectedKeys = 0x7EF4EB
const TRCollectedKeys = 0x7EF4EC
const GTCollectedKeys = 0x7EF4ED
const FileMarker = 0x7EF4F0

const ExtendedSaveDataWRAM = 0x7F6000
const ExtendedFileNameWRAM = 0x7F6000
const RoomPotData = 0x7F6018
const SpritePotData = 0x7F6268
const PurchaseCounts = 0x7F64B8
const PrivateBlockPersistent = 0x7F6518

import type { LeafValueMap, MemoryTree, MemoryTreeBranch, MemoryTreeLeaf } from "./usb2snes-client"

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

type AlttpMetadata = CristalMetadata | PendentMetadata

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
            { name: "Map", offset: MapField - EquipmentWRAM, length: 2, bitfield: index },
            { name: "Compass", offset: CompassField - EquipmentWRAM, length: 2, bitfield: index },
            { name: "Big key", offset: BigKeyField - EquipmentWRAM, length: 2, bitfield: index },
            { name: "Small keys", offset: DungeonKeys - EquipmentWRAM + index, parse: "integer" },
            { name: "Absorbed keys", offset: DungeonAbsorbedKeys - EquipmentWRAM + index, parse: "integer" },
            { name: "Locations checked", offset: DungeonLocationsChecked - EquipmentWRAM + index, parse: "integer" },
            { name: "Collected keys", offset: DungeonCollectedKeys - EquipmentWRAM + index, parse: "integer" },
        ]
    }
}

function pendant(name: string, color: PendentMetadata["color"], bitfield: number): MemoryTreeLeaf<PendentMetadata> {
    return {
        name: `Pendent of ${name} (${color})`,
        offset: PendantsField - EquipmentWRAM,
        bitfield,
        metadata: { type: "pendent", color }
    }
}

function cristal(index: number, dungeon: string, color: CristalMetadata["color"], bitfield: number): MemoryTreeLeaf<CristalMetadata> {
    return {
        name: `Crystal ${index} (${dungeon}) (${color})`,
        offset: CrystalsField - EquipmentWRAM,
        bitfield,
        metadata: { type: "cristal", index, dungeon, color }
    }
}


export const ALTTP: MemoryTree<AlttpMetadata> = {
    start: EquipmentWRAM,
    end: 0x7EF4FF,
    name: "ALTTP",
    content: [
        {
            name: "Player",
            content: [
                { name: "Bonk", offset: BonkCounter - EquipmentWRAM, parse: "integer" },

                { name: "Rupees spent", offset: RupeesSpent - EquipmentWRAM, length: 2, parse: "integer" },
                { name: "Damage taken", offset: DamageCounter - EquipmentWRAM, length: 2, parse: "integer" },
                { name: "Magic used", offset: MagicCounter - EquipmentWRAM, length: 2, parse: "integer" },

                { name: "Flute used", offset: FluteCounter - EquipmentWRAM, parse: "integer" },

                { name: "Total item counter", offset: TotalItemCounter - EquipmentWRAM, length: 2, parse: "integer" },
                { name: "Chests opened", offset: ChestsOpened - EquipmentWRAM, parse: "integer" },
                { name: "Chest turn", offset: ChestTurnCounter - EquipmentWRAM, parse: "integer" },

                { name: "Save and quit", offset: SaveQuitCounter - EquipmentWRAM, parse: "integer" },
                { name: "Total deaths", offset: DeathCounter - EquipmentWRAM, length: 2, parse: "integer" },
                { name: "Total play time (in second)", offset: NMIFrames - EquipmentWRAM, length: 4, parse: value => value / 60.0988 },

                { name: "Total loop frames", offset: LoopFrames - EquipmentWRAM, length: 4, parse: "integer" },
                { name: "Total NMI frames", offset: NMIFrames - EquipmentWRAM, length: 4, parse: "integer" },
                { name: "Total menu frames", offset: MenuFrames - EquipmentWRAM, length: 4, parse: "integer" },

                { name: "Overworld mirror", offset: OverworldMirrors - EquipmentWRAM, parse: "integer" },
                { name: "Dungeon mirror", offset: UnderworldMirrors - EquipmentWRAM, parse: "integer" },
                { name: "Screen transitions", offset: ScreenTransitions - EquipmentWRAM, length: 2, parse: "integer" },
            ]
        },
        {
            name: "Consumables",
            content: [
                { name: "Ruppes", offset: CurrentRupees - EquipmentWRAM, length: 2, parse: "integer" },

                { name: "Maximum Bombs", offset: BombCapacity - EquipmentWRAM, parse: "integer" },
                { name: "Current Bombs", offset: BombsEquipment - EquipmentWRAM, parse: "integer" },

                { name: "Maximum Arrow", offset: ArrowCapacity - EquipmentWRAM, parse: "integer" },
                { name: "Current Arrow", offset: CurrentArrows - EquipmentWRAM, parse: "integer" },

                { name: "Maximum Health", offset: MaximumHealth - EquipmentWRAM, parse: (value) => value / 8 },
                { name: "Current Health", offset: CurrentHealth - EquipmentWRAM, parse: (value) => value / 8 },

                { name: "Maximum Magic", offset: CurrentMagic - EquipmentWRAM, parse: () => 0x80 },
                { name: "Current Magic", offset: CurrentMagic - EquipmentWRAM, parse: "integer" },

                { name: "Current generic keys", offset: CurrentGenericKeys - EquipmentWRAM, parse: "integer" },
            ]
        },
        {
            name: "Equipement",
            content: [
                {
                    name: "Bow", offset: BowTracking - EquipmentWRAM, parse: (value) => {
                        var silverUpgrade = (value & 1 << 6) === 1 << 6
                        if ((value & 1 << 7) === 1 << 7) {
                            return silverUpgrade ? "Bow & Silver Arrows" : "Bow"
                        } else {
                            return silverUpgrade ? "Silver Arrows" : false
                        }
                    }
                },
                { name: "Blue Boomerang", offset: InventoryTracking - EquipmentWRAM, bitfield: 7 },
                { name: "Red Boomerang", offset: InventoryTracking - EquipmentWRAM, bitfield: 6 },
                { name: "Hookshot", offset: HookshotEquipment - EquipmentWRAM },
                { name: "Bombs", offset: InventoryTracking - EquipmentWRAM, bitfield: 9 },
                { name: "Mushroom", offset: InventoryTracking - EquipmentWRAM, parse: (value) => (value & 1 << 5) === 1 << 5 ? true : (value & 1 << 3) === 1 << 3 ? "Given to witch" : false },
                { name: "Magic Powder", offset: InventoryTracking - EquipmentWRAM, bitfield: 4 },

                { name: "Fire Rod", offset: FireRodEquipment - EquipmentWRAM },
                { name: "Ice Rod", offset: IceRodEquipment - EquipmentWRAM },
                { name: "Bombos", offset: BombosEquipment - EquipmentWRAM },
                { name: "Ether", offset: EtherEquipment - EquipmentWRAM },
                { name: "Quake", offset: QuakeEquipment - EquipmentWRAM },

                { name: "Lamp", offset: LampEquipment - EquipmentWRAM },
                { name: "Hammer", offset: HammerEquipment - EquipmentWRAM },
                { name: "Shovel", offset: InventoryTracking - EquipmentWRAM, bitfield: 2 },
                { name: "Flute", offset: InventoryTracking - EquipmentWRAM, parse: (value) => (value & 1 << 1) === 1 << 1 ? "Inactive" : (value & 1 << 0) === 1 << 0 ? "Active" : false },
                { name: "Bug Catching Net", offset: BugNetEquipment - EquipmentWRAM },
                { name: "Book of Mudora", offset: BookOfMudoraEquipment - EquipmentWRAM },

                { name: "Bottle One", offset: BottleContentsOne - EquipmentWRAM, parse: BottleContents },
                { name: "Bottle Two", offset: BottleContentsTwo - EquipmentWRAM, parse: BottleContents },
                { name: "Bottle Three", offset: BottleContentsThree - EquipmentWRAM, parse: BottleContents },
                { name: "Bottle Four", offset: BottleContentsFour - EquipmentWRAM, parse: BottleContents },
                { name: "Cane of Somaria", offset: SomariaEquipment - EquipmentWRAM },
                { name: "Cane of Byrna", offset: ByrnaEquipment - EquipmentWRAM },
                { name: "Magic Cape", offset: CapeEquipment - EquipmentWRAM },
                {
                    name: "Mirror", offset: MirrorEquipment - EquipmentWRAM, parse: {
                        0x01: "Scroll",
                        0x02: "Magic Mirror",
                    }
                },

                { name: "Pegasus Boots", offset: BootsEquipment - EquipmentWRAM },
                {
                    name: "Glove", offset: GloveEquipment - EquipmentWRAM, parse: {
                        0x01: "Power Glove",
                        0x02: "Titans Mitts"
                    }
                },
                { name: "Flippers", offset: FlippersEquipment - EquipmentWRAM },
                { name: "Moon Pearl", offset: MoonPearlEquipment - EquipmentWRAM },

                {
                    name: "Sword", offset: SwordEquipment - EquipmentWRAM, parse: {
                        0x01: "Fighter",
                        0x02: "Master",
                        0x03: "Tempered",
                        0x04: "Golden"
                    }
                },
                {
                    name: "Shield", offset: ShieldEquipment - EquipmentWRAM, parse: {
                        0x01: "Fighter",
                        0x02: "Red",
                        0x03: "Mirror"
                    }
                },
                {
                    name: "Mail", offset: ArmorEquipment - EquipmentWRAM, parse: {
                        0x00: "Green",
                        0x01: "Blue",
                        0x02: "Red"
                    }
                },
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

} as const
