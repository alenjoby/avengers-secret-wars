export interface RecapBeat {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'crimson' | 'emerald' | 'gold' | 'cyan';
}

export interface DoomNode {
  id: string;
  name: string;
  title: string;
  tier: 'EMPEROR' | 'ANCHOR' | 'ENFORCER' | 'BARON' | 'ASSET';
  parentId: string | null;
  controlPct: number;
  status: string;
  domain: string;
  leverage: string;
  secretWarsTwist: string;
  accent: 'gold' | 'emerald' | 'crimson' | 'cyan';
}

export interface ResistanceMember {
  id: string;
  name: string;
  alias: string;
  origin: string;
  faction: string;
  status: 'LIFE-RAFT SURVIVOR' | 'UNDERGROUND REBEL' | 'INFILTRATOR' | 'CAPTIVE ASSET';
  mission: string;
  signatureMoment: string;
}

export interface BattleworldDomain {
  id: string;
  code: string;
  name: string;
  baron: string;
  threatLevel: string;
  climate: string;
  description: string;
  keyAsset: string;
  image: string;
}

export interface DialogueLine {
  speaker: string;
  tone: string;
  line: string;
}

export interface StoryScene {
  id: string;
  sceneNumber: string;
  location: string;
  title: string;
  narrative: string;
  directorsBeat: {
    camera: string;
    scoreCue: string;
    vfxNote: string;
  };
  dialogue: DialogueLine[];
}

export interface ChronicleAct {
  id: string;
  actNumber: string;
  title: string;
  tagline: string;
  themeColor: 'cyan' | 'crimson' | 'emerald' | 'gold';
  heroImage: string;
  scenes: StoryScene[];
}

export const DOOMSDAY_RECAP: RecapBeat[] = [
  {
    id: 'recap-1',
    code: 'INC-001 // LATVERIAN BETRAYAL',
    title: 'THE COLLAPSE OF THE MULTIVERSE',
    subtitle: 'Victor von Doom weaponizes Reed Richards’ own incursion stabilizers',
    description:
      'Presenting himself as an ally to save colliding Earths, Victor von Doom—driven mad by the loss of his wife and son—turns the joint defense array into an annihilation engine, purging rival timelines.',
    accent: 'emerald',
  },
  {
    id: 'recap-2',
    code: 'INC-002 // YGGDRASIL FALLS',
    title: 'THE MURDER OF LOKI & THOR',
    subtitle: 'The God of Stories is slain; the God of Thunder hesitates at Doom’s face',
    description:
      'Doom tears the living heart from Loki at the center of the World Tree. In the climax, Thor shatters Doom’s iron mask—only to freeze upon seeing the face of Tony Stark underneath. Doom blasts a fatal hole through Thor’s chest.',
    accent: 'crimson',
  },
  {
    id: 'recap-3',
    code: 'INC-003 // THE LIVING BATTERY',
    title: 'FRANKLIN RICHARDS ABDUCTED',
    subtitle: 'God Emperor Doom stitches the remnants into Battleworld',
    description:
      'Harvesting Franklin Richards’ reality-warping mutant spark alongside Yggdrasil’s cosmic roots, Doom crowns himself God Emperor and erects a patchwork planet of enslaved domains ruled from Castle Doom.',
    accent: 'gold',
  },
  {
    id: 'recap-4',
    code: 'INC-004 // BACK IN BLACK',
    title: 'THE STARK SOLUTIONS LIFE RAFT',
    subtitle: 'An escape pod crashes into Battleworld as AC/DC’s riff ignites',
    description:
      'In the final frame of Doomsday, a scorched Stark Solutions capsule breaches the atmosphere. An alternate Tony Stark opens his eyes—un-brainwashed, armed with pre-collapse tech, and ready to break a god.',
    accent: 'cyan',
  },
];

