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
    step: '01 · PROLOGUE & LOKI’S MURDER',
    title: 'Incursions, Earth-10005 & The World Heart',
    summary:
      'As Incursions destroy universes (including Tobey Maguire’s Earth after Magneto detonates an antimatter bomb), only Earth-10005, Earth-828, and Earth-616 remain. Thor and Steve Rogers find Loki dead at the End of Time—his chest ripped open and the World Heart stolen by Doctor Doom, who seeks vengeance after Steve and Peggy’s arrival on Earth-828 accidentally killed Doom’s wife Valeria and son Malachi.',
    accent: 'red',
  },
  {
    step: '02 · CANNON SABOTAGE & FALLEN HEROES',
    title: 'Ant-Man, Cyclops, Beast & Nightcrawler Fall',
    summary:
      'Doom hijacks the plasma cannons built with Reed Richards to destroy Earth-10005. Scott Lang (Ant-Man) sacrifices himself inside Earth-828’s cannon after calling Cassie; Cyclops, Beast, and Nightcrawler fall on Earth-10005. Later in Latveria, Thor unmasks Doom—freezing in shock upon seeing Tony Stark’s face—allowing Doom to fatally blast him into Odinforce energy.',
    accent: 'emerald',
  },
  {
    step: '03 · FINAL COLLISION & BATTLEWORLD',
    title: 'Doom Rewrites Reality Using Loki’s Heart & James Rogers',
    summary:
      'A Latverian witch infects Professor X’s mind (spreading to Sentry), causing Earth-616 and Earth-828 to collide as Xavier, Magneto, Sentry, Shang-Chi, and Namor vanish in the crash. Using Loki’s World Heart and Steve and Peggy’s son James, Doom forges Battleworld—brainwashing the Fantastic Four into worshipful followers and forcing memory-wiped Steve Rogers into a gladiator arena as the crowd chants "Nomad."',
    accent: 'red',
  },
  {
    step: '04 · STASIS VAULTS & THE STARK POD',
    title: 'Captured Heroes & The "Stark Solutions" Twist',
    summary:
      'Tom Holland’s Spider-Man, Doctor Strange, Wanda Maximoff, Wolverine, Deadpool, Sam Wilson, Bucky, Hulk, Carol Danvers, Shuri, and Peggy Carter are trapped in Doom’s stasis/Battleworld domains. In the final scene, a "Stark Solutions" escape pod crash-lands on Battleworld carrying an un-brainwashed Tony Stark variant to AC/DC’s "Back in Black"—while Infinity Vision post-credits reveal Red Hulks riding dinosaurs.',
    accent: 'gold',
  },
];

