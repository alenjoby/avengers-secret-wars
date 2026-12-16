export interface DoomsdayEvent {
  step: string;
  title: string;
  summary: string;
  accent: 'red' | 'emerald' | 'gold';
}

export interface DoomControlNode {
  id: string;
  name: string;
  role: string;
  tier: 'EMPEROR' | 'INNER_CIRCLE' | 'DOMAIN_RULER';
  controlPct: number;
  domain: string;
  howDoomControlsThem: string;
  howTheyBreakFree: string;
}

export interface StoryQuote {
  speaker: string;
  text: string;
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  paragraphs: string[];
  quote: StoryQuote;
}

export interface BattleworldRegion {
  id: string;
  name: string;
  ruler: string;
  image: string;
  description: string;
}

export const DOOMSDAY_REAL_EVENTS: DoomsdayEvent[] = [
  {
    step: '01 · THE OPENING INCURSION',
    title: 'Two Earths Collide in Fire',
    summary:
      'Doomsday opens with two Earths crashing into each other in a violent Incursion, firing weapons across burning cities. Right before total annihilation, a single escape ship blasts away from one of the dying worlds.',
    accent: 'red',
  },
  {
    step: '02 · THE COALITION & THE BETRAYAL',
    title: 'Victor von Doom’s True Face',
    summary:
      'The Avengers, Fantastic Four, original X-Men, Wakandans, and Talokanil unite to stop Earth-616 and Earth-828 (where Steve Rogers and Peggy Carter live) from colliding. Victor von Doom—posing as a masked ally—betrays them at Doomstadt Tower in Latveria, unleashing Latverian Witches and revealing he wears Tony Stark’s exact face.',
    accent: 'emerald',
  },
  {
    step: '03 · THE FALL OF THE HEROES',
    title: 'Xavier, Magneto & Thor Overwhelmed',
    summary:
      'A Latverian Witch infects Professor X’s mind, triggering a chain reaction that turns The Sentry destructive. Resurrected Sentinels swarm the heroes. Magneto makes a desperate stand in the upper atmosphere and fails, while Thor battles Doom directly and evaporates into raw Odinforce energy.',
    accent: 'red',
  },
  {
    step: '04 · BATTLEWORLD & THE STARK POD',
    title: 'God Emperor Doom & The Final Twist',
    summary:
      'The heroes lose everything. Doom merges the shattered remnants of reality into Battleworld and rules as God Emperor Doom. In the final scene, the escape ship from the opening crash-lands on Battleworld—and out steps an alternate Tony Stark, alive and ready to face the god wearing his face.',
    accent: 'gold',
  },
];

export const DOOM_CONTROL_TREE: DoomControlNode[] = [
  {
    id: 'doom',
    name: 'Victor von Doom',
    role: 'God Emperor of Battleworld',
    tier: 'EMPEROR',
    controlPct: 100,
    domain: 'Castle Doom (The Apex)',
    howDoomControlsThem:
      'After letting Earth-616 and Earth-828 collide, Doom harnessed the Incursion energy and the World Heart to stitch reality’s survivors into one patchwork planet under his absolute iron will.',
    howTheyBreakFree:
      'Doom’s power is built on grief and pride—not creation. When Reed Richards and the Stark Variant corner him at the throne, Doom is forced to confront that he only preserved ruins instead of saving anyone.',
  },
  {
    id: 'witches',
    name: 'The Latverian Witches & Sentry',
    role: 'Psychic & Cosmic Enforcers',
    tier: 'INNER_CIRCLE',
    controlPct: 90,
    domain: 'Doomstadt Tower',
    howDoomControlsThem:
      'Using dark Latverian sorcery—the same magic that infected Professor X—Doom keeps The Sentry’s mind fractured and bound as his living nuclear deterrent.',
    howTheyBreakFree:
      'Sue Storm and surviving telepaths enter Bob Reynolds’ fractured mind during the siege of Castle Doom, shattering the witches’ hex so Sentry turns his golden fury on Doom’s citadel.',
  },
  {
    id: 'barons',
    name: 'The Thor Corps & Domain Wardens',
    role: 'Enforcers of Battleworld Law',
    tier: 'INNER_CIRCLE',
    controlPct: 78,
    domain: 'Sky-Patrols Across All Sectors',
    howDoomControlsThem:
      'Memory-altered variants of Asgardians and armored Sentinels patrol the sky-walls between domains, told that Doom is the savior who rescued them from the Incursions.',
    howTheyBreakFree:
      'When Steve Rogers and the surviving heroes reveal how Earth-616’s Thor evaporated fighting Doom’s betrayal, the loyal warriors turn their lightning against Doomstadt.',
  },
  {
    id: 'strange',
    name: 'Stephen Strange',
    role: 'Reluctant Chancellor',
    tier: 'INNER_CIRCLE',
    controlPct: 55,
    domain: 'Sanctum of the Barrens',
    howDoomControlsThem:
      'Bound by an oath to keep Battleworld from tearing itself apart—because if Doom’s spell collapses suddenly without a replacement, every survivor dies.',
    howTheyBreakFree:
      'Strange secretly hides the crashed Stark escape ship from Doom’s sensors and slips Reed Richards the temporal key needed to rebuild a single unified Earth.',
  },
  {
    id: 'savage-land',
    name: 'Red Hulk Gladiators',
    role: 'Warlords of the Savage Land',
    tier: 'DOMAIN_RULER',
    controlPct: 70,
    domain: 'The Savage Land',
    howDoomControlsThem:
      'Shown in Doomsday’s post-credits, Doom traps gamma-infused warriors in an endless volcanic arena atop armored dinosaurs so their rage stays pointed at each other.',
    howTheyBreakFree:
      'Wolverine and the Tony Stark Variant break the arena’s dampening towers and redirect the Red Hulk stampede straight through the outer walls of Castle Doom.',
  },
  {
    id: 'deadlands',
    name: 'Captured Heroes & Mutant Remnants',
    role: 'Trapped Behind the Shield Wall',
    tier: 'DOMAIN_RULER',
    controlPct: 45,
    domain: 'The Mutant Deadlands',
    howDoomControlsThem:
      'Survivors like Scott Lang, the remaining X-Men, and scattered Avengers are frozen in stasis or quarantined behind Sentinel-patrolled walls.',
    howTheyBreakFree:
      'Wakandan and Talokanil stealth vessels tunnel beneath the Shield Wall, freeing the frozen heroes and uniting Avengers, X-Men, and Fantastic Four for one final war.',
  },
];