export const DOOM_CONTROL_TREE: DoomNode[] = [
  {
    id: 'god-emperor-doom',
    name: 'VICTOR VON DOOM',
    title: 'God Emperor of Battleworld',
    tier: 'EMPEROR',
    parentId: null,
    controlPct: 100,
    status: 'ABSOLUTE SOVEREIGN',
    domain: 'Castle Doom // Doomstadt',
    leverage: 'Commands Yggdrasil’s severed roots, the Iron-Arc Sorcery Matrix, and Franklin’s reality engine.',
    secretWarsTwist:
      'Beneath his omnipotence lies fatal insecurity: he wears Stark’s face across universes yet cannot create life—only preserve ruins. Reed Richards forces him to admit Reed would have built a better world.',
    accent: 'emerald',
  },
  {
    id: 'franklin-anchor',
    name: 'FRANKLIN RICHARDS',
    title: 'The Living Reality Anchor',
    tier: 'ANCHOR',
    parentId: 'god-emperor-doom',
    controlPct: 92,
    status: 'SEQUESTERED BATTERY',
    domain: 'The Yggdrasil Sanctum',
    leverage: 'Doom keeps Franklin sedated inside a golden stasis cradle, convinced Doomstadt is the only home left—alongside James Rogers as a captive ward.',
    secretWarsTwist:
      'When Sue Storm reaches his mind and Tony Variant’s arc-resonator disrupts the cradle, Franklin awakens—not to destroy Doom, but to weave the Prime Sacred Timeline.',
    accent: 'gold',
  },
  {
    id: 'sheriff-strange',
    name: 'STEPHEN STRANGE',
    title: 'Sheriff of Agamotto',
    tier: 'ENFORCER',
    parentId: 'god-emperor-doom',
    controlPct: 64,
    status: 'RELUCTANT CHANCELLOR',
    domain: 'Isle of Agamotto',
    leverage: 'Bound by a blood-oath to maintain order so Battleworld does not unravel and kill the millions of survivors trapped on its surface.',
    secretWarsTwist:
      'Strange secretly hides the coordinates of the Stark Life-Raft crash site and slips the Eye of Agamotto’s temporal key to Reed Richards, sacrificing himself to buy the rebels 90 seconds.',
    accent: 'gold',
  },
  {
    id: 'thor-corps',
    name: 'THE THOR CORPS',
    title: 'Multiversal Thunderer Police',
    tier: 'ENFORCER',
    parentId: 'god-emperor-doom',
    controlPct: 88,
    status: 'ACTIVE PATROL',
    domain: 'All Domains // Sky-Bifrost',
    leverage: 'Memory-sculpted variants of Thor (including Stormbreaker, Beta Ray, and Jane Foster echoes) told that Doom saved Asgard from the Incursions.',
    secretWarsTwist:
      'When Nomad Steve Rogers lifts a fallen hammer and broadcasts the truth of Earth-616 Thor’s murder by Doom, the Corps fractures mid-battle at Doomstadt.',
    accent: 'cyan',
  },
  {
    id: 'baron-red-hulk',
    name: 'WARLORD ROSS & RED HULKS',
    title: 'Gladiator Barons of Savage Land',
    tier: 'BARON',
    parentId: 'sheriff-strange',
    controlPct: 75,
    status: 'BLOOD-ARENA ENFORCERS',
    domain: 'The Savage Land',
    leverage: 'Doom feeds their gamma rage with endless gladiatorial combat atop armored dinosaurs, keeping them too brutalized to look upward at Castle Doom.',
    secretWarsTwist:
      'Tony Variant and Wolverine hijack the Savage Land’s gamma-dampener spire and redirect the Red Hulk dinosaur stampede straight through the outer walls of Doomstadt.',
    accent: 'crimson',
  },
  {
    id: 'baron-talokan',
    name: 'NAMOR & WAKANDA-PRIME',
    title: 'Conscripted Coastal Wardens',
    tier: 'BARON',
    parentId: 'sheriff-strange',
    controlPct: 48,
    status: 'COVERTLY REBELLING',
    domain: 'New Attilan / Coastal Bastion',
    leverage: 'Doom holds Wakandan and Talokanil vibranium oceans hostage behind a tectonic forcefield.',
    secretWarsTwist:
      'Shuri and Namor forge an underwater vibranium-portal network connecting the Mutant Deadlands to the Stark Crater, smuggling the Spider-Men and X-Men.',
    accent: 'cyan',
  },
  {
    id: 'baron-deadlands',
    name: 'MAGNETO & SENTINEL LEGION',
    title: 'Wardens of the Mutant Deadlands',
    tier: 'ASSET',
    parentId: 'thor-corps',
    controlPct: 55,
    status: 'CONTAINED QUARANTINE',
    domain: 'The Mutant Deadlands',
    leverage: 'Doom promised mutants a sovereign wasteland in exchange for never crossing the Shield Wall—enforced by orbital Sentinels.',
    secretWarsTwist:
      'Logan (Wolverine) and an aging Magneto realize Doom plans to purge the Deadlands once Franklin stabilizes; Magneto rips the orbital Sentinels apart to clear the sky for the final assault.',
    accent: 'crimson',
  },
];