export const CHARACTER_FATE_LEDGER: CharacterFate[] = [
  {
    id: 'tony-variant',
    name: 'Tony Stark (Stark Solutions Pod)',
    battleworldIdentity: 'The Sole Un-Brainwashed Outsider',
    universe: 'Alternate Dying Earth',
    statusAfterDoomsday: 'ALIVE',
    whatHappenedInDoomsday:
      'Escaped his own dying world in the "Stark Solutions" pod seen at the end of Doomsday, crash-landing on Battleworld free of Doom’s mind-wipe.',
    mcuLogicForSecretWars:
      'Just like the "Life Raft" survivors in Hickman’s Secret Wars (2015), Tony arrives with intact memories of the old multiverse. Because he shares Doom’s exact face (which caused Thor to hesitate), he is the only person who can bypass Doomstadt’s biometric defenses.',
    roleInSecretWars:
      'Becomes the catalyst of the Resistance—freeing the heroes from Doom’s stasis vaults and leading the final confrontation against Doom.',
  },
  {
    id: 'reed-sue',
    name: 'Fantastic Four (Reed, Sue, Johnny, Ben & Franklin)',
    battleworldIdentity: 'God Emperor Doom’s Brainwashed Royal Court',
    universe: 'Earth-828',
    statusAfterDoomsday: 'CONTROLLED',
    whatHappenedInDoomsday:
      'At the end of Doomsday, all of the Fantastic Four have their memories wiped and stand beside God Emperor Doom’s throne as his worshipful followers—with Reed zealously preaching Doom’s benevolence.',
    mcuLogicForSecretWars:
      'Directly mirrors Hickman’s Secret Wars (2015), where Sue, Franklin, and Reed’s world are reshaped under Doom’s delusion. They cannot rebel until Tony Variant, Doctor Strange, and Wanda Maximoff break Doom’s psychic hold—forcing Reed to confront the horror of what Victor did to his family.',
    roleInSecretWars:
      'Once freed from Doom’s brainwashing, Sue shields the assault on Doomstadt and Reed confronts Doom at the World Heart to weave the new Prime Earth.',
  },
  {
    id: 'steve-rogers',
    name: 'Steve Rogers ("Nomad")',
    battleworldIdentity: 'Memory-Wiped Gladiator in Doom’s Arena',
    universe: 'Earth-616 / Earth-828',
    statusAfterDoomsday: 'CONTROLLED',
    whatHappenedInDoomsday:
      'Found unworthy of Mjolnir and captured in Latveria while Doom abducted Peggy Carter and used their son James to forge Battleworld. At the end, memory-wiped Steve prepares for gladiator combat as the crowd chants "Nomad."',
    mcuLogicForSecretWars:
      'Doom’s personal revenge for Valeria and Malachi’s deaths is forcing Steve to fight endlessly in Battleworld’s arena. When the Tony Stark Variant and freed heroes break into the arena and restore his memories of Peggy and James, Steve’s fury turns him into the Resistance’s commander.',
    roleInSecretWars:
      'Breaks free of the gladiator pit and rallies the united Avengers, X-Men, and Fantastic Four against Castle Doom.',
  },
  {
    id: 'tom-spiderman',
    name: 'Tom Holland’s Spider-Man (Earth-616)',
    battleworldIdentity: 'Trapped in Doom’s Magical Stasis',
    universe: 'Earth-616',
    statusAfterDoomsday: 'TRAPPED',
    whatHappenedInDoomsday:
      'Survived the initial incursions but was captured by Doom’s magic and placed into stasis alongside Sam Wilson, Bucky, Doctor Strange, Wanda, Hulk, Carol Danvers, Shuri, Wolverine, and Deadpool.',
    mcuLogicForSecretWars:
      'Freed in Act I by the Tony Stark Variant—delivering the massive emotional gut-punch of 616 Peter seeing a living Tony Stark again after losing his mentor in Endgame.',
    roleInSecretWars:
      'Becomes the Tony Variant’s closest ally on Battleworld and helps rescue the remaining stasis captives.',
  },
  {
    id: 'strange-wanda',
    name: 'Doctor Strange, Wanda, Sam, Bucky, Hulk & Shuri',
    battleworldIdentity: 'Trapped in Doom’s Stasis Vaults',
    universe: 'Earth-616',
    statusAfterDoomsday: 'TRAPPED',
    whatHappenedInDoomsday:
      'All captured in Doom’s magical stasis pods at the end of Doomsday to populate Battleworld under Doom’s absolute control.',
    mcuLogicForSecretWars:
      'Once Tony Variant and Spider-Man breach the stasis vaults, Doctor Strange’s sorcery and Wanda Maximoff’s Chaos Magic are the only forces strong enough to shatter Doom’s memory-wipe over the Fantastic Four and Steve Rogers.',
    roleInSecretWars:
      'Strange and Wanda break Doom’s mind-control across Battleworld while Sam, Bucky, Hulk, Carol, and Shuri lead the frontline army.',
  },
  {
    id: 'wolverine-deadpool',
    name: 'Wolverine & Deadpool',
    battleworldIdentity: 'Captured Survivors of Earth-10005',
    universe: 'Earth-10005',
    statusAfterDoomsday: 'TRAPPED',
    whatHappenedInDoomsday:
      'After failing to stop the antimatter bomb in the prologue and surviving Earth-10005’s destruction (where Cyclops, Beast, and Nightcrawler died), both were trapped in Doom’s stasis.',
    mcuLogicForSecretWars:
      'Freed from stasis, Wolverine fights to avenge his fallen X-Men—while Deadpool’s chaotic meta-awareness makes him immune to Doom’s narrative illusions and key to redirecting the Savage Land’s Red Hulk dinosaur cavalry.',
    roleInSecretWars:
      'Lead the mutant & Savage Land charge that smashes through Castle Doom’s outer walls.',
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    battleworldIdentity: 'Killed by Doom / Evaporated into Odinforce',
    universe: 'Earth-616 · Asgard',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Empowered by the Odinforce, Thor nearly defeated Doom in Latveria—but hesitated when he unmasked Doom and saw Tony Stark’s face ("Stark!"), allowing Doom to blast a hole through his chest and evaporate him into Odinforce energy.',
    mcuLogicForSecretWars:
      'Thor: Love and Thunder established Valhalla as a real physical afterlife for fallen Asgardians (where Jane Foster went), and Odinforce energy cannot be destroyed. Because Battleworld merges remnants of all realms, Valhalla’s border collides with Battleworld—allowing Thor’s Odinforce spirit to return for one final battle.',
    roleInSecretWars:
      'Returns in Chapter III with Valhalla lightning, proving Doom’s deception and turning the tide at Castle Doom.',
  },
  {
    id: 'scott-lang',
    name: 'Scott Lang (Ant-Man)',
    battleworldIdentity: 'Sacrificed in Earth-828’s Plasma Cannon',
    universe: 'Earth-616',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Volunteered to stay inside Earth-828’s plasma cannon until the exact millisecond it fired to stop Doom’s hijack—making one final phone call to Cassie before being incinerated.',
    mcuLogicForSecretWars:
      'Scott’s death in Doomsday is permanent and heroic; bringing him back cheaply would undermine his sacrifice for Cassie. Instead, his Pym-Particle legacy and Cassie’s future are protected when the heroes rebuild Prime Earth.',
    roleInSecretWars:
      'Honored as one of the fallen Avengers whose sacrifice made the final stand possible.',
  },
  {
    id: 'tobey-spiderman',
    name: 'Tobey Maguire’s Spider-Man',
    battleworldIdentity: 'Fell in Prologue (No Body Seen)',
    universe: 'Alternate Raimi-Adjacent Earth',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Fought Deadpool and Wolverine to stop their antimatter bomb, only for Magneto to detonate the bomb—destroying Tobey’s world as he fell from the sky (though no body was shown).',
    mcuLogicForSecretWars:
      'Because no body was seen and Spider-Man: No Way Home bonded him to Tom Holland’s 616 Peter, Secret Wars can either leave his fate as a tragic Incursion loss—or have a surviving fragment of his New York pull him onto Battleworld alongside Andrew Garfield in the final act.',
    roleInSecretWars:
      'If a fragment of his world survived Battleworld’s stitching, he reunites with Tom Holland’s Spider-Man for the final siege.',
  },
  {
    id: 'xavier-magneto-loki',
    name: 'Loki, Professor X, Magneto, Cyclops, Beast & Nightcrawler',
    battleworldIdentity: 'Fallen in Doomsday’s Collapse',
    universe: 'TVA / Earth-10005 / Earth-616',
    statusAfterDoomsday: 'FALLEN',
    whatHappenedInDoomsday:
      'Doom killed Loki at the End of Time to steal the World Heart. Cyclops, Beast, and Nightcrawler fell on Earth-10005. Xavier, Magneto, Sentry, Shang-Chi, and Namor were lost when Earth-616 and Earth-828 collided.',
    mcuLogicForSecretWars:
      'Their deaths stand as the true cost of Doom’s victory in Doomsday. Freeing Loki’s stolen World Heart from Doom’s throne allows Reed Richards to honor their sacrifices by restoring a unified Prime Earth where the X-Men and Avengers finally coexist.',
    roleInSecretWars:
      'Loki’s World Heart becomes the exact key Reed uses to dissolve Battleworld and birth the new MCU Earth.',
  },
];