export const SECRET_WARS_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-1',
    number: 'CHAPTER I',
    title: 'The Ghost Who Fell From the Sky',
    subtitle: 'The escape ship from Doomsday’s opening opens its hatch—and Tony Stark steps onto Battleworld.',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    paragraphs: [
      'Ash and red mist swirl around a smoking crater at the edge of Battleworld. The escape ship that fled a dying Earth in the opening minutes of Avengers: Doomsday lies half-buried in shattered stone. Inside, emergency power flickers to life, and the pilot—an alternate-universe Tony Stark who survived the death of his own world—pushes open the scorched hatch.',
      'He expects Manhattan. Instead, he sees a sky stitched together from broken moons and a colossal iron spire glowing emerald in the distance. Before his suit can finish scanning the atmosphere, survivors emerge from the smoke: Reed Richards, Sue Storm, and a battle-worn Steve Rogers who escaped the collapse of Earth-828.',
      'When Tony pulls back his helmet, Steve freezes. Every survivor on Battleworld knows that face—because God Emperor Doom wears the exact same face. Tony quickly realizes the terrifying truth: Victor von Doom didn’t just conquer the multiverse; he murdered countless Starks across realities to make sure no genius could ever rival him.',
    ],
    quote: {
      speaker: 'Tony Stark (Survivor Variant)',
      text: '“So let me get this straight. A megalomaniac stole my face, broke the universe, and built himself a medieval theme park? Good. That means I already know how he thinks.”',
    },
  },
  {
    id: 'chapter-2',
    number: 'CHAPTER II',
    title: 'The Underground Rebellion',
    subtitle: 'Through the Savage Land and beneath the Shield Wall, the lost heroes reunite.',
    image: '/avengers-secret-wars/images/savage-land.jpg',
    paragraphs: [
      'To bring down Doomstadt, the small band of survivors needs an army. Guided in secret by Stephen Strange, they slip into the Savage Land—where armored Red Hulk gladiators ride thunderous dinosaurs through volcanic jungles—and rescue trapped allies frozen since the final Incursion.',
      'Deep beneath the Mutant Deadlands, Shuri’s Wakandans and Namor’s Talokanil have carved hidden tunnels linking the fractured domains. There, Peter Parker meets the Stark Variant for the first time since losing his own mentor, while Wolverine and the surviving X-Men sharpen their claws for payback against Doom’s Sentinel legions.',
      'With Reed Richards’ multiversal equations and Tony’s pre-collapse Stark tech, the Resistance discovers the secret of Battleworld: Doom’s throne isn’t powered by magic alone—it is anchored to the captured World Heart and the fractured mind of The Sentry.',
    ],
    quote: {
      speaker: 'Steve Rogers',
      text: '“Doom told everyone on this planet that he saved them. Tonight, we remind them what it actually cost.”',
    },
  },
  {
    id: 'chapter-3',
    number: 'CHAPTER III',
    title: 'The Siege of Castle Doom',
    subtitle: 'Avengers, X-Men, and Fantastic Four charge together as Battleworld’s walls shatter.',
    image: '/avengers-secret-wars/images/doomstadt-war.jpg',
    paragraphs: [
      'The sky over Doomstadt tears open. From the south, Red Hulk warlords break free of Doom’s arena and smash through the outer iron gates. Overhead, Wakandan flyers, Spider-Men swinging between floating debris, and X-Men tear through the resurrected Sentinels.',
      'At the center of the storm, Steve Rogers confronts Doom’s Thor Corps and reveals how Earth-616’s Thor evaporated defending reality from Victor’s betrayal. Shaken by the truth, half the Thunderers turn their hammers toward Castle Doom, blasting open the citadel’s emerald shields.',
      'Inside the Latverian sanctum, Sue Storm projects a blinding invisible forcefield to shield the strike team from the Latverian Witches while freeing The Sentry’s mind from Doom’s hex. For the first time since Doomsday, the unstoppable God Emperor is forced onto the defensive.',
    ],
    quote: {
      speaker: 'Sue Storm',
      text: '“You took our worlds, Victor. You took our friends. You don’t get to keep tomorrow.”',
    },
  },
  {
    id: 'chapter-4',
    number: 'CHAPTER IV',
    title: 'Two Faces, One Throne',
    subtitle: 'Tony Stark and Reed Richards face God Emperor Doom at the heart of the World Tree.',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    paragraphs: [
      'High above the burning plains, inside a throne room woven from cosmic roots and World Heart energy, Tony Stark steps face-to-face with Victor von Doom. Seeing his own face twisted by scarred arrogance, Tony unleashes an overcharged arc-reactor surge built from Stark Solutions’ life-raft core.',
      'While Tony pushes Doom to his physical limit, Reed Richards reaches the World Heart itself. Doom tries to crush them both, insisting that only his iron rule keeps Battleworld from dissolving into nothingness. Reed refuses to back down—forcing Victor to face the one truth he has hidden from himself since Latveria.',
      'Doom never wanted to save the multiverse. He only wanted to prove he could rule what was left of it. As Doom’s grip on the World Heart falters, his emerald armor cracks—and Victor finally admits that Reed would have built a better world.',
    ],
    quote: {
      speaker: 'Reed Richards',
      text: '“You didn’t save anyone, Victor. You just froze your own grief and called it a kingdom.”',
    },
  },
  {
    id: 'chapter-5',
    number: 'CHAPTER V',
    title: 'The Sacred Dawn',
    subtitle: 'Battleworld dissolves into stardust—giving birth to one unified MCU Earth.',
    image: '/avengers-secret-wars/images/sacred-dawn.jpg',
    paragraphs: [
      'As Castle Doom crumbles, Battleworld’s 14 stitched domains begin to peel apart. Rather than letting reality vanish, Reed Richards, Stephen Strange, and the Stark Variant channel the World Heart’s final burst of energy—weaving the shattered fragments of Earth-616, Earth-828, and the mutant timelines into one single, cohesive Earth.',
      'Tony Stark stays inside the core long enough to stabilize the rebirth, giving his new allies one final nod before fading into golden light—mirroring the sacrifice of the Tony who started it all.',
      'When the light clears, Battleworld is gone. Above a quiet, unified Manhattan, the Baxter Building, Avengers Tower, and a reborn Xavier’s School share the same blue sky. The Multiverse Saga is over. A new era has begun.',
    ],
    quote: {
      speaker: 'Tony Stark (Survivor Variant)',
      text: '“Whatever world comes next... make sure it was worth the fight.”',
    },
  },
];

