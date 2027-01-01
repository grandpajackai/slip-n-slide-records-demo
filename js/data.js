/*
 * Slip-N-Slide Records — "Home of the Hits" 3D Label World Data
 * All quotes sourced directly from Ted Lucas interviews (Trapital, NiteCap, CBS Miami, Billboard, Axios, Shadow League).
 * Current Roster verified from slipnsliderecords.com/pages/artist.
 * Legacy Hall strictly includes only artists with verifiable current ties to Slip-N-Slide Records.
 */
window.SNS_DATA = {
  // Exact pixel-measured brass clothing rail on assets/plates/merch-boutique.jpg
  boutiqueRail: [[0.335, 0.398], [0.725, 0.398]],

  // Exact pixel-measured wooden record crate on assets/plates/vinyl-shop.jpg
  crateGeometry: {
    well: [
      [0.16, 0.58],
      [0.51, 0.53],
      [0.77, 0.66],
      [0.34, 0.79]
    ],
    lip: [
      [0.14, 0.58],
      [0.34, 0.80],
      [0.79, 0.66],
      [0.77, 0.91],
      [0.34, 1.00],
      [0.15, 0.92]
    ],
    slotsDesktop: [
      { quad: [[0.20, 0.43], [0.47, 0.39], [0.48, 0.64], [0.22, 0.69]] },
      { quad: [[0.23, 0.45], [0.51, 0.41], [0.53, 0.67], [0.25, 0.72]] },
      { quad: [[0.27, 0.48], [0.56, 0.43], [0.58, 0.70], [0.29, 0.76]] },
      { quad: [[0.31, 0.51], [0.62, 0.46], [0.64, 0.74], [0.33, 0.80]] },
      { quad: [[0.35, 0.55], [0.68, 0.50], [0.70, 0.79], [0.37, 0.85]] }
    ],
    slotsMobile: [
      { quad: [[0.22, 0.44], [0.52, 0.40], [0.54, 0.67], [0.24, 0.72]] },
      { quad: [[0.28, 0.49], [0.60, 0.44], [0.62, 0.73], [0.30, 0.79]] },
      { quad: [[0.34, 0.54], [0.68, 0.49], [0.70, 0.79], [0.36, 0.85]] }
    ]
  },

  merch: [
    {
      handle: "varsity-jacket",
      title: "Slip-N-Slide Heritage Varsity Jacket",
      price: "$285",
      note: "Heavyweight black Melton wool with cream leather sleeves and gold SNS 94 chenille crest.",
      img: "assets/merch-hanging/varsity-jacket.webp",
      url: "https://slipnsliderecords.com/products/slip-n-slide-varsity-jacket"
    },
    {
      handle: "hits-hoodie",
      title: "Home of the Hits Heavyweight Hoodie",
      price: "$135",
      note: "Sun-faded charcoal fleece with Art Deco gold and coral chest embroidery.",
      img: "assets/merch-hanging/hits-hoodie.webp",
      url: "https://slipnsliderecords.com/collections/merch"
    },
    {
      handle: "liberty-bomber",
      title: "Est. 1994 Liberty City Satin Bomber",
      price: "$210",
      note: "Deep emerald satin shell with champagne-gold trim and heritage 1994 monogram.",
      img: "assets/merch-hanging/liberty-bomber.webp",
      url: "https://slipnsliderecords.com/collections/merch"
    },
    {
      handle: "design-district-tee",
      title: "Design District Vintage Wash Tee",
      price: "$65",
      note: "Boxy bone-cream cotton tee celebrating the Miami Design District capsule.",
      img: "assets/merch-hanging/design-district-tee.webp",
      url: "https://slipnsliderecords.com/collections/merch"
    },
    {
      handle: "platinum-track",
      title: "305 Platinum Tour Track Jacket",
      price: "$165",
      note: "Pearl-white shell with Miami turquoise and metallic gold shoulder piping.",
      img: "assets/merch-hanging/platinum-track.webp",
      url: "https://slipnsliderecords.com/collections/merch"
    },
    {
      handle: "ocean-coach",
      title: "Ocean Drive Heritage Coach Jacket",
      price: "$155",
      note: "Deep ocean-teal clearcoat nylon with brushed-brass snaps and Miami crest.",
      img: "assets/merch-hanging/ocean-coach.webp",
      url: "https://slipnsliderecords.com/collections/merch"
    }
  ],

  albums: [
    {
      id: "based-on-a-true-story",
      title: "Based on a True Story",
      artist: "Trick Daddy",
      year: "1997",
      note: "Written inside prison and backed by Ted Lucas to fulfill his vow to Hollywood. The debut that launched Slip-N-Slide.",
      cover: "assets/covers/based-on-a-true-story.jpg",
      url: "https://open.spotify.com/search/Trick%20Daddy%20Based%20on%20a%20True%20Story"
    },
    {
      id: "www-thug-com",
      title: "www.thug.com",
      artist: "Trick Daddy (feat. Trina)",
      year: "1998",
      note: "Home to the breakout anthem 'Nann' introducing Trina to the world. Certified Gold and an enduring Miami classic.",
      cover: "assets/covers/www-thug-com.jpg",
      url: "https://open.spotify.com/search/Trick%20Daddy%20www.thug.com"
    },
    {
      id: "da-baddest-bitch",
      title: "Da Baddest Bitch",
      artist: "Trina",
      year: "2000",
      note: "Certified Gold debut from Liberty City's Diamond Princess. Once Trina signed, Ted Lucas said it was game over.",
      cover: "assets/covers/da-baddest-bitch.jpg",
      url: "https://open.spotify.com/search/Trina%20Da%20Baddest%20Bitch"
    },
    {
      id: "thugs-are-us",
      title: "Thugs Are Us",
      artist: "Trick Daddy",
      year: "2001",
      note: "Certified Platinum landmark anchored by 'I'm a Thug.' Cemented Slip-N-Slide as a national hip-hop powerhouse.",
      cover: "assets/covers/thugs-are-us.jpg",
      url: "https://open.spotify.com/search/Trick%20Daddy%20Thugs%20Are%20Us"
    },
    {
      id: "port-of-miami",
      title: "Port of Miami",
      artist: "Rick Ross",
      year: "2006",
      note: "Debuted at #1 on the Billboard 200 on the strength of 'Hustlin'.' Ross returned in 2024 to feature on Teenear's Slip-N-Slide single 'Moment.'",
      cover: "assets/covers/port-of-miami.jpg",
      url: "https://open.spotify.com/search/Rick%20Ross%20Port%20of%20Miami"
    },
    {
      id: "the-real-testament",
      title: "The Real Testament",
      artist: "Plies",
      year: "2007",
      note: "Gold-certified breakout featuring 'Shawty.' Plies remains featured on Slip-N-Slide's official About page and Instagram bio.",
      cover: "assets/covers/the-real-testament.jpg",
      url: "https://open.spotify.com/search/Plies%20The%20Real%20Testament"
    },
    {
      id: "tyte-major",
      title: "Major",
      artist: "TYTE",
      year: "2025",
      note: "Surpassed 10 million streams in December 2026. Leads the new wave of Slip-N-Slide Records with over 400K monthly listeners.",
      cover: "assets/covers/tyte-major.jpg",
      url: "https://open.spotify.com/search/TYTE%20Major"
    }
  ],

  directoryGroups: [
    {
      title: "Arrival & Founding Narrative",
      rooms: [
        { id: "ocean-drive", name: "Ocean Drive Arrival", sub: "Miami Beach · Home of the Hits" },
        { id: "origin-story", name: "1994: The Promise", sub: "Ted Lucas's True Origin Story" },
        { id: "lobby", name: "HQ Lobby", sub: "Est. 1994 · Central Hub" }
      ]
    },
    {
      title: "Flagship Experiences",
      rooms: [
        { id: "all-artists", name: "The 305 Session", sub: "All Current Artists · TYTE Lead" },
        { id: "legacy-hall", name: "Legacy Hall", sub: "30M+ Records · Current-Tie Legends" },
        { id: "merch-boutique", name: "Merch Boutique", sub: "Interactive WebGL Clothing Rack" },
        { id: "vinyl-shop", name: "Greatest Hits Vinyl Room", sub: "Interactive 3D Record Crate" },
        { id: "label-services", name: "Label Services & Label-in-a-Box", sub: "Executive War Room Demo" }
      ]
    },
    {
      title: "Current Artist Wing",
      rooms: [
        { id: "artist-trick", name: "Trick Daddy", sub: "Liberty City Kitchen & Booth" },
        { id: "artist-trina", name: "Trina", sub: "Diamond Princess Vault" },
        { id: "artist-tnt", name: "TNT (Trick & Trina)", sub: "Miami Live Soundstage" },
        { id: "artist-tyte", name: "TYTE", sub: "The 'Major' 10M+ Control Room" },
        { id: "artist-mike", name: "Mike Smiff", sub: "Wynwood Courtyard Studio" },
        { id: "artist-teenear", name: "Teenear", sub: "Sunset Glass Conservatory" },
        { id: "artist-sebastian", name: "Sebastian Mikael", sub: "Stockholm-to-Miami Loft" },
        { id: "artist-babiij", name: "Babii J", sub: "Neon Vice Creator Suite" }
      ]
    }
  ],

  scenes: {
    "ocean-drive": {
      backTo: null,
      mobileFocus: 0.64,
      plate: "assets/plates/ocean-drive.jpg",
      video: "assets/video/ocean-drive.mp4",
      mobilePortrait: {
        plate: "assets/plates/ocean-drive-mobile.jpg",
        video: "assets/video/ocean-drive-mobile.mp4",
        focus: 0.5105
      },
      eyebrow: "OCEAN DRIVE · MIAMI BEACH · EST. 1994",
      title: "Slip-N-Slide Records",
      note: "Welcome to the Home of the Hits. Founded by Ted Lucas in 1994, Slip-N-Slide grew from a promise in Liberty City into 30 million records sold worldwide.",
      hint: "Step inside HQ Lobby or begin with Ted Lucas's 1994 founding story",
      links: [
        { label: "Enter HQ Lobby →", go: "lobby" },
        { label: "1994 Origin Story", short: "Origin", go: "origin-story" },
        { label: "The 305 Session", short: "305 Session", go: "all-artists" }
      ],
      hotspots: [
        { id: "enter-hq", x: 0.60, y: 0.68, mx: 0.48, my: 0.49, label: "Enter HQ Lobby", short: "Enter", kind: "door", go: "lobby" },
        { id: "ted-welcome", x: 0.70, y: 0.54, mx: 0.68, my: 0.55, label: "Ted Lucas · Founder", short: "Ted Lucas", kind: "station",
          eyebrow: "FOUNDER & CEO · TED LUCAS",
          title: "“Slide to the Top”",
          note: "“I told everybody from day one: that if things slipped and I was let into the game, then we were going to slide to the top.” — Ted Lucas (Billboard)",
          links: [
            { label: "Walk Into 1994 Origin Story →", go: "origin-story" },
            { label: "Visit Label Services Office", go: "label-services" }
          ]
        },
        { id: "maybach", x: 0.30, y: 0.50, mx: 0.24, my: 0.67, label: "305 Flagship Arrival", short: "Flagship", kind: "station",
          eyebrow: "MIAMI BEACH · OCEAN DRIVE",
          title: "From Trunk Hustle to Flagship",
          note: "In 1994, Ted drove CDs from Homestead Flea Market to Orlando every week. Today, Slip-N-Slide stands as Billboard's celebrated #1 Independent Record Label.",
          links: [
            { label: "Enter HQ Lobby →", go: "lobby" }
          ]
        }
      ]
    },

    "origin-story": {
      backTo: "ocean-drive",
      backLabel: "← Ocean Drive",
      mobileFocus: 0.52,
      plate: "assets/plates/origin-story.jpg",
      video: "assets/video/origin-story.mp4",
      eyebrow: "1994 ORIGIN ARCHIVE · IN TED LUCAS'S OWN WORDS",
      title: "The Promise to Hollywood",
      note: "Tap any artifact in the room to walk through the true founding story of Slip-N-Slide Records, sourced directly from Ted Lucas's interviews.",
      hint: "Select each artifact to explore the five chapters of 1994",
      links: [
        { label: "Continue to HQ Lobby →", go: "lobby" },
        { label: "Visit Legacy Hall", go: "legacy-hall" }
      ],
      hotspots: [
        {
          id: "suntown", x: 0.21, y: 0.56, label: "1. Suntown Records", short: "1 · Suntown", kind: "station",
          eyebrow: "CHAPTER I · THE SEED",
          title: "Suntown Records & Hollywood",
          note: "Ted's father was an electrician wiring a local studio called Suntown Records. There, Ted met Derek 'Hollywood' Harris—Trick Daddy's brother—who planted the music seed.",
          links: [{ label: "Next: Dorm Room Lightbulb", focus: "lightbulb" }]
        },
        {
          id: "lightbulb", x: 0.35, y: 0.38, label: "2. The Lightbulb", short: "2 · Lightbulb", kind: "station",
          eyebrow: "CHAPTER II · COLLEGE PRACTICE",
          title: "Walking Away From the NFL",
          note: "Realizing the NFL odds were slim, Ted discovered Luther Campbell owned his own label. “So you tell me a Black guy can own a record company too? That's when the light bulb clicked.”",
          links: [{ label: "Next: The Promise", focus: "promise" }]
        },
        {
          id: "promise", x: 0.54, y: 0.22, label: "3. Est. 1994 Promise", short: "3 · Promise", kind: "station",
          eyebrow: "CHAPTER III · THE VOW",
          title: "Fulfilling Hollywood's Dream",
          note: "Hollywood was killed and Trick Daddy went to prison at 16, writing 'Based on a True Story' inside. Ted vowed: “I would take every dollar I got and fulfill what your brother seen in you.”",
          links: [{ label: "Next: Trunk Hustle", focus: "trunk" }]
        },
        {
          id: "trunk", x: 0.72, y: 0.62, label: "4. Homestead → Orlando", short: "4 · Trunk Run", kind: "station",
          eyebrow: "CHAPTER IV · INDEPENDENT GRIND",
          title: "Out the Trunk on the Turnpike",
          note: "Friday mornings started at Homestead Flea Market dropping CDs out the trunk, followed by daily four-hour drives up to Orlando while personally policing bootleggers.",
          links: [{ label: "Next: Florida Map & Trina", focus: "florida-map" }]
        },
        {
          id: "florida-map", x: 0.88, y: 0.32, label: "5. Trina & 30M+ Sold", short: "5 · Trina", kind: "station",
          eyebrow: "CHAPTER V · GAME OVER",
          title: "Trina & The Home of the Hits",
          note: "It took Ted two to three months to convince a young Trina from Northwestern High School that she was a recording artist. Once she signed, “it was game over.” Over 30 million records followed.",
          links: [{ label: "Enter HQ Lobby →", go: "lobby" }]
        }
      ]
    },

    "lobby": {
      backTo: "ocean-drive",
      backLabel: "← Ocean Drive",
      mobileFocus: 0.5,
      plate: "assets/plates/lobby.jpg",
      video: "assets/video/lobby.mp4",
      eyebrow: "SLIP-N-SLIDE HEADQUARTERS · MIAMI",
      title: "Home of the Hits Lobby",
      note: "Choose a doorway to explore the active roster, the 305 all-artists session, Legacy Hall, the Merch Boutique, the Greatest Hits Vinyl Room, or Label Services.",
      hint: "Select any doorway or open Rooms in the top right",
      links: [
        { label: "The 305 Session (All Artists)", go: "all-artists" },
        { label: "Merch Boutique", short: "Merch", go: "merch-boutique" },
        { label: "Vinyl Room", short: "Vinyl", go: "vinyl-shop" },
        { label: "Label-in-a-Box", go: "label-services" }
      ],
      hotspots: [
        { id: "door-session", x: 0.23, y: 0.48, label: "The 305 Session", short: "305 Session", kind: "door", go: "all-artists" },
        { id: "door-legacy", x: 0.34, y: 0.48, label: "Legacy Hall", short: "Legacy", kind: "door", go: "legacy-hall" },
        { id: "door-merch", x: 0.65, y: 0.48, label: "Merch Boutique", short: "Merch", kind: "door", go: "merch-boutique" },
        { id: "door-vinyl", x: 0.77, y: 0.48, label: "Vinyl Room", short: "Vinyl", kind: "door", go: "vinyl-shop" },
        { id: "desk-services", x: 0.14, y: 0.67, label: "Label Services", short: "Services", kind: "door", go: "label-services" },
        { id: "crest-origin", x: 0.50, y: 0.38, label: "1994 Origin Story", short: "Origin", kind: "door", go: "origin-story" }
      ]
    },

    "all-artists": {
      backTo: "lobby",
      mobileTnt: {
        id: "grp-tnt", x: 0.17, y: 0.36, mobileFocus: 0.174, label: "TNT", picker: "TNT",
        eyebrow: "CURRENT ROSTER · THE DUO",
        title: "TNT (Trick & Trina)",
        note: "Trina reviews tour visuals while Trick Daddy pours Miami cafecito. The duo returned with their 2026 Slip-N-Slide remix.",
        links: [{ label: "Enter TNT Soundstage →", go: "artist-tnt" }]
      },
      backLabel: "← HQ Lobby",
      mobileFocus: 0.47,
      plate: "assets/plates/all-artists.jpg",
      video: "assets/video/all-artists.mp4",
      eyebrow: "CURRENT ROSTER · ALL ARTISTS TOGETHER · FEATURED LEAD: TYTE",
      title: "The 305 Session",
      note: "Every current Slip-N-Slide artist in motion overlooking Biscayne Bay, anchored by rising flagship lead TYTE at the SSL console. Tap any artist to focus and step into their solo room.",
      hint: "Tap any artist in the studio to focus the camera and enter their room",
      links: [
        { label: "Step Into TYTE's Room →", go: "artist-tyte" },
        { label: "TNT Soundstage", go: "artist-tnt" }
      ],
      hotspots: [
        {
          id: "lead-tyte", x: 0.47, y: 0.61, mx: 0.44, my: 0.60, mobileFocus: 0.485, picker: "TYTE", label: "TYTE · Session Lead", short: "TYTE · Lead", kind: "lead",
          eyebrow: "FEATURED PROTAGONIST · CURRENT ROSTER",
          title: "TYTE",
          note: "Leading the new Slip-N-Slide wave with over 402K monthly Spotify listeners. His breakout single 'Major' crossed 10 million streams in December 2026.",
          links: [
            { label: "Enter TYTE's Control Room →", go: "artist-tyte" },
            { label: "Official Artist Page", url: "https://slipnsliderecords.com/pages/tyte" }
          ]
        },
        {
          id: "grp-trina", x: 0.10, y: 0.46, mobileFocus: 0.073, picker: "Trina", label: "Trina", kind: "station",
          eyebrow: "CURRENT ROSTER · DIAMOND PRINCESS",
          title: "Trina",
          note: "Reviewing tour visuals in the velvet alcove. Still setting the bar for Miami hip-hop alongside Trick Daddy on their 2026 Slip-N-Slide remix.",
          links: [
            { label: "Enter Trina's Vault →", go: "artist-trina" },
            { label: "TNT Duo Stage", go: "artist-tnt" }
          ]
        },
        {
          id: "grp-trick", x: 0.28, y: 0.46, mobileFocus: 0.275, picker: "Trick Daddy", label: "Trick Daddy", kind: "station",
          eyebrow: "CURRENT ROSTER · FOUNDING PILLAR",
          title: "Trick Daddy",
          note: "Pouring Miami cafecito at the marble bar. The first artist Ted Lucas signed in 1994 and the heartbeat of Slip-N-Slide.",
          links: [
            { label: "Enter Trick Daddy's Room →", go: "artist-trick" },
            { label: "TNT Duo Stage", go: "artist-tnt" }
          ]
        },
        {
          id: "grp-babii", x: 0.36, y: 0.28, mobileFocus: 0.365, picker: "Babii J", label: "Babii J", kind: "station",
          eyebrow: "CURRENT ROSTER · NEXT GEN",
          title: "Babii J",
          note: "Capturing vertical session visuals on a cinema gimbal. Known for '4 And A Baby' and 'Respect' on Slip-N-Slide.",
          links: [{ label: "Enter Babii J's Suite →", go: "artist-babiij" }]
        },
        {
          id: "grp-teenear", x: 0.68, y: 0.48, mobileFocus: 0.692, picker: "Teenear", label: "Teenear", kind: "station",
          eyebrow: "CURRENT ROSTER · R&B",
          title: "Teenear",
          note: "Warming up harmonies at the grand piano. Released 'Moment' featuring Rick Ross on Slip-N-Slide Records alongside hits with Lil Baby and Wale.",
          links: [{ label: "Enter Teenear's Conservatory →", go: "artist-teenear" }]
        },
        {
          id: "grp-sebastian", x: 0.74, y: 0.30, mx: 0.725, my: 0.39, mobileFocus: 0.748, picker: "Sebastian", label: "Sebastian Mikael", short: "Sebastian", kind: "station",
          eyebrow: "CURRENT ROSTER · R&B / SOUL",
          title: "Sebastian Mikael",
          note: "Playing electric guitar by the Biscayne Bay window. Discovered on YouTube from Sweden and charted #8 on Billboard with 'Last Night.'",
          links: [{ label: "Enter Sebastian's Loft →", go: "artist-sebastian" }]
        },
        {
          id: "grp-mike", x: 0.88, y: 0.56, mobileFocus: 0.905, picker: "Mike Smiff", label: "Mike Smiff", kind: "station",
          eyebrow: "CURRENT ROSTER · 305 LYRICIST",
          title: "Mike Smiff",
          note: "Locking in drums on the MPC. Miami street storyteller behind 'God Is Real' featuring Toosii and collaborations with Trick Daddy.",
          links: [{ label: "Enter Mike Smiff's Courtyard →", go: "artist-mike" }]
        }
      ]
    },

    "artist-trick": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.46,
      plate: "assets/plates/artist-trick.jpg",
      video: "assets/video/artist-trick.mp4",
      eyebrow: "CURRENT ARTIST WING · LIBERTY CITY",
      title: "Trick Daddy",
      note: "The voice that started Slip-N-Slide in 1994. From writing 'Based on a True Story' in prison to multi-platinum classics and Miami culinary icon.",
      hint: "Tap stations to explore Trick Daddy's catalog and TNT stage",
      links: [
        { label: "TNT (Trick & Trina) Stage →", go: "artist-tnt" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/trick-daddy" },
        { label: "Greatest Hits Vinyl", go: "vinyl-shop" }
      ],
      hotspots: [
        { id: "trick-mic", x: 0.62, y: 0.52, label: "1994 Gold Mic", short: "Gold Mic", kind: "station",
          eyebrow: "TRICK DADDY · CATALOG",
          title: "Based on a True Story → Thugs Are Us",
          note: "Trick Daddy's grit turned Slip-N-Slide from a Liberty City promise into a national force.",
          links: [{ label: "Lift His Vinyl in Record Room →", go: "vinyl-shop" }]
        },
        { id: "trick-kitchen", x: 0.44, y: 0.68, label: "Miami Kitchen", short: "Kitchen", kind: "station",
          eyebrow: "TRICK DADDY · CULTURE",
          title: "Heart of the 305",
          note: "Still the unmistakable public face of Miami hip-hop and Slip-N-Slide's founding pillar.",
          links: [{ label: "Next Artist: Trina →", go: "artist-trina" }]
        }
      ]
    },

    "artist-trina": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.5,
      plate: "assets/plates/artist-trina.jpg",
      video: "assets/video/artist-trina.mp4",
      eyebrow: "CURRENT ARTIST WING · DIAMOND PRINCESS",
      title: "Trina",
      note: "Discovered out of Northwestern High School in Liberty City. After debuting on 'Nann' and dropping 'Da Baddest Bitch,' she defined Southern female rap.",
      hint: "Tap stations in Trina's vault or continue through the Artist Wing",
      links: [
        { label: "TNT (Trick & Trina) Stage →", go: "artist-tnt" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/trina" }
      ],
      hotspots: [
        { id: "trina-wardrobe", x: 0.34, y: 0.44, label: "Couture Stage Coat", short: "Stage Coat", kind: "station",
          eyebrow: "TRINA · ICONIC ERA",
          title: "“It Was Game Over”",
          note: "Ted Lucas spent months convincing Trina to sign. The moment her first record dropped, hip-hop changed forever.",
          links: [{ label: "Lift 'Da Baddest Bitch' Vinyl →", go: "vinyl-shop" }]
        },
        { id: "trina-mic", x: 0.68, y: 0.54, label: "Diamond Mic", kind: "station",
          eyebrow: "TRINA · LIVE & RADIO",
          title: "Still Running Miami",
          note: "Active on Slip-N-Slide's current roster with new 2026 music alongside Trick Daddy.",
          links: [{ label: "Enter TNT Soundstage →", go: "artist-tnt" }]
        }
      ]
    },

    "artist-tnt": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.5,
      plate: "assets/plates/artist-tnt.jpg",
      video: "assets/video/artist-tnt.mp4",
      eyebrow: "CURRENT ARTIST WING · THE DUO",
      title: "TNT (Trick & Trina)",
      note: "Miami's royal duo back on one stage. From 'Nann' in 1998 to their February 2026 Slip-N-Slide remix, Trick and Trina remain the label's heartbeat.",
      hint: "Explore the TNT live stage or move to TYTE's control room",
      links: [
        { label: "Next: TYTE's Control Room →", go: "artist-tyte" },
        { label: "Official TNT Page", url: "https://slipnsliderecords.com/pages/trick-daddy-trina" }
      ],
      hotspots: [
        { id: "tnt-stage", x: 0.50, y: 0.45, label: "TNT Live Mics", kind: "station",
          eyebrow: "TRICK DADDY & TRINA",
          title: "Three Decades of Chemistry",
          note: "Named in Slip-N-Slide's official Instagram bio and headlining the label's current roster.",
          links: [{ label: "Back to All-Artists Session", go: "all-artists" }]
        }
      ]
    },

    "artist-tyte": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.45,
      plate: "assets/plates/artist-tyte.jpg",
      video: "assets/video/artist-tyte.mp4",
      eyebrow: "CURRENT ARTIST WING · FLAGSHIP NEW WAVE",
      title: "TYTE",
      note: "The highest-streaming new-generation artist on Slip-N-Slide with 402K+ monthly Spotify listeners. 'Major' surpassed 10 million streams in December 2026.",
      hint: "Tap the 10M+ plaque or mixing console to explore TYTE's releases",
      links: [
        { label: "Next: Mike Smiff →", go: "artist-mike" },
        { label: "Official TYTE Page", url: "https://slipnsliderecords.com/pages/tyte" }
      ],
      hotspots: [
        { id: "tyte-plaque", x: 0.67, y: 0.34, label: "10M+ Streams Plaque", short: "10M+ Streams", kind: "station",
          eyebrow: "MILESTONE · DEC 2026",
          title: "“Major” — 10 Million Streams",
          note: "Alongside 'In Route' and 'Take The Rubber Off,' TYTE is bringing the authentic Florida sound to a global streaming audience.",
          links: [{ label: "Inspect 'Major' in Vinyl Room →", go: "vinyl-shop" }]
        },
        { id: "tyte-desk", x: 0.48, y: 0.72, label: "Miami Beach Console", short: "Console", kind: "station",
          eyebrow: "THE 305 SESSION LEAD",
          title: "Leading the Next Era",
          note: "TYTE anchors the all-artists group room as the primary protagonist of Slip-N-Slide's modern roster.",
          links: [{ label: "Return to The 305 Session", go: "all-artists" }]
        }
      ]
    },

    "artist-mike": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.48,
      plate: "assets/plates/artist-mike.jpg",
      video: "assets/video/artist-mike.mp4",
      eyebrow: "CURRENT ARTIST WING · WYNWOOD COURTYARD",
      title: "Mike Smiff",
      note: "Raw Miami lyricism rooted in truth and street wisdom. Known for 'God Is Real' featuring Toosii and collaborations with label-mate Trick Daddy.",
      hint: "Tap Mike Smiff's notebook or boombox",
      links: [
        { label: "Next: Teenear →", go: "artist-teenear" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/mike-smiff" }
      ],
      hotspots: [
        { id: "mike-book", x: 0.48, y: 0.62, label: "Lyric Notebook", kind: "station",
          eyebrow: "MIKE SMIFF · STORYTELLING",
          title: "“God Is Real” & Dade x Broward",
          note: "Unfiltered South Florida songwriting carrying the classic Slip-N-Slide authenticity into a new decade.",
          links: [{ label: "Next Artist: Teenear →", go: "artist-teenear" }]
        }
      ]
    },

    "artist-teenear": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.45,
      plate: "assets/plates/artist-teenear.jpg",
      video: "assets/video/artist-teenear.mp4",
      eyebrow: "CURRENT ARTIST WING · MIAMI R&B",
      title: "Teenear",
      note: "Silky, modern Miami R&B voice backed by collaborations with Rick Ross ('Moment'), Lil Baby, Fetty Wap, and Wale.",
      hint: "Tap Teenear's vocal mic or grand piano",
      links: [
        { label: "Next: Sebastian Mikael →", go: "artist-sebastian" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/teenear" }
      ],
      hotspots: [
        { id: "teenear-mic", x: 0.43, y: 0.42, label: "“Moment” Studio Mic", kind: "station",
          eyebrow: "TEENEAR · 2024–2026",
          title: "“Moment” (feat. Rick Ross)",
          note: "Released on Slip-N-Slide Records and spotlighted by CBS Miami during Ted Lucas's studio visit.",
          links: [{ label: "Next Artist: Sebastian Mikael →", go: "artist-sebastian" }]
        }
      ]
    },

    "artist-sebastian": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.60,
      plate: "assets/plates/artist-sebastian.jpg",
      video: "assets/video/artist-sebastian.mp4",
      eyebrow: "CURRENT ARTIST WING · ANALOG R&B",
      title: "Sebastian Mikael",
      note: "Discovered by Ted Lucas on YouTube from Sweden. Charted #8 on Billboard with 'Last Night' and crafted timeless soul with Salaam Remi, Rico Love, and Jim Jonsin.",
      hint: "Tap the guitar or reel-to-reel tape machine",
      links: [
        { label: "Next: Babii J →", go: "artist-babiij" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/sebastian-mikael" }
      ],
      hotspots: [
        { id: "seb-guitar", x: 0.50, y: 0.68, label: "Sunburst Guitar", kind: "station",
          eyebrow: "SEBASTIAN MIKAEL · CRAFT",
          title: "Stockholm to Miami",
          note: "Proof that Ted Lucas's ear for raw talent reaches far beyond South Florida.",
          links: [{ label: "Next Artist: Babii J →", go: "artist-babiij" }]
        }
      ]
    },

    "artist-babiij": {
      backTo: "all-artists",
      backLabel: "← The 305 Session",
      mobileFocus: 0.55,
      plate: "assets/plates/artist-babiij.jpg",
      video: "assets/video/artist-babiij.mp4",
      eyebrow: "CURRENT ARTIST WING · NEON VICE SUITE",
      title: "Babii J",
      note: "High-energy Miami next-generation rap and visual performer behind '4 And A Baby' and 'Respect' on Slip-N-Slide Records.",
      hint: "Explore Babii J's creator suite or visit Legacy Hall",
      links: [
        { label: "Visit Legacy Hall →", go: "legacy-hall" },
        { label: "Official Page", url: "https://slipnsliderecords.com/pages/babii-j" }
      ],
      hotspots: [
        { id: "babii-rig", x: 0.28, y: 0.58, label: "Cinema Gimbal Rig", kind: "station",
          eyebrow: "BABII J · VISUAL ERA",
          title: "Built for Short-Form & Stage",
          note: "Combining raw Miami energy with modern visual-first storytelling.",
          links: [{ label: "Return to The 305 Session", go: "all-artists" }]
        }
      ]
    },

    "legacy-hall": {
      backTo: "lobby",
      backLabel: "← HQ Lobby",
      mobileFocus: 0.5,
      plate: "assets/plates/legacy-hall.jpg",
      video: "assets/video/legacy-hall.mp4",
      eyebrow: "LEGACY HALL · 30 MILLION+ RECORDS SOLD",
      title: "Pillars of Slip-N-Slide",
      note: "Honoring the historic milestones and past-to-present legends who built Slip-N-Slide and maintain verified ties with the label today.",
      hint: "Tap each backlit alcove or the center Key to the City pedestal",
      links: [
        { label: "Greatest Hits Vinyl Room →", go: "vinyl-shop" },
        { label: "1994 Origin Story", short: "Origin", go: "origin-story" }
      ],
      hotspots: [
        {
          id: "leg-tnt", x: 0.16, y: 0.52, label: "Trick & Trina", kind: "station",
          eyebrow: "FOUNDING PILLARS · 1994–PRESENT",
          title: "Trick Daddy & Trina",
          note: "The first two stars who proved an independent Miami label could dominate nationwide. Active today on the Current Roster.",
          links: [{ label: "Visit TNT Stage →", go: "artist-tnt" }]
        },
        {
          id: "leg-ross", x: 0.34, y: 0.52, label: "Rick Ross", kind: "station",
          eyebrow: "VERIFIED CURRENT TIE · 2006 & 2024",
          title: "Rick Ross — Port of Miami",
          note: "Ted Lucas developed Ross for years before 'Hustlin'' shook the world. Ross returned in 2024 to feature on Teenear's Slip-N-Slide single 'Moment' alongside Ted on CBS Miami.",
          links: [{ label: "Inspect 'Port of Miami' Vinyl →", go: "vinyl-shop" }]
        },
        {
          id: "leg-ted", x: 0.50, y: 0.52, label: "30M+ & Key to Miami", short: "30M+ · Key", kind: "lead",
          eyebrow: "TED LUCAS · CULTURAL ARCHITECT",
          title: "30 Million Records & Key to the City",
          note: "Billboard's #1 Independent Record Label. Honored with the City of Miami Key to the City (Dec 2023), founder of TechNolij, and launched Slip-N-Slide Media in May 2025.",
          links: [{ label: "Read 1994 Origin Story", go: "origin-story" }]
        },
        {
          id: "leg-plies", x: 0.67, y: 0.52, label: "Plies", kind: "station",
          eyebrow: "VERIFIED CURRENT TIE · OFFICIAL ROSTER BIO",
          title: "Plies — The Real Testament",
          note: "Gold and platinum Florida powerhouse featured today on Slip-N-Slide's official About page and Instagram bio.",
          links: [{ label: "Inspect 'The Real Testament' Vinyl →", go: "vinyl-shop" }]
        },
        {
          id: "leg-media", x: 0.85, y: 0.52, label: "Slip-N-Slide Media", short: "SNS Media", kind: "station",
          eyebrow: "2025–2026 EXPANSION",
          title: "Film, Tech & Community",
          note: "Extending the legacy through Slip-N-Slide Media ('Miami Kingpins'), the Ted Lucas Foundation, and TechNolij at Florida Memorial University.",
          links: [{ label: "Explore Label-in-a-Box →", go: "label-services" }]
        }
      ]
    },

    "merch-boutique": {
      backTo: "lobby",
      backLabel: "← HQ Lobby",
      mobileFocus: 0.52,
      plate: "assets/plates/merch-boutique.jpg",
      video: null,
      mode: "boutique",
      eyebrow: "MIAMI DESIGN DISTRICT · SEPARATE MERCH BOUTIQUE",
      title: "Slip-N-Slide Boutique",
      note: "Drag sideways to glide garments across the brass rail. Pull down or tap any piece to inspect the fabric and twist it in 3D.",
      hint: "Drag sideways to slide rack · Pull down or tap any garment to inspect",
      links: [
        { label: "Visit Greatest Hits Vinyl Room →", go: "vinyl-shop" },
        { label: "Official Store", url: "https://slipnsliderecords.com/collections/merch" }
      ],
      hotspots: []
    },

    "vinyl-shop": {
      backTo: "lobby",
      backLabel: "← HQ Lobby",
      plate: "assets/plates/vinyl-shop.jpg",
      video: null,
      mode: "crate",
      eyebrow: "HI-FI LISTENING BAR · SEPARATE RECORD SHOP",
      title: "Greatest Hits Vinyl Crate",
      note: "Seven landmark releases from Slip-N-Slide's current roster and verified-tie legends. Tap or pull up a sleeve to inspect, or swipe sideways to browse.",
      hint: "Tap or pull up a sleeve · Swipe sideways to flip through Greatest Hits",
      links: [
        { label: "Visit Merch Boutique →", go: "merch-boutique" },
        { label: "Visit Legacy Hall", go: "legacy-hall" }
      ],
      hotspots: []
    },

    "label-services": {
      backTo: "lobby",
      backLabel: "← HQ Lobby",
      mobileFocus: 0.7,
      plate: "assets/plates/label-services.jpg",
      video: "assets/video/label-services.mp4",
      eyebrow: "EXECUTIVE WAR ROOM · GIL MARKETING DEMO",
      title: "Label Services & Label-in-a-Box",
      note: "A turnkey digital operating system built for Slip-N-Slide Records. Tap any station on the strategy table to preview what powers every release.",
      hint: "Tap each war-room station to inspect the Label-in-a-Box system",
      links: [
        { label: "Return to HQ Lobby", go: "lobby" },
        { label: "The 305 Session", short: "305 Session", go: "all-artists" }
      ],
      hotspots: [
        {
          id: "svc-worlds", x: 0.20, y: 0.36, label: "1. 3D Artist Worlds", short: "1 · 3D Worlds", kind: "station",
          eyebrow: "LABEL-IN-A-BOX · FLAGSHIP ENGINE",
          title: "Turnkey 3D World Per Release",
          note: "Launch every album drop with a bespoke browser link uniting living video, interactive merch, and vinyl crates—no app download required.",
          links: [{ label: "See Live Merch Rack →", go: "merch-boutique" }]
        },
        {
          id: "svc-ops", x: 0.30, y: 0.60, label: "2. 24/7 AI Label Ops", short: "2 · AI Ops", kind: "station",
          eyebrow: "LABEL-IN-A-BOX · AUTOMATION",
          title: "Demo Intake, Press & Release Ops",
          note: "Automated artist intake, press-kit generation, social clip distribution, and real-time streaming dashboards running around the clock.",
          links: [{ label: "View Current Roster →", go: "all-artists" }]
        },
        {
          id: "svc-catalog", x: 0.62, y: 0.46, label: "3. 30M+ Catalog & Sync", short: "3 · Catalog", kind: "station",
          eyebrow: "LABEL-IN-A-BOX · MONETIZATION",
          title: "Catalog Revitalization & Drops",
          note: "Turn classic Slip-N-Slide anthems into limited vinyl pressings, Design District capsule drops, and high-margin sync placements.",
          links: [{ label: "Open Greatest Hits Crate →", go: "vinyl-shop" }]
        },
        {
          id: "svc-media", x: 0.88, y: 0.38, label: "4. Brand & Media Deals", short: "4 · Media Deals", kind: "station",
          eyebrow: "LABEL-IN-A-BOX · SPONSORSHIPS",
          title: "Slip-N-Slide Media & Partnerships",
          note: "Package the label's Miami cultural authority—from 'Miami Kingpins' to Art Week activations—into recurring sponsor revenue.",
          links: [{ label: "Return to Ocean Drive", go: "ocean-drive" }]
        }
      ]
    }
  }
};