export const DOOM_CONTROL_TREE: DoomControlNode[] = [
  {
    id: 'doom',
    name: 'Victor von Doom',
    role: 'God Emperor of Battleworld',
    tier: 'EMPEROR',
    controlPct: 100,
    domain: 'Castle Doom (Avalon / Throne)',
    howDoomControlsThem:
      'Powered by Loki’s stolen World Heart and James Rogers’ sacrifice, Doom merged the remnants of Earth-616, Earth-828, and Earth-10005 into Battleworld.',
    howTheyBreakFree:
      'Doom’s rule depends on his secret staying hidden and his victims staying brainwashed. Once Tony Stark Variant breaches the stasis vaults and Reed confronts him at the World Heart, Doom’s pride unravels.',
  },
  {
    id: 'fantastic-four',
    name: 'The Fantastic Four & Franklin',
    role: 'Doom’s Brainwashed Royal Court',
    tier: 'INNER_CIRCLE',
    controlPct: 95,
    domain: 'Castle Doom Throne Room',
    howDoomControlsThem:
      'Reed Richards, Sue Storm, Johnny, Ben, and Franklin have had their memories wiped—serving as Doom’s worshipful followers while Reed preaches Doom’s benevolence.',
    howTheyBreakFree:
      'Doctor Strange and Wanda Maximoff break Doom’s memory spell during the infiltration of Doomstadt, restoring Reed and Sue’s true memories of their past.',
  },
  {
    id: 'nomad-steve',
    name: 'Steve Rogers ("Nomad")',
    role: 'Memory-Wiped Gladiator Champion',
    tier: 'INNER_CIRCLE',
    controlPct: 85,
    domain: 'Battleworld Gladiator Arena',
    howDoomControlsThem:
      'As personal punishment for Valeria and Malachi’s deaths, Doom wiped Steve’s memories and threw him into Battleworld’s gladiator pit while holding Peggy Carter in stasis.',
    howTheyBreakFree:
      'Tony Stark Variant and Tom Holland’s Spider-Man break into the arena, restoring Steve’s memories of Peggy and James so he leads the rebellion.',
  },
  {
    id: 'stasis-heroes',
    name: 'Stasis Vault Captives',
    role: 'Tom’s Spider-Man, Strange, Wanda, Sam, Bucky, Hulk, Wolverine',
    tier: 'INNER_CIRCLE',
    controlPct: 90,
    domain: 'Doom’s Magical Stasis Vaults',
    howDoomControlsThem:
      'Held in magical stasis pods inside Doom’s fortress so they cannot interfere with Battleworld’s new order.',
    howTheyBreakFree:
      'Because Tony Stark Variant shares Doom’s biometrics, he walks straight past Castle Doom’s outer scanners and shatters the stasis pods.',
  },
  {
    id: 'red-hulks',
    name: 'Savage Land Red Hulk Army',
    role: 'Barbarian Dinosaur Cavalry',
    tier: 'DOMAIN_RULER',
    controlPct: 70,
    domain: 'The Savage Land',
    howDoomControlsThem:
      'Shown in the Infinity Vision post-credits, Red Hulks ride red dinosaurs across Battleworld’s Savage Land domain.',
    howTheyBreakFree:
      'Wolverine, Deadpool, and Hulk redirect the Red Hulk dinosaur stampede straight through Castle Doom’s outer gates.',
  },
  {
    id: 'latverian-witches',
    name: 'Latverian Witches',
    role: 'Doom’s Arcane Enforcers',
    tier: 'DOMAIN_RULER',
    controlPct: 100,
    domain: 'Doomstadt & Helios',
    howDoomControlsThem:
      'The dark coven that helped Doom infiltrate the TVA, infect Professor X’s mind, and maintain Battleworld’s illusions.',
    howTheyBreakFree:
      'Wanda Maximoff (Scarlet Witch) and Doctor Strange overwhelm the coven once freed from Doom’s stasis.',
  },
];