export const BATTLEWORLD_REGIONS: BattleworldRegion[] = [
  {
    id: 'doomstadt',
    name: 'Doomstadt & Castle Doom',
    ruler: 'God Emperor Doom',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    description:
      'The obsidian capital of Battleworld where Victor von Doom rules from the World Heart throne, guarded by Latverian Witches and the Thor Corps.',
  },
  {
    id: 'crater',
    name: 'The Stark Crash Crater',
    ruler: 'Resistance Landing Zone',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    description:
      'Where the escape ship from Doomsday’s opening crashed, sparking the alliance between the Stark Variant, Reed Richards, and Steve Rogers.',
  },
  {
    id: 'savage',
    name: 'The Savage Land',
    ruler: 'Red Hulk Gladiators',
    image: '/avengers-secret-wars/images/savage-land.jpg',
    description:
      'A volcanic jungle domain teased in Doomsday’s post-credits, where Red Hulks ride armored dinosaurs until the Resistance turns them against Doom.',
  },
  {
    id: 'plains',
    name: 'The Plains of Doomstadt',
    ruler: 'Final Battleground',
    image: '/avengers-secret-wars/images/doomstadt-war.jpg',
    description:
      'The scarred wasteland beneath Castle Doom where Avengers, X-Men, and Fantastic Four clash in the final war to break Battleworld.',
  },
];