export const RESISTANCE_MATRIX: ResistanceMember[] = [
  {
    id: 'tony-variant',
    name: 'TONY STARK (LIFE-RAFT VARIANT)',
    alias: 'The Ghost of Iron',
    origin: 'Earth-838-B / Fallen Starkverse',
    faction: 'Life-Raft Vanguard',
    status: 'LIFE-RAFT SURVIVOR',
    mission: 'Reverse-engineer Doom’s Yggdrasil-Arc throne and forge an Uru-Bleeding Edge armor.',
    signatureMoment: 'Steps out of the pod to "Back in Black" and faces a god wearing his own face.',
  },
  {
    id: 'reed-richards',
    name: 'REED RICHARDS',
    alias: 'Mister Fantastic',
    origin: 'Earth-828 (Fantastic Four)',
    faction: 'The Illuminati Remnant',
    status: 'UNDERGROUND REBEL',
    mission: 'Rescue his son Franklin without collapsing Battleworld before a new universe can be born.',
    signatureMoment: 'The final ideological duel with Victor: "You fixed nothing, Victor. You only froze your grief."',
  },
  {
    id: 'sue-storm',
    name: 'SUE STORM',
    alias: 'Invisible Woman',
    origin: 'Earth-828 (Fantastic Four)',
    faction: 'The Illuminati Remnant',
    status: 'INFILTRATOR',
    mission: 'Breach Doom’s Yggdrasil Sanctum and sever the psychic illusion holding Franklin.',
    signatureMoment: 'Projects a planetary-scale invisible force dome shielding the heroes from Doom’s cosmic blast.',
  },
  {
    id: 'nomad-steve',
    name: 'STEVE ROGERS',
    alias: 'Nomad / Captain',
    origin: 'Earth-616 (Branched Timeline)',
    faction: 'Secret Avengers',
    status: 'UNDERGROUND REBEL',
    mission: 'Unite the memory-wiped Avengers and break the Thor Corps’ loyalty to Doom.',
    signatureMoment: 'Fights alongside Stark Variant one last time, whispering: "I didn’t think I’d get another round with a Tony."',
  },
  {
    id: 'spider-trio',
    name: 'PETER PARKER (616 / RAIMI / WEBB)',
    alias: 'The Web-Warriors',
    origin: 'Multiversal Convergence',
    faction: 'Secret Avengers',
    status: 'UNDERGROUND REBEL',
    mission: 'Infiltrate Castle Doom’s lower vaults and extract James Rogers & the Life-Raft beacon.',
    signatureMoment: '616 Peter breaks down seeing the Stark Variant’s face—and Stark Variant gives him a new Iron-Spider upgrade.',
  },
  {
    id: 'wolverine-xmen',
    name: 'LOGAN & THE X-MEN',
    alias: 'Weapon X / Mutant Vanguard',
    origin: 'Earth-10005 & Deadlands',
    faction: 'Mutant Resistance',
    status: 'UNDERGROUND REBEL',
    mission: 'Lead the Savage Land & Deadlands breakout to shatter Doomstadt’s outer perimeter.',
    signatureMoment: 'Fastball-specialed by a rogue Red Hulk straight into the Thor Corps’ flagship.',
  },
];

