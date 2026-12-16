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

export interface CharacterFate {
  id: string;
  name: string;
  universe: string;
  statusAfterDoomsday: 'FALLEN' | 'ALIVE' | 'TRAPPED';
  whatHappenedInDoomsday: string;
  mcuLogicForSecretWars: string;
  roleInSecretWars: string;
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
  whyThisHappens: {
    mcuReference: string;
    reasoning: string;
  };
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

export const CHARACTER_FATE_LEDGER: CharacterFate[] = [
  {
    id: 'thor',
    name: 'Thor Odinson (Earth-616)',
    universe: 'Earth-616 · Asgard',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'In Avengers: Doomsday, Thor confronts Victor von Doom directly at Doomstadt Tower and is overwhelmed, evaporating into pure, golden Odinforce energy.',
    mcuLogicForSecretWars:
      'Thor: Love and Thunder established that Valhalla is a real, physical afterlife for fallen Asgardians (where Jane Foster arrived). Furthermore, Odinforce energy cannot be destroyed—it seeks a vessel. When Battleworld stitches fragments of all realms together, Valhalla’s border collides with Doom’s domain, allowing Thor’s Odinforce spirit—guided by Jane Foster and Heimdall—to re-anchor into Battleworld.',
    roleInSecretWars:
      'Returns in Act III as the Rune/Odinforce-awakened Thunderer, shattering the Thor Corps’ loyalty to Doom by proving Doom murdered him.',
  },
  {
    id: 'tony-variant',
    name: 'Tony Stark (Life-Raft Survivor)',
    universe: 'Alternate Dying Earth',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'While Earth-616 Tony Stark died in Avengers: Endgame, Doomsday’s opening escape ship carried an alternate Tony Stark out of a colliding world, crash-landing on Battleworld in the final scene.',
    mcuLogicForSecretWars:
      'In Doomsday, Doom reveals he has killed countless Tony Starks across the multiverse so no genius could rival him. Because this Stark escaped inside a pre-collapse ship, Doom never erased his memories—and because he shares Doom’s exact face, he is the only person who can bypass Castle Doom’s biometric defenses.',
    roleInSecretWars:
      'Becomes the Resistance’s chief architect, reverse-engineering Doom’s World Heart throne before sacrificing himself to stabilize the reborn Prime Earth.',
  },
  {
    id: 'tobey-spiderman',
    name: 'Peter Parker (Tobey Maguire)',
    universe: 'Earth-96283 (Raimi-verse)',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Not present in Doomsday’s Latveria battle, leaving his Earth-96283 vulnerable as the multiverse collapsed into Battleworld.',
    mcuLogicForSecretWars:
      'Spider-Man: No Way Home established a permanent multiversal bond between Tom Holland (616), Tobey Maguire, and Andrew Garfield. When Doom stitched surviving fragments of Earths into Battleworld, a patchwork Manhattan domain pulled in Tobey’s and Andrew’s New Yorks—reuniting all three Spider-Men when Tom’s Peter seeks allies.',
    roleInSecretWars:
      'Tobey acts as the veteran anchor for Tom Holland’s grieving 616 Peter (who breaks down seeing the Stark Variant’s face), leading the Spider-Trio infiltration of Castle Doom’s lower vaults.',
  },
  {
    id: 'andrew-spiderman',
    name: 'Peter Parker (Andrew Garfield)',
    universe: 'Earth-120703 (Webb-verse)',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Survives his universe’s collapse when his slice of New York is merged into Battleworld’s urban sector.',
    mcuLogicForSecretWars:
      'Paired with Tobey and Tom via No Way Home’s established chemistry, Andrew’s scientific mind helps Reed Richards and the Stark Variant calibrate web-based harmonic resonators to disrupt Sentinel tracking.',
    roleInSecretWars:
      'Teams up with Tobey and Tom to rescue trapped heroes and keep the Savage Land’s Red Hulk cavalry from overwhelming the ground flank.',
  },
  {
    id: 'xavier-magneto',
    name: 'Professor X & Magneto',
    universe: 'Original X-Men Timeline',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'A Latverian Witch psychically infects Charles Xavier (triggering The Sentry’s rampage), and Magneto fails in a heroic last-ditch stand in Earth’s upper atmosphere as reality collapses.',
    mcuLogicForSecretWars:
      'Both fell defending their world in Doomsday, leaving the surviving mutants (Wolverine, Cyclops, Storm, Jean echoes) without their original founders on Battleworld. Rather than cheapening their Doomsday deaths by reviving them immediately, their sacrifice fuels Wolverine and the X-Men’s rebellion—and their legacy is restored when the new unified Earth includes Xavier’s School in the Mid-Credits.',
    roleInSecretWars:
      'Their Doomsday sacrifice unites the Mutant Deadlands behind Wolverine to tear down Doom’s Sentinel wall.',
  },
  {
    id: 'steve-rogers',
    name: 'Steve Rogers (Earth-828)',
    universe: 'Earth-828 (Loki-Placed Branch)',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Doomsday revealed Steve and Peggy Carter were living on Earth-828 via Loki’s intervention. When Earth-828 collided with Earth-616, Steve fought in the coalition and survived the transition to Battleworld.',
    mcuLogicForSecretWars:
      'Doctor Strange in the Multiverse of Madness established that crossing between universes causes Incursions. Steve’s life on Earth-828 gives him deep personal guilt over the collapse—driving him to become the field commander of the underground Resistance alongside the Stark Variant.',
    roleInSecretWars:
      'Leads the ground assault on Doomstadt and exposes Doom’s lies to the Thor Corps.',
  },
  {
    id: 'reed-sue',
    name: 'Reed Richards & Sue Storm',
    universe: 'Fantastic Four (Earth-828)',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Reed’s multiversal tech was hijacked by Victor von Doom at Doomstadt Tower, while Sue fought alongside Thor and Steve before Doom forged Battleworld.',
    mcuLogicForSecretWars:
      'In Marvel Comics’ Secret Wars (2015), Reed Richards is Doom’s true ideological foil—not just because of intellect, but because Victor’s hatred of Reed drove him to prove he could rule reality better than Reed could save it.',
    roleInSecretWars:
      'Sue shields the strike team and breaks the Latverian Witches’ hold on The Sentry; Reed confronts Victor at the World Heart and forces him to admit the truth.',
  },
  {
    id: 'scott-sentry',
    name: 'Scott Lang & The Sentry',
    universe: 'Earth-616',
    statusAfterDoomsday: 'TRAPPED',
    whatHappenedInDoomsday:
      'Scott Lang was frozen/incapacitated during Doom’s victory, while The Sentry’s mind was corrupted by the Latverian Witch’s psychic chain reaction.',
    mcuLogicForSecretWars:
      'Freeing Scott Lang restores Pym-particle tech (critical for shrinking and smuggling the Stark Variant’s arc-core inside Castle Doom), while Sue Storm and mutant telepaths cleansing Sentry’s mind removes Doom’s deadliest weapon.',
    roleInSecretWars:
      'Scott executes the Pym-particle infiltration; a freed Sentry turns his golden power against Doom’s citadel.',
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
      'When Steve Rogers and a Valhalla-returned Thor reveal how Earth-616’s Thor evaporated fighting Doom’s betrayal, the loyal warriors turn their lightning against Doomstadt.',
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
    whyThisHappens: {
      mcuReference: 'Avengers: Doomsday (Opening & Ending) + Secret Wars (2015) #1',
      reasoning:
        'Doomsday explicitly opens with an escape ship fleeing a dying Earth and ends with that exact ship crashing on Battleworld, revealing an alternate Tony Stark. Because Doom bragged about killing countless Starks across the multiverse, this un-erased Stark Variant is the natural catalyst—mirroring the "Life Raft" survivors of Hickman’s comics.',
    },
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
    title: 'The Underground Rebellion & The Three Spider-Men',
    subtitle: 'Across the Savage Land and Battleworld’s stitched New York, lost allies reunite.',
    image: '/avengers-secret-wars/images/savage-land.jpg',
    whyThisHappens: {
      mcuReference: 'Spider-Man: No Way Home + Doomsday Post-Credits + Ant-Man & The Wasp',
      reasoning:
        'Battleworld is a patchwork of surviving reality fragments. Because No Way Home already bonded Tom Holland, Tobey Maguire, and Andrew Garfield’s Spider-Men, their stitched New York sectors naturally converge. Freeing frozen Scott Lang gives the team Pym-Particle infiltration tech, while Doom’s Savage Land Red Hulks (shown in Doomsday’s post-credits) become a weapon the rebels turn against him.',
    },
    paragraphs: [
      'To bring down Doomstadt, the small band of survivors needs an army. Guided in secret by Stephen Strange, they slip through Battleworld’s patchwork borders into a fractured Manhattan where Earth-616’s Peter Parker reunites with Tobey Maguire and Andrew Garfield’s Spider-Men. Seeing the Stark Variant’s face hits 616 Peter like lightning—and Tobey steps forward as the steady older brother to keep him grounded.',
      'Meanwhile, Wakandan and Talokanil stealth vessels tunnel beneath the Sentinel-patrolled Shield Wall, freeing Scott Lang from stasis and uniting Wolverine’s surviving X-Men—still grieving the deaths of Professor X and Magneto in Doomsday.',
      'In the volcanic Savage Land, where Red Hulk gladiators ride armored dinosaurs, Tony Variant and Wolverine hijack the arena’s dampening towers. With Reed Richards’ equations and Pym-shrunk arc-cores, they discover Doom’s secret: Battleworld is anchored to the captured World Heart and the corrupted mind of The Sentry.',
    ],
    quote: {
      speaker: 'Peter Parker (Tobey Maguire)',
      text: '“We’ve each lost people we couldn’t save. That’s why we’re still standing here—so this time, nobody else gets left behind.”',
    },
  },
  {
    id: 'chapter-3',
    number: 'CHAPTER III',
    title: 'Valhalla’s Answer & The Siege of Castle Doom',
    subtitle: 'Thor’s Odinforce returns from Valhalla as Avengers, X-Men, and Fantastic Four charge together.',
    image: '/avengers-secret-wars/images/doomstadt-war.jpg',
    whyThisHappens: {
      mcuReference: 'Thor: Love and Thunder (Valhalla) + Doomsday (Thor’s Evaporation)',
      reasoning:
        'Thor didn’t die to a normal blade in Doomsday—he evaporated into pure Odinforce energy. Since Love and Thunder proved Valhalla is a real realm for fallen Asgardians, Battleworld’s stitching of realms pulls Valhalla’s border close enough for Thor’s Odinforce spirit to return—delivering the exact emotional proof needed to break the Thor Corps’ loyalty.',
    },
    paragraphs: [
      'The sky over Doomstadt tears open. Red Hulk warlords break free of Doom’s arena and smash through the outer iron gates. Overhead, Wakandan flyers, the three Spider-Men swinging between floating debris, and Wolverine’s X-Men tear through the resurrected Sentinels.',
      'At the center of the storm, Steve Rogers faces Doom’s Thor Corps—and the sky splits with golden Valhalla lightning. Thor Odinson descends, reformed from the raw Odinforce energy that evaporated in Doomsday, bearing the truth of Victor’s betrayal. Shaken to their core, half the Thunderers turn their hammers toward Castle Doom.',
      'Inside the Latverian sanctum, Scott Lang shrinks the strike team past Doom’s biometric shields while Sue Storm projects a blinding forcefield against the Latverian Witches—entering The Sentry’s fractured mind and freeing Bob Reynolds from Doom’s hex.',
    ],
    quote: {
      speaker: 'Thor Odinson',
      text: '“You wore a mortal’s face and struck down a god in the dark, Doom. Now answer to the thunder you stole!”',
    },
  },
  {
    id: 'chapter-4',
    number: 'CHAPTER IV',
    title: 'Two Faces, One Throne',
    subtitle: 'Tony Stark and Reed Richards face God Emperor Doom at the heart of the World Heart.',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    whyThisHappens: {
      mcuReference: 'Secret Wars (2015) #9 + Multiverse of Madness + Avengers: Endgame',
      reasoning:
        'In Hickman’s Secret Wars, the climax isn’t won by brute force—it’s won by Reed Richards exposing Doom’s deepest insecurity. Pairing Reed’s ideological confrontation with the Stark Variant physically matching Doom (mirroring Endgame’s "I am Iron Man" emotional weight) resolves both the Fantastic Four rivalry and the RDJ-Stark/Doom duality.',
    },
    paragraphs: [
      'High above the burning plains, inside a throne room woven from World Heart energy, Tony Stark steps face-to-face with Victor von Doom. Seeing his own face twisted by scarred arrogance, Tony unleashes an overcharged arc-reactor surge built from his escape ship’s core.',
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
    whyThisHappens: {
      mcuReference: 'Loki Season 2 (Loom / Yggdrasil) + MCU Phase 7 Soft-Reset',
      reasoning:
        'Loki Season 2 showed that infinite branches collapse without a living anchor, and Doomsday proved separate timelines inevitably collide in Incursions. The only permanent solution in MCU lore is weaving the surviving realities—Avengers, Fantastic Four, and X-Men—into one single, cohesive Earth.',
    },
    paragraphs: [
      'As Castle Doom crumbles, Battleworld’s 14 stitched domains begin to peel apart. Rather than letting reality vanish, Reed Richards, Stephen Strange, and the Stark Variant channel the World Heart’s final burst of energy—weaving the shattered fragments of Earth-616, Earth-828, and the mutant timelines into one single, cohesive Earth.',
      'Tony Stark stays inside the core long enough to stabilize the rebirth, giving Peter Parker and Steve Rogers one final nod before fading into golden light—mirroring the sacrifice of the Tony who started it all.',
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
