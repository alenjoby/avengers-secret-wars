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
  battleworldIdentity: string;
  universe: string;
  statusAfterDoomsday: 'CONTROLLED' | 'FALLEN' | 'ALIVE' | 'TRAPPED';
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
    id: 'steve-rogers',
    name: 'Steve Rogers',
    battleworldIdentity: 'Gladiator Steve Rogers (Memory-Wiped Arena Champion)',
    universe: 'Earth-828 (Loki-Placed Branch)',
    statusAfterDoomsday: 'CONTROLLED',
    whatHappenedInDoomsday:
      'Steve and Peggy Carter lived on Earth-828 until the Incursion hit. After Doom’s victory at Doomstadt Tower, Steve survived the merge into Battleworld.',
    mcuLogicForSecretWars:
      'In Secret Wars (2015), Doom erases the memories of surviving heroes and assigns them new roles on Battleworld. Because Steve’s Earth-828 branch was at the center of the Incursion, Doom strips Steve’s memories of Peggy and Earth-616 and forces him to fight as Gladiator Steve Rogers in Doom’s colosseum—until the Tony Stark Variant and Peter Parker shatter his conditioning.',
    roleInSecretWars:
      'Breaks free from Doom’s arena control and leads the united Avengers, X-Men, and Fantastic Four against Doomstadt.',
  },
  {
    id: 'sentry',
    name: 'Robert Reynolds (The Sentry)',
    battleworldIdentity: 'Doom’s Bound Cosmic Deterrent',
    universe: 'Earth-616',
    statusAfterDoomsday: 'CONTROLLED',
    whatHappenedInDoomsday:
      'A Latverian Witch psychically infected Professor X, triggering a chain reaction that corrupted The Sentry’s mind and turned him destructive.',
    mcuLogicForSecretWars:
      'Keeping Sentry’s mind fractured under the Latverian Witches’ hex gives Doom an unstoppable living weapon guarding Castle Doom—until Sue Storm and surviving mutant telepaths enter his mind and break the spell.',
    roleInSecretWars:
      'Once freed from Doom’s hex in Act III, Sentry turns his full golden power against Castle Doom’s defenses.',
  },
  {
    id: 'strange',
    name: 'Stephen Strange',
    battleworldIdentity: 'Sheriff Strange (Doom’s Reluctant Chancellor)',
    universe: 'Earth-616',
    statusAfterDoomsday: 'CONTROLLED',
    whatHappenedInDoomsday:
      'Survived the collapse and became the only person besides Victor von Doom who still remembers the old multiverse.',
    mcuLogicForSecretWars:
      'Directly adapted from Hickman’s Secret Wars (2015): Strange serves as Doom’s Sheriff not out of loyalty, but because if Doom is killed abruptly without a plan, Battleworld will collapse and kill every survivor. Strange secretly hides the crashed Stark escape ship and helps Reed Richards.',
    roleInSecretWars:
      'Acts as the inside double-agent who unites the Life-Raft survivors and gives Reed the key to the World Heart.',
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    battleworldIdentity: 'Evaporated into Odinforce / Valhalla',
    universe: 'Earth-616 · Asgard',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Thor fought Doom directly at Doomstadt Tower and was overwhelmed, evaporating into pure Odinforce energy.',
    mcuLogicForSecretWars:
      'Thor: Love and Thunder proved Valhalla is a real physical realm for fallen Asgardians, and Odinforce energy cannot be destroyed. When Battleworld stitches surviving realms together, Valhalla’s border touches Battleworld—allowing Thor’s Odinforce spirit to re-anchor and expose Doom’s lies to the Thor Corps.',
    roleInSecretWars:
      'Returns in Chapter III with Valhalla lightning, fracturing Doom’s Thor Corps mid-battle.',
  },
  {
    id: 'xavier-magneto',
    name: 'Professor X & Magneto',
    battleworldIdentity: 'Fallen Founders of the Mutant Timeline',
    universe: 'Original X-Men Timeline',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Charles Xavier’s mind was infected by a Latverian Witch, and Magneto died making a desperate stand in Earth’s upper atmosphere as reality collapsed.',
    mcuLogicForSecretWars:
      'Their deaths in Doomsday remain permanent during the war on Battleworld so their sacrifice keeps its emotional weight. Their legacy drives Wolverine and the surviving X-Men to break out of the Mutant Deadlands, and Xavier’s School is reborn when the unified Prime Earth is created.',
    roleInSecretWars:
      'Their sacrifice unites the Mutant Deadlands behind Wolverine to tear down Doom’s Sentinel Wall.',
  },
  {
    id: 'tony-variant',
    name: 'Tony Stark (Escape Ship Variant)',
    battleworldIdentity: 'The Un-Brainwashed Life-Raft Survivor',
    universe: 'Alternate Dying Earth',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'While Earth-616 Tony died in Endgame, Doomsday’s opening escape ship carried this alternate Tony out of a colliding Earth, crash-landing on Battleworld at the end of the film.',
    mcuLogicForSecretWars:
      'In Doomsday, Doom bragged about killing countless Starks across the multiverse. Because this Tony escaped in a pre-collapse ship, Doom never erased his mind—and because he shares Doom’s exact face, he is the only person who can spoof Castle Doom’s biometric locks.',
    roleInSecretWars:
      'Builds the Resistance’s counter-weapon from his ship’s arc core and sacrifices himself to stabilize the new unified Earth.',
  },
  {
    id: 'tobey-andrew',
    name: 'Spider-Man Trio (Tom, Tobey & Andrew)',
    battleworldIdentity: 'Reunited Across Stitched New York',
    universe: 'Earth-616 · Earth-96283 · Earth-120703',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Tobey Maguire and Andrew Garfield were not in Doomsday’s Latveria battle; their universes were swept into the final collapse.',
    mcuLogicForSecretWars:
      'Spider-Man: No Way Home bonded all three Peters across the multiverse. When Battleworld stitches surviving fragments of different Earths together, slices of Tobey’s and Andrew’s New Yorks merge next to 616 Manhattan—reuniting the trio. Tobey becomes the older-brother anchor when 616 Peter struggles with seeing the Stark Variant’s face.',
    roleInSecretWars:
      'Lead the stealth rescue of trapped heroes and disrupt Doom’s Sentinel network.',
  },
  {
    id: 'reed-sue',
    name: 'Reed Richards & Sue Storm',
    battleworldIdentity: 'The Underground Architects',
    universe: 'Fantastic Four (Earth-828)',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Victor von Doom hijacked Reed’s multiversal tech at Doomstadt Tower and overpowered Sue and the coalition.',
    mcuLogicForSecretWars:
      'In Hickman’s Secret Wars (2015), Reed Richards is Doom’s ultimate rival—not because he hits harder, but because Victor built Battleworld out of insecurity toward Reed. Only Reed can force Doom to admit the truth at the World Heart.',
    roleInSecretWars:
      'Sue frees The Sentry’s mind; Reed defeats Doom ideologically and weaves the new Prime Earth.',
  },
  {
    id: 'wolverine-scott',
    name: 'Wolverine & Scott Lang',
    battleworldIdentity: 'Deadlands Rebel & Frozen Stasis Captive',
    universe: 'Earth-10005 & Earth-616',
    statusAfterDoomsday: 'TRAPPED',
    whatHappenedInDoomsday:
      'Scott Lang was frozen during Doom’s victory, while Wolverine and surviving mutants were trapped behind the Sentinel-guarded Shield Wall.',
    mcuLogicForSecretWars:
      'Wakandan and Talokanil stealth ships tunnel under the Shield Wall to free Scott and rally Wolverine. Scott’s Pym particles shrink the Stark arc-core past Castle Doom’s shields, while Wolverine hijacks the Savage Land’s Red Hulk gladiators.',
    roleInSecretWars:
      'Turn Doom’s own Savage Land warriors against Castle Doom and breach the inner sanctum.',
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
      'Doom’s power is built on grief and pride—not creation. When Reed Richards and the Stark Variant corner him at the throne, Doom is forced to admit Reed would have built a better world.',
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
      'Memory-altered Asgardian variants patrol the sky-walls between domains, told that Doom is the savior who rescued them from the Incursions.',
    howTheyBreakFree:
      'When Thor returns from Valhalla and exposes how Doom murdered him, half the Thor Corps turn their lightning against Doomstadt.',
  },
  {
    id: 'strange',
    name: 'Stephen Strange',
    role: 'Sheriff of Agamotto',
    tier: 'INNER_CIRCLE',
    controlPct: 55,
    domain: 'Sanctum of the Barrens',
    howDoomControlsThem:
      'Bound by an oath to keep Battleworld from tearing itself apart—because if Doom’s spell collapses suddenly without a replacement, every survivor dies.',
    howTheyBreakFree:
      'Strange secretly hides the crashed Stark escape ship from Doom’s sensors and slips Reed Richards the key to the World Heart.',
  },
  {
    id: 'savage-land',
    name: 'Gladiator Steve & Red Hulks',
    role: 'Arena Champions & Savage Land Warlords',
    tier: 'DOMAIN_RULER',
    controlPct: 75,
    domain: 'Battleworld Arenas & Savage Land',
    howDoomControlsThem:
      'Doom wipes Steve Rogers’ memories so he fights as Gladiator Steve Rogers, while Red Hulk warriors are kept busy fighting atop armored dinosaurs in the Savage Land.',
    howTheyBreakFree:
      'Tony Stark Variant and Peter Parker restore Steve’s true memories, and Wolverine redirects the Red Hulk stampede straight through Castle Doom’s outer walls.',
  },
  {
    id: 'deadlands',
    name: 'Scott Lang & Mutant Deadlands',
    role: 'Frozen Captives & Quarantined Mutants',
    tier: 'DOMAIN_RULER',
    controlPct: 45,
    domain: 'The Mutant Deadlands',
    howDoomControlsThem:
      'Scott Lang is held in stasis while Wolverine and surviving X-Men are locked behind orbital Sentinels.',
    howTheyBreakFree:
      'Wakandan and Talokanil stealth vessels tunnel beneath the Shield Wall, freeing Scott and uniting the mutants for the final assault.',
  },
];