export const BATTLEWORLD_DOMAINS: BattleworldDomain[] = [
  {
    id: 'doomstadt',
    code: 'SECTOR 00 // LATVERIAN APEX',
    name: 'DOOMSTADT & CASTLE DOOM',
    baron: 'God Emperor Doom',
    threatLevel: 'OMEGA-CLASS',
    climate: 'Perpetual Emerald Aurora',
    description:
      'The obsidian citadel built atop the fossilized trunk of Yggdrasil. Every ley line on Battleworld feeds into its spire, where Franklin Richards slumbers.',
    keyAsset: 'Yggdrasil Throne & Reality Anchor',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
  },
  {
    id: 'savage-land',
    code: 'SECTOR 04 // GAMMA JUNGLE',
    name: 'THE SAVAGE LAND',
    baron: 'Warlord Red Hulks',
    threatLevel: 'EXTREME',
    climate: 'Volcanic Tropical Canopy',
    description:
      'Teased in Doomsday’s Infinity Vision post-credits: armored Red Hulk gladiators ride apex dinosaurs across smoking calderas, policing the southern border.',
    keyAsset: 'Gamma-Dino Cavalry & Vibranium Fault',
    image: '/avengers-secret-wars/images/savage-land.jpg',
  },
  {
    id: 'stark-crater',
    code: 'SECTOR 07 // ANOMALY ZONE',
    name: 'THE STARK CRASH CRATER',
    baron: 'Unclaimed (Patrolled by Thor Corps)',
    threatLevel: 'HIGH',
    climate: 'Ash-Storm & Arc Mist',
    description:
      'The scorched impact site where the Stark Solutions Life Raft tore through Battleworld’s sky-dome, becoming the secret forge of the Resistance.',
    keyAsset: 'Pre-Collapse Stark Solutions Arc Core',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
  },
  {
    id: 'deadlands',
    code: 'SECTOR 11 // THE SHIELD WALL',
    name: 'THE MUTANT DEADLANDS',
    baron: 'Magneto / Sentinel Quarantine',
    threatLevel: 'CRITICAL',
    climate: 'Irradiated Red Dusk',
    description:
      'A desolate expanse where surviving X-Men, Logan, and Deadpool’s stragglers endure beneath orbital Sentinels—until the Shield Wall falls.',
    keyAsset: 'Mutant Underground & Cerebro Relic',
    image: '/avengers-secret-wars/images/doomstadt-war.jpg',
  },
];