export const SECRET_WARS_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-1',
    number: 'CHAPTER I',
    title: 'The Stark Solutions Pod & The Stasis Break',
    subtitle: 'The one man Doom couldn’t erase lands on Battleworld and frees the captured Avengers.',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    whyThisHappens: {
      mcuReference: 'Avengers: Doomsday Ending ("Stark Solutions" Pod) + Hickman’s Secret Wars #1',
      reasoning:
        'Doomsday ends with an alternate Tony Stark landing on Battleworld free of Doom’s spell, while Reed Richards and the Fantastic Four are brainwashed at Doom’s throne and Avengers like Tom Holland’s Spider-Man, Doctor Strange, Wanda, Sam Wilson, and Wolverine are trapped in stasis. Tony cannot go to Reed first—he must free the stasis captives.',
    },
    paragraphs: [
      'When the "Stark Solutions" escape pod from the end of Avengers: Doomsday opens on Battleworld, its pilot—an alternate-universe Tony Stark—discovers that Victor von Doom has merged the remnants of the multiverse into a single empire. Worse, Doom has brainwashed Reed Richards and the Fantastic Four into serving as his royal court.',
      'Unable to trust anyone near Doom’s throne, Tony uses his Stark Solutions stealth tech—and the fact that his face matches Doom’s own—to slip past Castle Doom’s outer biometric scanners and breach the magical stasis vaults.',
      'Inside, Tony shatters the pods holding Tom Holland’s Spider-Man, Doctor Strange, Wanda Maximoff, Sam Wilson, Bucky Barnes, Bruce Banner, Carol Danvers, Shuri, Peggy Carter, Wolverine, and Deadpool. For 616 Peter Parker, seeing a living Tony Stark again is overwhelming—but Tony wastes no time explaining that Doom stole Loki’s World Heart and must be stopped.',
    ],
    quote: {
      speaker: 'Tony Stark (Escape Pod Variant)',
      text: '“I don’t know what version of me you knew, kid. Right now, a tyrant wearing my face has your whole world locked in a jar—and we’re breaking it open.”',
    },
  },
  {
    id: 'chapter-2',
    number: 'CHAPTER II',
    title: 'Awakening Nomad & Breaking the Fantastic Four',
    subtitle: 'The Resistance rescues Gladiator Steve Rogers and shatters Doom’s memory-wipe over Reed and Sue.',
    image: '/avengers-secret-wars/images/spider-trio.jpg',
    whyThisHappens: {
      mcuReference: 'Doomsday Ending (Gladiator "Nomad" Steve & Brainwashed F4) + Secret Wars (2015)',
      reasoning:
        'Doomsday explicitly showed Steve Rogers memory-wiped in a gladiator arena ("Nomad") and the Fantastic Four worshiping Doom. Doctor Strange and Wanda Maximoff’s magic is the logical counter to Doom’s mind-wipe, turning Steve and Reed back into Doom’s deadliest enemies.',
    },
    paragraphs: [
      'With the stasis heroes freed, their first target is Battleworld’s gladiator arena, where Doom has forced a memory-wiped Steve Rogers to fight as "Nomad." While Sam Wilson, Bucky, and Tom Holland’s Spider-Man hold off Doom’s arena guards, Peggy Carter and Wanda break through Doom’s psychic fog—restoring Steve’s memories of Earth-828 and their son James.',
      'Meanwhile, Doctor Strange and Wanda infiltrate Doomstadt’s inner sanctum to confront the Latverian Witches and reach Reed Richards and Sue Storm. Once Wanda strips away Doom’s illusion, Reed is horrified to realize he spent months preaching the glory of the man who murdered Loki and tore his family’s world apart.',
      'Outside the capital, Wolverine, Deadpool, and Bruce Banner venture into the Savage Land—where the barbarian Red Hulks ride armored dinosaurs—and redirect their stampede straight toward Castle Doom.',
    ],
    quote: {
      speaker: 'Steve Rogers ("Nomad")',
      text: '“He took Peggy’s world. He took my son. He made me fight for his amusement. Tell me where Victor is.”',
    },
  },
  {
    id: 'chapter-3',
    number: 'CHAPTER III',
    title: 'Valhalla’s Thunder & The Siege of Castle Doom',
    subtitle: 'Thor’s Odinforce returns from Valhalla as the united heroes storm Doom’s citadel.',
    image: '/avengers-secret-wars/images/thor-valhalla.jpg',
    whyThisHappens: {
      mcuReference: 'Thor: Love and Thunder (Valhalla) + Doomsday (Thor’s Odinforce Evaporation)',
      reasoning:
        'In Doomsday, Thor died only because he hesitated upon unmasking Doom’s Stark face, evaporating into raw Odinforce energy. Because Love and Thunder established Valhalla as a real realm for fallen Asgardians, Battleworld’s merging of realms brings Valhalla’s border close enough for Thor’s Odinforce spirit to return—without cheapening permanent deaths like Scott Lang’s.',
    },
    paragraphs: [
      'The united Resistance—led by Steve Rogers, Sam Wilson, Carol Danvers, Shuri, Wolverine, and the Savage Land Red Hulks—charges across the plains of Battleworld toward Castle Doom. Wanda Maximoff clashes directly with Doom’s Latverian Witches, tearing down the citadel’s magical barriers.',
      'When Doom unleashes the full power of Loki’s World Heart to obliterate the charging heroes, the sky above Doomstadt splits with golden Valhalla lightning. Thor Odinson—whose Odinforce spirit re-anchored from Valhalla where Battleworld’s realms collide—descends onto the battlefield. This time, Thor does not hesitate at Doom’s face.',
      'Thor’s lightning shatters Doom’s outer throne defenses, clearing the path for Tony Stark Variant, Reed Richards, and Sue Storm to enter the heart of Castle Doom.',
    ],
    quote: {
      speaker: 'Thor Odinson',
      text: '“You used a dead friend’s face to strike me down, Doom. I will not hesitate twice!”',
    },
  },
  {
    id: 'chapter-4',
    number: 'CHAPTER IV',
    title: 'Everything Dies, Everything Lives',
    subtitle: 'Tony Stark and Reed Richards confront God Emperor Doom at the World Heart.',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    whyThisHappens: {
      mcuReference: 'Hickman’s Secret Wars (2015) #9 + Doomsday’s Stark/Doom Duality',
      reasoning:
        'In Hickman’s Secret Wars, Doom is defeated when Reed Richards forces him to admit his own insecurity. Combining Tony Variant’s physical duel against the man wearing his face with Reed’s confrontation at the World Heart resolves both Doomsday’s personal rivalry and the comic’s iconic climax.',
    },
    paragraphs: [
      'Inside the throne room, the Tony Stark Variant confronts Victor von Doom beside Loki’s World Heart. Overcharging his Stark Solutions arc-core, Tony forces Doom into a brutal one-on-one duel—making the God Emperor fight the very face he stole across the multiverse.',
      'While Doom is locked in combat with Tony, Reed Richards and Sue Storm reach the World Heart. Doom insists that only his iron rule keeps the remnants of reality from vanishing. Reed forces Victor to face the truth: Doom didn’t build Battleworld to save anyone—he built it out of grief and pride because he could not bear letting Reed build a better future.',
      'With the World Heart slipping from his control and his armor fracturing, Victor von Doom finally lowers his hand and admits to Reed that Reed would have done it better.',
    ],
    quote: {
      speaker: 'Reed Richards',
      text: '“You didn’t save a single world, Victor. You only froze your own grief and called it a kingdom.”',
    },
  },
  {
    id: 'chapter-5',
    number: 'CHAPTER V',
    title: 'The Sacred Dawn',
    subtitle: 'Battleworld dissolves, and one unified MCU Earth is born.',
    image: '/avengers-secret-wars/images/sacred-dawn.jpg',
    whyThisHappens: {
      mcuReference: 'Loki Season 2 (Yggdrasil) + Multiverse of Madness (End of Incursions)',
      reasoning:
        'Doomsday proved that separate Earths (616, 828, 10005) inevitably collide in Incursions, and Loki Season 2 proved timelines need a living anchor. Using Loki’s World Heart to weave the surviving realities into one unified Prime Earth ends Incursions permanently while honoring the fallen (Scott Lang, Loki, Cyclops, Beast, Nightcrawler).',
    },
    paragraphs: [
      'As Castle Doom crumbles, Battleworld begins to dissolve. Rather than letting reality vanish, Reed Richards, Doctor Strange, and the Tony Stark Variant channel the final energy of Loki’s World Heart to merge the surviving fragments of Earth-616, Earth-828, and the mutant timelines into one single, cohesive Earth.',
      'To keep the new timeline stable during the merge, the Tony Stark Variant stays inside the World Heart core, giving Peter Parker and Steve Rogers one final nod before fading into golden light—honoring the sacrifices of Earth-616’s Tony Stark and Scott Lang.',
      'When the light clears, Battleworld and the Incursions are gone forever. On the reborn Prime Earth, Avengers Tower, the Baxter Building, and a restored Xavier’s School share one sky—launching the next era of the Marvel Universe.',
    ],
    quote: {
      speaker: 'Tony Stark (Escape Pod Variant)',
      text: '“One world. No more Incursions. Make sure the next chapter is worth it.”',
    },
  },
];