export const SECRET_WARS_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-1',
    number: 'CHAPTER I',
    title: 'The Life Raft Opens',
    subtitle: 'The escape ship from Doomsday’s opening brings the one man Doom cannot erase.',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    whyThisHappens: {
      mcuReference: 'Avengers: Doomsday (Opening & Ending) + Hickman’s Secret Wars #1',
      reasoning:
        'In Secret Wars (2015), survival depends on a "Life Raft" ship carrying heroes who still remember the old multiverse. Doomsday’s opening escape ship—carrying an alternate Tony Stark who survived his own world’s destruction—fulfills that exact role.',
    },
    paragraphs: [
      'When the escape ship from the opening of Avengers: Doomsday crash-lands on Battleworld, its pilot—an alternate-universe Tony Stark—steps out expecting Earth, only to discover a patchwork planet ruled by Victor von Doom.',
      'Before Doom’s patrols can find the wreckage, Sheriff Stephen Strange secretly masks the crash site and brings Reed Richards and Sue Storm to meet the survivor. Both Reed and Strange are stunned when Tony removes his helmet, because God Emperor Doom wears Tony’s exact face.',
      'Strange reveals the truth: Doom wiped the memories of almost every survivor on Battleworld so no one would rebel, and he bragged in Doomsday about killing countless Starks across the multiverse to eliminate any rival genius. Because this Tony arrived from outside Doom’s spell—and shares Doom’s exact biometrics—he is the only person who can bypass Castle Doom’s inner defenses.',
    ],
    quote: {
      speaker: 'Tony Stark (Survivor Variant)',
      text: '“He killed every version of me he could find, stole my face, and erased everyone else’s minds. He missed one.”',
    },
  },
  {
    id: 'chapter-2',
    number: 'CHAPTER II',
    title: 'Awakening Gladiator Steve & The Three Spider-Men',
    subtitle: 'The Resistance frees Doom’s brainwashed champions and unites lost allies.',
    image: '/avengers-secret-wars/images/spider-trio.jpg',
    whyThisHappens: {
      mcuReference: 'Spider-Man: No Way Home + Secret Wars (2015) Memory-Wipe Lore',
      reasoning:
        'Doomsday left Battleworld’s survivors under Doom’s rule. Just as Secret Wars (2015) shows heroes forced into gladiator and baron roles with altered memories, Steve Rogers is forced to fight as Gladiator Steve Rogers until Tony and Peter Parker reach him. Meanwhile, Battleworld’s stitched New York domains reunite Tom, Tobey, and Andrew’s Spider-Men via their No Way Home bond.',
    },
    paragraphs: [
      'To build an army capable of challenging Doomstadt, the small underground cell must first wake up the heroes Doom brainwashed. In Battleworld’s central colosseum, Steve Rogers—his memories of Peggy Carter and Earth-828 stripped away—is forced to fight as Gladiator Steve Rogers, carrying a shield stamped with Doom’s crest.',
      'Tony Stark Variant and Earth-616’s Peter Parker infiltrate the arena. Across Battleworld’s stitched New York sectors, 616 Peter has already reunited with Tobey Maguire and Andrew Garfield’s Spider-Men, with Tobey steadying 616 Peter through the shock of seeing a living Tony Stark again. Together, they break into the arena, defeat the guards, and force Steve to remember who he truly is.',
      'At the same time, Wakandan and Talokanil stealth ships tunnel beneath the Sentinel Wall to rescue Scott Lang from stasis and rally Wolverine’s surviving X-Men—who are ready to avenge Professor X and Magneto. In the volcanic Savage Land, Tony and Wolverine hijack the arena towers and turn the Red Hulk warlords toward Castle Doom.',
    ],
    quote: {
      speaker: 'Gladiator Steve Rogers (Awakening)',
      text: '“I remember Earth-828. I remember what Victor did to all of us. Tell me where the fight is.”',
    },
  },
  {
    id: 'chapter-3',
    number: 'CHAPTER III',
    title: 'Valhalla’s Answer & The Freeing of The Sentry',
    subtitle: 'Thor returns from Valhalla to shatter the Thor Corps while Sue Storm frees Doom’s deadliest weapon.',
    image: '/avengers-secret-wars/images/thor-valhalla.jpg',
    whyThisHappens: {
      mcuReference: 'Thor: Love and Thunder (Valhalla) + Doomsday (Thor & Sentry’s Fates)',
      reasoning:
        'Thor did not die to an ordinary weapon in Doomsday—he evaporated into raw Odinforce energy. Because Love and Thunder confirmed Valhalla is a real physical realm, Battleworld’s merging of realms brings Valhalla close enough for Thor’s Odinforce spirit to return. Meanwhile, freeing The Sentry removes the cosmic weapon Doom gained when Latverian Witches corrupted Professor X in Doomsday.',
    },
    paragraphs: [
      'The united Resistance—Avengers, X-Men, Fantastic Four, Wakandans, Talokanil, and the Red Hulk cavalry—marches across the plains toward Castle Doom. Overhead, Doom’s Thor Corps descend to annihilate them, believing Doom is the savior who rescued Asgard from the Incursions.',
      'As Gladiator Steve Rogers stands his ground, golden lightning splits the sky. Thor Odinson—re-anchored from Valhalla through the Odinforce energy that evaporated in Doomsday—descends onto the battlefield. Facing the Thor Corps, Thor reveals how Victor von Doom betrayed the coalition and murdered him. Shaken by the truth, half the Thor Corps turn their hammers against Doomstadt.',
      'Inside the citadel, Scott Lang shrinks the strike team past Doom’s outer shields. While Wolverine and the three Spider-Men hold off the Latverian Witches, Sue Storm projects a protective forcefield around Bob Reynolds and enters his fractured mind—breaking the witches’ hex so The Sentry turns his full power against Doom’s fortress.',
    ],
    quote: {
      speaker: 'Thor Odinson',
      text: '“You struck me down behind a stolen face, Victor. Now face the thunder you thought you buried!”',
    },
  },
  {
    id: 'chapter-4',
    number: 'CHAPTER IV',
    title: 'Everything Dies, Everything Lives',
    subtitle: 'Tony Stark and Reed Richards confront God Emperor Doom at the World Heart.',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    whyThisHappens: {
      mcuReference: 'Hickman’s Secret Wars (2015) #9 + Avengers: Endgame',
      reasoning:
        'In the greatest moment of Hickman’s Secret Wars, Doom is not defeated by a stronger punch—he is defeated when Reed Richards forces him to confront his own pride. Combining Reed’s ideological victory with Tony Stark Variant’s physical showdown against the man wearing his face brings both the Fantastic Four and Iron Man arcs to a definitive close.',
    },
    paragraphs: [
      'With Castle Doom falling around them, the Tony Stark Variant uses his matching biometrics to breach the throne room, confronting Victor von Doom beside the World Heart. Armed with an overcharged arc-reactor built from his Life-Raft ship, Tony pushes Doom to his physical limit—forcing the God Emperor to fight a man wearing his own face.',
      'While Doom is locked in combat with Tony, Reed Richards reaches the World Heart. Doom tries to crush them both, claiming that only his iron rule keeps Battleworld from tearing apart. Reed refuses to back down and forces Victor to face the truth he has hidden since Latveria: Doom never saved the multiverse out of love—he froze it out of pride because he could not bear letting Reed build a better future.',
      'With the World Heart slipping from his grasp and his armor fracturing, Victor von Doom finally lowers his hand and admits the truth to his oldest rival: Reed would have done it better.',
    ],
    quote: {
      speaker: 'Reed Richards',
      text: '“You didn’t save a single world, Victor. You just built a monument to your own grief—and now it’s over.”',
    },
  },
  {
    id: 'chapter-5',
    number: 'CHAPTER V',
    title: 'The Sacred Dawn',
    subtitle: 'Battleworld dissolves, and one unified MCU Earth is born.',
    image: '/avengers-secret-wars/images/sacred-dawn.jpg',
    whyThisHappens: {
      mcuReference: 'Loki Season 2 + Doctor Strange in the Multiverse of Madness',
      reasoning:
        'Multiverse of Madness proved that separate universes inevitably collide in Incursions, and Loki Season 2 showed that infinite branches collapse without a living anchor. The only permanent ending to the Multiverse Saga is weaving the surviving worlds—Avengers, Fantastic Four, and X-Men—into one single, unified Prime Earth.',
    },
    paragraphs: [
      'As Castle Doom crumbles, Battleworld begins to dissolve. Rather than letting reality vanish, Reed Richards, Stephen Strange, and the Tony Stark Variant channel the World Heart’s final energy to merge the surviving fragments of Earth-616, Earth-828, and the mutant timelines into one single, cohesive Earth.',
      'To keep the new timeline stable during the merge, the Stark Variant stays inside the World Heart core, giving Peter Parker and Steve Rogers one final nod before fading into golden light—honoring the legacy of the Tony Stark who started the entire journey.',
      'When the light clears, Battleworld and the Incursions are gone forever. On the reborn Prime Earth, Avengers Tower, the Baxter Building, and a newly opened Xavier’s School share one sky—launching the next era of the Marvel Universe.',
    ],
    quote: {
      speaker: 'Tony Stark (Survivor Variant)',
      text: '“One world. No more Incursions. Make sure the next chapter is worth it.”',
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
      'The obsidian capital of Battleworld where Victor von Doom rules from the World Heart throne, guarded by Latverian Witches, The Sentry, and the Thor Corps.',
  },
  {
    id: 'crater',
    name: 'The Life-Raft Crash Site',
    ruler: 'Resistance Starting Point',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    description:
      'Where the escape ship from Doomsday’s opening crashed, sparking the secret alliance between the Stark Variant, Reed Richards, and Sheriff Strange.',
  },
  {
    id: 'savage',
    name: 'The Savage Land & Arenas',
    ruler: 'Gladiator Steve & Red Hulks',
    image: '/avengers-secret-wars/images/savage-land.jpg',
    description:
      'The brutal proving grounds where Doom forces memory-wiped heroes like Gladiator Steve Rogers and Red Hulk warriors to fight—until the Resistance turns them against Doom.',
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