export const CHRONICLE_ACTS: ChronicleAct[] = [
  {
    id: 'act-1',
    actNumber: 'ACT I',
    title: 'THE LIFE RAFT & THE GHOST OF STARK',
    tagline: 'A dead world’s genius wakes up in a universe ruled by his own face.',
    themeColor: 'cyan',
    heroImage: '/avengers-secret-wars/images/stark-pod.jpg',
    scenes: [
      {
        id: 'a1-s1',
        sceneNumber: 'SCENE 01',
        location: 'EXT. STARK CRASH CRATER — NIGHT',
        title: 'BACK IN BLACK',
        narrative:
          'Smoke curls from the scorched hull of the Stark Solutions Life Raft. Hydraulic seals hiss open. An alternate-universe Tony Stark—scarred, exhausted, carrying the grief of a world where he failed to stop his own Incursion—stumbles into the crimson ash. His wrist-holo flickers: "NO SATELLITES. NO EARTH-616. ONE MASS DETECTED: BATTLEWORLD." Seconds later, lightning splits the sky as three Thor Corps enforcers descend.',
        directorsBeat: {
          camera: 'Slow 360° whip-pan around the cracked pod hatch, reflecting emerald Doomstadt spires in Tony’s visor.',
          scoreCue: 'AC/DC’s "Back in Black" fades into a distorted, minor-key Alan Silvestri brass swell.',
          vfxNote: 'Arc-reactor cyan cuts through thick red volcanic ash; Uru lightning sparks off Stark’s damaged Mark-88 plating.',
        },
        dialogue: [
          {
            speaker: 'TONY STARK (VARIANT)',
            tone: 'Dry, breathless',
            line: '"Friday, tell me we landed in Jersey. Because if that’s a floating medieval castle made of glowing tree roots, I’m going back in the pod."',
          },
          {
            speaker: 'NOMAD STEVE ROGERS',
            tone: 'Stepping from the smoke, shield scarred',
            line: '"It’s worse than Jersey, Tony. And if you don’t put that helmet down, the Thor Corps are going to tear you apart before you learn who’s wearing your face."',
          },
        ],
      },
      {
        id: 'a1-s2',
        sceneNumber: 'SCENE 02',
        location: 'INT. SUBTERRANEAN WAKANDAN BUNKER',
        title: 'THE GHOST AT THE TABLE',
        narrative:
          'Inside a vibranium-lined cavern beneath the crater, Tony Variant meets Reed Richards, Sue Storm, Shuri, and a haunted Peter Parker (616). When Tony removes his helmet, Peter freezes—tears welling as he stares at the face of his fallen mentor. Reed lays out the truth: Victor von Doom did not just conquer the multiverse; he stitched its corpse together using Franklin Richards and the heart of Loki.',
        directorsBeat: {
          camera: 'Tight two-shot on Peter Parker and Tony Variant; shallow depth of field isolating their eye contact.',
          scoreCue: 'Solo cello motif—echoing Endgame’s "Portals" in a fractured, melancholic register.',
          vfxNote: 'Holographic Battleworld sphere floats above the table, showing 14 stitched domains.',
        },
        dialogue: [
          {
            speaker: 'PETER PARKER (616)',
            tone: 'Voice cracking',
            line: '"You’re not him. I know you’re not him... just—don’t die on me too, okay?"',
          },
          {
            speaker: 'REED RICHARDS',
            tone: 'Urgent, haunted',
            line: '"Victor is wearing your face across every memory in Battleworld, Tony. Which means you’re the only person alive whose biometrics can spoof Castle Doom’s inner sanctum."',
          },
        ],
      },
    ],
  },
  {
    id: 'act-2',
    actNumber: 'ACT II',
    title: 'DOMAINS OF BLOOD & IRON',
    tagline: 'To storm a god’s castle, you must first survive his colosseum.',
    themeColor: 'crimson',
    heroImage: '/avengers-secret-wars/images/savage-land.jpg',
    scenes: [
      {
        id: 'a2-s1',
        sceneNumber: 'SCENE 03',
        location: 'EXT. THE SAVAGE LAND — VOLCANIC ARENA',
        title: 'THUNDER OF THE RED HULKS',
        narrative:
          'To reach the Mutant Deadlands and rescue Sheriff Strange’s hidden allies, the strike team—Tony Variant, Nomad Steve, Wolverine, and the three Spider-Men—must cross the Savage Land. The ground shakes. A brigade of Red Hulk gladiators in bronze armor bursts from the jungle astride armored T-Rexes, roaring for blood. Wolverine pops his claws with a grin as Raimi and Webb Spider-Men sling webs onto the beasts’ jaws.',
        directorsBeat: {
          camera: 'Low-angle tracking shot racing beside an armored T-Rex; mud and sparks hit the IMAX lens.',
          scoreCue: 'Pounding taiko drums fused with electric guitar riffs.',
          vfxNote: 'Heat-haze distortion radiating off Red Hulk skin; adamantium claws sparking against bronze dino-plate.',
        },
        dialogue: [
          {
            speaker: 'WOLVERINE (LOGAN)',
            tone: 'Growling, leaping',
            line: '"Red ones, green ones—doesn’t matter. They all bleed the same when you’re six feet tall and angry."',
          },
          {
            speaker: 'SPIDER-MAN (RAIMI)',
            tone: 'Mid-swing, breathless',
            line: '"Okay, my universe had a guy in a rhino suit, not actual dinosaurs! Does anybody have a bigger web?!"',
          },
        ],
      },
      {
        id: 'a2-s2',
        sceneNumber: 'SCENE 04',
        location: 'INT. ISLE OF AGAMOTTO — SECRET SANCTUM',
        title: 'THE SHERIFF’S CONFESSION',
        narrative:
          'Sheriff Stephen Strange intercepts the rebels—not to arrest them, but to hand Reed Richards a fractured Time-Gem shard. Strange confesses the terrible bind of Battleworld: if Doom is assassinated outright without an anchor replacement, all 14 domains will implode in 120 seconds, killing every survivor. They don’t just need to beat Doom; they need Franklin Richards to dream a new universe.',
        directorsBeat: {
          camera: 'Slow symmetrical dolly-in on Strange’s weathered face illuminated by golden Agamotto runes.',
          scoreCue: 'Harpsichord and eerie choir sustain.',
          vfxNote: 'Mandala spells flickering unstable emerald-and-gold.',
        },
        dialogue: [
          {
            speaker: 'SHERIFF STRANGE',
            tone: 'Cold, resigned',
            line: '"I didn’t kneel to Victor because I’m a coward, Reed. I knelt because the alternative was watching billions evaporate in a single heartbeat. When you go for the throne—don’t miss."',
          },
        ],
      },
    ],
  },
  {
    id: 'act-3',
    actNumber: 'ACT III',
    title: 'THE ANCHOR OF DOOMSTADT',
    tagline: 'Every empire built on stolen power eventually meets its architect.',
    themeColor: 'emerald',
    heroImage: '/avengers-secret-wars/images/hero-battleworld.jpg',
    scenes: [
      {
        id: 'a3-s1',
        sceneNumber: 'SCENE 05',
        location: 'INT. CASTLE DOOM — YGGDRASIL THRONE ROOM',
        title: 'THE FACE OF THE EMPEROR',
        narrative:
          'While Magneto and the X-Men shatter the orbital Sentinels outside, Sue Storm, Reed, and Tony Variant slip into Castle Doom. In the obsidian sanctum, God Emperor Doom sits upon the woven golden roots of Yggdrasil—with young Franklin Richards suspended in a luminous cradle beside him. Doom removes his mask. Tony Variant stares at his own twin face, twisted by cosmic scars and absolute hubris.',
        directorsBeat: {
          camera: 'Mirror-axis framing: Doom on the left in emerald/white, Tony Variant on the right in crimson/gold.',
          scoreCue: 'Dead silence, broken only by the hum of Yggdrasil’s roots.',
          vfxNote: 'Subtle cosmic veins pulsing beneath Doom’s scarred cheek.',
        },
        dialogue: [
          {
            speaker: 'GOD EMPEROR DOOM',
            tone: 'Velvet, terrifyingly calm',
            line: '"I have buried a thousand Tony Starks across a thousand dead worlds. Always building cages around the world. Never bold enough to become its god."',
          },
          {
            speaker: 'TONY STARK (VARIANT)',
            tone: 'Stepping forward, faceplate snapping shut',
            line: '"Yeah, well... you stole my face, you stole my tech, and you stole this kid’s childhood. Let’s see how a god handles an arc-reactor at point blank."',
          },
        ],
      },
    ],
  },
  {
    id: 'act-4',
    actNumber: 'ACT IV',
    title: 'THE SHATTERING OF BATTLEWORLD',
    tagline: 'Avengers. X-Men. Fantastic Four. One final war for existence.',
    themeColor: 'gold',
    heroImage: '/avengers-secret-wars/images/doomstadt-war.jpg',
    scenes: [
      {
        id: 'a4-s1',
        sceneNumber: 'SCENE 06',
        location: 'EXT. DOOMSTADT PLAINS — THE FINAL BREACH',
        title: 'THE THOR CORPS BREAK',
        narrative:
          'Outside the fortress, the sky tears open. The Red Hulk dinosaur stampede smashes through the outer gates; Shuri’s Wakandan fleet and Namor’s tidal legions surge across the plains; Magneto rains shattered Sentinel steel upon the citadel. Nomad Steve Rogers faces the Thor Corps—and raises a fallen Mjolnir, broadcasting the truth of Thor’s death. Half the Corps lowers their hammers and turns their lightning on Castle Doom.',
        directorsBeat: {
          camera: 'Sweeping 45-second continuous oner tracking from Wolverine’s claws to Spider-Men’s web-combos to Steve’s shield.',
          scoreCue: 'Full 100-piece orchestra + choir—the ultimate "Avengers Assemble" crescendo.',
          vfxNote: 'Emerald Doom bolts clashing against crimson repulsors, vibranium shockwaves, and Sue Storm’s invisible dome.',
        },
        dialogue: [
          {
            speaker: 'NOMAD STEVE ROGERS',
            tone: 'Commanding the entire battlefield',
            line: '"He lied to every world he stole! Avengers, X-Men, Fantastic Four—TEAR THIS WALL DOWN!"',
          },
        ],
      },
    ],
  },
  {
    id: 'act-5',
    actNumber: 'ACT V',
    title: 'THE SACRED DAWN',
    tagline: 'Not a reboot. A rebirth.',
    themeColor: 'gold',
    heroImage: '/avengers-secret-wars/images/sacred-dawn.jpg',
    scenes: [
      {
        id: 'a5-s1',
        sceneNumber: 'SCENE 07',
        location: 'INT. THE YGGDRASIL NEXUS — REALITY ZERO',
        title: 'REED VS. DOOM: THE FINAL TRUTH',
        narrative:
          'With Battleworld fracturing and Sue Storm shielding Franklin from the collapsing sky, Reed Richards confronts Doom alone at the heart of Yggdrasil. Doom’s cosmic power begins to fail as Franklin wakes in Sue’s arms. In a devastating echo of Hickman’s Secret Wars, Reed forces Victor to confront the truth: Doom didn’t save reality out of love—he froze it out of pride. Doom admits it: "You would have done it better."',
        directorsBeat: {
          camera: 'Intimate, breathless close-up as white light dissolves the obsidian throne room.',
          scoreCue: 'Transcendent, soaring strings resolving into a warm, single piano chord.',
          vfxNote: 'Battleworld’s 14 domains peel away into golden stardust, weaving into a single luminous Earth.',
        },
        dialogue: [
          {
            speaker: 'REED RICHARDS',
            tone: 'Soft, heartbroken for his old friend',
            line: '"We were supposed to build the future together, Victor. Not rule its ashes."',
          },
          {
            speaker: 'GOD EMPEROR DOOM',
            tone: 'Mask cracking, fading into light',
            line: '"...You always were the better man, Richards. Don’t waste it."',
          },
          {
            speaker: 'TONY STARK (VARIANT)',
            tone: 'Fading as the Life-Raft energy stabilizes the new Earth',
            line: '"Tell your kid... and tell my kid in whatever world comes next... we won. Love you 3000."',
          },
        ],
      },
    ],
  },
];

export const POST_CREDITS = [
  {
    id: 'mid-credits',
    tag: 'MID-CREDITS // THE NEW PRIME EARTH',
    title: 'ONE UNIFIED SKY',
    description:
      'On the newly woven Prime Earth, the Baxter Building stands across the Manhattan skyline from Avengers Tower—while in Westchester, Charles Xavier’s School for Gifted Youngsters opens its gates as mutants, Fantastic Four, and Avengers finally share one history.',
  },
  {
    id: 'post-credits',
    tag: 'POST-CREDITS // PHASE 7 HORIZON',
    title: 'THE HUNGER BEYOND THE STARS',
    description:
      'In deep space, the rebirth of the Sacred Timeline sends a cosmic shockwave across the Negative Zone and the far rim of the universe. A colossal shadow eclipses a distant sun—and a metallic herald whispers: "The Multiverse is whole again. And He is hungry."',
  },
];