export const BATTLEWORLD_REGIONS: BattleworldRegion[] = [
  {
    id: 'doomstadt',
    name: 'Castle Doom & Avalon',
    ruler: 'God Emperor Doom & Brainwashed F4',
    image: '/avengers-secret-wars/images/hero-battleworld.jpg',
    description:
      'Doom’s central capital powered by Loki’s World Heart, where the memory-wiped Fantastic Four serve at Doom’s throne and captured Avengers are held in magical stasis.',
  },
  {
    id: 'crater',
    name: 'The Stark Pod Crash Site',
    ruler: 'Tony Stark Variant Landing Zone',
    image: '/avengers-secret-wars/images/stark-pod.jpg',
    description:
      'Where the "Stark Solutions" escape pod from the end of Doomsday crashed, bringing the one un-brainwashed outsider onto Battleworld.',
  },
  {
    id: 'savage',
    name: 'The Savage Land & Arena',
    ruler: 'Red Hulks & Gladiator "Nomad" Steve',
    image: '/avengers-secret-wars/images/savage-land.jpg',
    description:
      'Teased in Doomsday’s ending and Infinity Vision post-credits: Red Hulks ride armored dinosaurs across the Savage Land while memory-wiped Steve Rogers fights in Doom’s gladiator arena.',
  },
  {
    id: 'plains',
    name: 'The Plains of Helios & Doomstadt',
    ruler: 'Final Battleground',
    image: '/avengers-secret-wars/images/doomstadt-war.jpg',
    description:
      'The battlefield where freed Avengers, X-Men, Fantastic Four, and Valhalla-returned Thor clash with Doom’s forces for the World Heart.',
  },
];
