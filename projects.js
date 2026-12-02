// Edit this file to fill in your portfolio. No other file needs changing.
//
// For each project:
//   title  - name of the game, or leave the descriptive one
//   video  - YouTube embed link (https://www.youtube.com/embed/VIDEO_ID)
//            or a local file such as "media/vr-shooter.mp4"
//   image  - used when there is no video, e.g. "media/match3.jpg"
//   moreImages - optional extra screenshots shown below, e.g. ["media/a.png"]
//   links  - [{ label: "Google Play", url: "https://..." }]
//
// Put your files in the "media" folder next to this one.

const PROJECTS = [
  {
    title: "iGaming client project",
    meta: "Games and Leaves · 2026 – present · Unity WebGL",
    summary: "Client work at Games and Leaves, where I build player-facing reward features on both the client and the server.",
    did: [
      "Client UI and gameplay for features such as daily bags and reward bags",
      "Matching server-side logic, popups and player messaging"
    ],
    tags: ["Unity WebGL", "C#", "iGaming", "Client-server"],
    video: "", image: "", links: []
  },
  {
    title: "Scratch Card Go!",
    meta: "Mega World Wide (remote) · Android",
    summary: "A rewarded scratch card game for Android, where I worked on both the client and the server.",
    did: ["Client: UI, game mechanics, animation and art implementation", "Server: Azure Function Apps with MongoDB"],
    tags: ["Unity", "Android", "Azure Functions", "MongoDB"],
    video: "", image: "media/scratch-card-go/screenshot-1.jpg", links: [{ label: "View on Uptodown", url: "https://scratch-card-go.en.uptodown.com/android" }]
  },
  {
    title: "Scratch Magic",
    meta: "Mega World Wide (remote)",
    summary: "A scratch card game similar to Scratch4Cash.",
    did: ["UI implementation", "Game mechanics", "Animation and art implementation"],
    tags: ["Unity", "UI", "Animation"],
    video: "", image: "", links: [{ label: "View on Gamehag", url: "https://gamehag.com/games/scratch-magic" }]
  },
  {
    title: "Scratch4Cash",
    meta: "Mega World Wide (remote) · Android",
    summary: "A mobile scratch card game for Android.",
    did: ["UI implementation", "Game mechanics", "Animation and art implementation"],
    tags: ["Unity", "Android", "UI", "Animation"],
    video: "", image: "media/scratch4cash/screenshot-1.png", links: []
  },
  {
    title: "iGaming on Android",
    meta: "Mega World Wide (remote) · 2021 – 2026 · Android",
    summary: "Unity Android products developed with a distributed team, from the client to the cloud back end.",
    did: [
      "UI, game logic and animation implementation in Unity",
      "Server-side logic in Azure Function Apps (C#): secure verification, authentication and leaderboards",
      "Azure DevOps integration for builds and delivery"
    ],
    tags: ["Unity", "Android", "Azure Functions", "Azure DevOps"],
    video: "", image: "", links: []
  },
  {
    title: "WingRun",
    meta: "Evolve Media · 2021 · VR",
    summary: "A VR game built in Unity.",
    did: ["Programmer on the game, mentoring a junior developer"],
    tags: ["VR", "Unity", "Mentoring"],
    video: "https://www.youtube.com/embed/cHnALihDzrw", image: "", links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=cHnALihDzrw" }]
  },
  {
    title: "Raverz",
    meta: "Evolve Media · 2019 · VR",
    summary: "A PvP game in VR, written in C#.",
    did: ["Programmer on the game, mentoring a junior developer"],
    tags: ["VR", "PvP", "C#", "Mentoring"],
    video: "https://www.youtube.com/embed/Bwcu8z4kmHs", image: "", links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=Bwcu8z4kmHs" }]
  },
  {
    title: "Sea Bandits",
    meta: "Evolve Media · 2019 · VR",
    summary: "A local multiplayer PvP game in VR.",
    did: ["Sole programmer on the game"],
    tags: ["VR", "Local multiplayer", "PvP", "C#"],
    video: "https://www.youtube.com/embed/Xxesd684R8g", image: "", links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=Xxesd684R8g" }]
  },
  {
    title: "Grim Helm",
    meta: "Evolve Media · 2018 · VR",
    summary: "A VR exploration game.",
    did: ["Sole programmer on the game"],
    tags: ["VR", "Unity", "Exploration"],
    video: "https://www.youtube.com/embed/oHJY9LhIbXM", image: "", links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=oHJY9LhIbXM" }]
  },
  {
    title: "More VR work",
    meta: "2017 – 2021 · HTC Vive",
    summary: "Local multiplayer titles for 4 to 6 simultaneous players, and VR racing simulator content.",
    did: ["Optimised code and cut overall development time"],
    tags: ["Unity", "VR", "HTC Vive", "Optimisation"],
    video: "", image: "", links: []
  },
  {
    title: "Evil in Training",
    meta: "Mobility Games · 2015",
    summary: "A management game where you run a school for villains, with turn-based combat. Greenlit on Steam.",
    did: ["Programmer, designer, writer and team lead"],
    tags: ["Team lead", "Management game", "Steam", "Programming", "Design", "Writing"],
    video: "", image: "media/evil-in-training/main-menu.jpg", moreImages: ["media/evil-in-training/silent-dungeon.png"], links: []
  },
  {
    title: "Beastopia",
    meta: "Mobility Games · 2015 · Android",
    summary: "A turn-based RPG with board game elements and a hand-drawn fantasy world.",
    did: ["Sole programmer, in a team of three with an artist and a designer", "Built in about a month"],
    tags: ["Android", "Turn-based RPG", "Prototyping", "Small teams"],
    video: "https://www.youtube.com/embed/2DXr3UfrHvk", image: "",
    links: [
      { label: "Pocket Gamer article", url: "https://www.pocketgamer.com/beastopia/beastopia-is-a-beast-powered-turn-based-rpg-out-on-android-now-update/" },
      { label: "Uptodown review", url: "https://beastopia.en.uptodown.com/android" }
    ]
  },
  {
    title: "Chronicles X (Project X)",
    meta: "Mobility Games · 2015 · In-house",
    summary: "A turn-based battle game built in Unity.",
    did: ["Made with one artist in about 24 hours"],
    tags: ["Unity", "Turn-based", "Prototyping", "Small teams"],
    video: "", image: "", links: []
  },
  {
    title: "Frozen Free Fall",
    meta: "Mobility Games · 2013 – 2015 · Match-3",
    summary: "Worked on the game first as a level designer, then as a programmer.",
    did: ["Created new levels and game mechanics", "Implemented new mechanics logic, animations and sound effects"],
    tags: ["Unity", "Match-3", "Level design", "Gameplay"],
    video: "", image: "media/frozen-free-fall/screenshot-1.png", links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.disney.frozensaga_goo" }]
  }
];
