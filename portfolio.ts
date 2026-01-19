import emoji from "react-easy-emoji";
import {
  EducationType,
  ExperienceType,
  FeedbackType,
  ProjectType,
  SkillsSectionType,
  SkillBarsType,
  SEODataType,
  SocialLinksType,
  GreetingsType,
} from "./types/sections";
import Experience from "./containers/Experience";

/**
 * TODO: Certificate
 * TODO: Winner of DTU Innovation Challenge in course "42501 Innovation in Engineering" (representing Hempel)
 * TODO: Better skills showcase
 * TODO: Midnight snack
 */

export const greetings: GreetingsType = {
  name: "Victor Gustav Harbo Rasmussen",
  title: "Hello there, I'm Victor",
  description:
    "I'm a developer with a passion and flair for project management and creative processes. Keep scrolling to explore my work and skills.",
  resumeLink: "/Victor G. H. Rasmussen CV (Danish).pdf",
};

export const openSource = {
  githubUserName: "s204475",
};

export const contact = {};

export const socialLinks: SocialLinksType = {
  email: "mailto:vicra@dtu.dk",
  linkedin: "https://www.linkedin.com/in/victor-harbo-rasmussen-473889185/",
  github: "https://github.com/s204475",
  //instagram: "",
  // facebook: '',
  // twitter: '',
};

export const skillsSection: SkillsSectionType = {
  title: "What I do",
  subTitle: "Passionate software engineer (in-the-making) with a drive to make professional video games",
  data: [
    {
      title: "Full Stack Development",
      lottieAnimationFile: "/lottie/skills/Programming.json", // Path of Lottie Animation JSON File
      skills: [
        emoji("⚡ Making creative and user-friendly applications both for entertainment and productivity"),
        emoji("🥇 Building performant and scalable applications on multiple platforms"),
      ],
      softwareSkills: [
        {
          skillName: "CSharp",
          iconifyTag: "vscode-icons:file-type-csharp",
        },
        {
          skillName: "Python",
          iconifyTag: "logos:python",
        },
        {
          skillName: "JavaScript",
          iconifyTag: "logos:javascript",
        },
        {
          skillName: "Git and Github",
          iconifyTag: "akar-icons:github-fill",
        },
        {
          skillName: "Latex",
          iconifyTag: "simple-icons:latex",
        },
        {
          skillName: "Unity",
          iconifyTag: "logos:unity",
        },
        {
          skillName: "Excel",
          iconifyTag: "vscode-icons:file-type-excel",
        },
        {
          skillName: "CSS",
          iconifyTag: "logos:css-3",
        },
        {
          skillName: "Wordpress",
          iconifyTag: "logos:wordpress",
        },
        {
          skillName: "C",
          iconifyTag: "logos:c",
        },
        {
          skillName: "Java",
          iconifyTag: "logos:java",
        },
        {
          skillName: "HTML5",
          iconifyTag: "logos:html-5",
        },
        {
          skillName: "Vue",
          iconifyTag: "logos:vue",
        },
        {
          skillName: "Reactjs",
          iconifyTag: "vscode-icons:file-type-reactjs",
        },
        {
          skillName: "Docker",
          iconifyTag: "logos:docker-icon",
        },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  { Stack: "Programming (C#, c, Python, Java and more)", progressPercentage: "90", description: "Expert" },
  { Stack: "Full Unity Pipeline", progressPercentage: "90", description: "Expert" },
  { Stack: "Video Editing (HitFilm, Premiere Pro)", progressPercentage: "85", description: "Advanced" },
  { Stack: "Project Management (ClickUp, Notion, Miro)", progressPercentage: "80", description: "Advanced" },
  { Stack: "Design Prototyping (Figma)", progressPercentage: "80", description: "Advanced" },
  //{ Stack: "Maple", progressPercentage: "75", description: "Proficient" },
  { Stack: "Photoshop", progressPercentage: "70", description: "Proficient" },
  { Stack: "Frontend", progressPercentage: "65", description: "Proficient" },
  { Stack: "Godot", progressPercentage: "60", description: "Intermediate" },
  { Stack: "Blender", progressPercentage: "50", description: "Intermediate" },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Danish Technical University (DTU)",
    subHeader: "Master of Science in Computer Science (Human-Centered AI)",
    duration: "January 2024 - August 2026 (Ongoing)",
    desc: "",
    grade: "Grade average 11.30",
    descBullets: [
      //"Computer Game Programming Fundamentals (DADIU)",
      "Computer Game Programming in a Production (DADIU)",
      "Computer vision",
      "Creating digital visual experiences",
      "Innovation in engineering",
      "Generative Methods for Computer Graphics",
      "Social Data Analysis and Visualization",
      "Software development of web services",
      "Social data analysis and visualization",
      "Simulation in operations management",
      "Generative methods for computer graphics",
      "State-of-the-Art in Dialogue and Quest Systems",
      "Management and Organisation",
    ],
  },
  {
    schoolName: "Danish Technical University (DTU) ",
    subHeader: "Bachelor of Science in Computer Science",
    duration: "August 2021 - December 2024",
    desc: "",
    grade: "Grade average 7.38",
    descBullets: [
      "Project Management",
      "User experience engineering",
      "UX design prototyping",
      "Algorithms and Data Structures",
      "Concurrent programming",
      "Rendering",
      "Introduction to machine learning and data mining",
      "Introduction to Artificial Intelligence",
      "Advanced engineering mathematics",
      "Software Engineering",
      //"Operating Systems",
      //"Introduction to mathematical statistics",
      //"Computer science modelling",
      //"Image analysis",
      //"Discrete Mathematics",
      "Database systems",
      //"Functional Programming",
      //"Computer systems",
      //"Translating spreadsheets into maintainable software",
    ],
  },
  {
    // Humanistic, English Bachelor KU copenhagen
    schoolName: "University of Copenhagen (KU)",
    subHeader: "Bachelor of Arts in English",
    duration: "August 2015 - June 2021",
    desc: "",
    grade: "Grade average 8.65",
    descBullets: [
      "Written Communication",
      //"Text Analysis",
      //"Introduction to Literature in English before 1800",
      //"History of the English-Speaking World 1",
      "Grammar and perspectives on languages 1",
      "Phonetics",
      "History of the English-Speaking World 2 and Literature in English after 1800",
      "Grammar and Perspectives on Languages 2",
      //"Translation Introduction",
      "Translation Danish-English",
      "Translation English-Danish",
      "Theory of Knowledge",
      //"Sport and Exercise Culture",
      //"From Basic Ballgames to Specific Ballgames",
      "From Basic Movements to Dance",
      "Learning in Physical Education",
      "Functional Anatomy, Muscle- and Neurophysiology"
    ]
  }
];

export const experience: ExperienceType[] = [
  {
    role: "Teaching assistant",
    company: "DTU (Department of Engineering Technology and Didactics)",
    companyLogo: "/img/icons/common/DTU red.png",
    date: "Jan 2023 - Present",
    desc: "Assist in teaching the course by preparing and conducting exercises, grading assignments, and providing feedback to students. Is also responsible for the Project Game.",
    descBullets: [
      '"10/10 teaching assistant. Great guidance and thorough help with understanding. And on top of that, pleasant to work with." [Translated from Danish]',
      '"Helpful and answered all the questions we had. Professional and skilled." [Translated from Danish]',
      '"Victor did everything in his power for all groups. Great feedback, great answers to questions along the way, great energy. [...] Absolutely no constructive criticism, only praise from me!" [Translated from Danish]',
      '"Victor was a great teaching assistant and available to provide guidance and support. (Even though he was not my designated teaching assistant). I thank you for your guidance and support."',
      '"Very friendly and approachable, and was very helpful especially with feedback about the final report."',
    ],
  },
  {
    role: "Lead Programmer",
    company: "DADIU (Danish Academy of Digital, Interactive Entertainment)",
    companyLogo: "/img/icons/common/DADIU Black Grayscale.png",
    date: "Aug 2024 - January 2024",
    desc: "A cross-disciplanary production with numerous Danish universities where we, as a team of 14, produced 2 full games.",
    descBullets: [
      'Was Invited on P1 K-live radio to talk about "End Transmission?"',
      "Was brought back the following year to do a alumni talk on team programming and making creative games",
    ],
  },
  {
    role: "Student assistant",
    company: "INNO-CCUS",
    companyLogo: "/img/icons/common/INNO-CCUS.png",
    date: "Jan 2024 - Aug 2025",
    desc: "I worked on a variety of projects related to web, Excel and event planning (Excel, Python, Wordpress)",
  },
  {
    role: "Academic Employee",
    company: "INNO-CCUS",
    companyLogo: "/img/icons/common/INNO-CCUS.png",
    date: "Aug 2025 - Present",
    desc: "Excel automation (overviews and data collection), Python app development (data visualisation and data processing), and Wordpress website development (post-launch support and new features)",
    descBullets: ['Internally refered to as the "Excel Master"'],
  },
];

export const projects: ProjectType[] = [
  {
    name: "National project overview: State of CCUS",
    desc: "A digital platform that allows you to explore CCUS (carbon capture, storage and utilisation) projects interactively by browsing, searching, and sorting research projects.",
    link: "https://inno-ccus.dk/project-overview/",
    buttonText: "Explore projects",
    newWindow: true,
    experienceGained: [
      "Wordpress plugin development",
      "web development",
      "project management",
      "data visualization",
      "UI/UX design",
    ],
  },
  {
    name: "Project Game",
    desc: '"Project Game" is an online simulation of various project management scenarios, where you can test your project management skills. Used yearly by hundreds of students at DTU in various courses.',
    link: "https://v2202303182271221643.ultrasrv.de/",
    buttonText: "Try the demo",
    newWindow: true,
    experienceGained: ["Vue", "JavaScript", "HTML", "CSS", "project management", "gamification", "web development"],
  },
  {
    name: "Creative Developer Portfolio",
    desc: "This very site. A software developer portfolio built with react.js and next.js bootstrap meant to showcase my work.",
    link: "http://kcw8400ksgwocw8cs0owsg4s.188.245.93.175.sslip.io/",
    buttonText: "Reload this page",
    newWindow: false,
    experienceGained: ["React", "Next.js", "JavaScript", "HTML", "CSS", "web development"],
  },
];

export const games: ProjectType[] = [
  {
    name: "End Transmission?",
    desc: "Music management puzzle game with a gripping story and unique gameplay mechanics where players get to mix their own music in a world that is slowly fading away.",
    link: "https://store.steampowered.com/app/3426490/End_Transmission/",
    buttonText: "Play for Free on Steam",
    link2: "https://www.youtube.com/watch?v=mu_uweJRkYo&ab_channel=TeamTallTrees",
    buttonText2: "Watch the Trailer",
    gif: "./gifs/mixing.gif",
    newWindow: true,
    role: "Lead Programmer",
    longDesc:
      '"End Transmission?" is a deeply atmospheric narrative management game set in the final days before the world ends.' +
      "\n\nYou play as Lenna, a teenage music enthusiast who, tired of the silence enveloping a dying world, breaks into an old radio tower to revive its transmitter. " +
      "Your mission is to transform the silence into celebration by broadcasting music, taking calls, and uplifting the spirits of a small town facing its last moments. " +
      "The game features a unique music system allowing you to mix up to nine different instruments, crafting a personalized soundtrack that influences the mood of the " +
      "town’s inhabitants. As the radio host, you hear the stories of the townspeople and assist them in their farewells, aided by your avian companion, Tuvi." +
      '\n \n \nDeveloped by Team Tall Trees in a six-week collaboration project hosted by DADIU, \"End Transmission?\" combines rich storytelling with engaging audio ' +
      "production and 3D environments. Reviews praise it for its cozy atmosphere, emotional depth, and thoughtful gameplay that encourages players to savor the time left " +
      "and connect deeply with characters.",
    roleDescription:
      'As the Lead Programmer for the DADIU graduation game "End Transmission?", I played a central role in both the technical and organizational aspects of development. From the outset, I was responsible for creating a structured production plan, aligning sprint goals, and managing the programming team through tools like ClickUp and a comprehensive Technical Design Document. My leadership emphasized both strategic planning and adaptability, ensuring that tasks were well-scoped and aligned with each programmer’s strengths and interests.' +
      "\n\nBeyond management, I contributed significantly to the game’s codebase. I integrated complex systems such as Unity’s Animator Controller for character animations, a dynamic day/night cycle, and a settings menu with performance-based resolution scaling. I also implemented key gameplay features like the public service announcements (PSAs), a holographic bird tracker, and the intro and ending sequences. My technical contributions often involved “gluing” together disparate systems to ensure a cohesive player experience." +
      "\n\nTo foster team engagement and in-house playtesting, I introduced weekly Easter Eggs—some of which became permanent features—and automated daily builds using a custom batch script. I also led workshops and one-on-one sessions to support programmer growth, covering topics from optimization to creative ideation." +
      "\n\nThroughout the project, I balanced clean, maintainable code with pragmatic decision-making, prioritizing functionality and time efficiency where appropriate. My approach was grounded in trust, collaboration, and a deep understanding of both the technical and human elements of game development. The result was a polished, emotionally resonant game that reflected the collective creativity and dedication of the entire team." +
      "\n\nI am very proud of the team and what we accomplished.",
    images: ["./projects/ET/ET_Progress.png"],
    imagesText: ["Weekly progress screenshot"],
    experienceGained: [
      "3D",
      "narrative",
      "game development",
      "project management",
      "teamwork",
      "pitching",
      "scoping",
      "localization",
      "WISE (audio software)",
    ],
  },
  {
    name: "The Unwelcome",
    desc: "An exploration thriller telling the story of a photographer trying to figure out what happened in a old garden many years ago where children were going missing. \r",
    gif: "./gifs/UnwelcomeCamera.gif",
    link: "https://patricia-blaymo.itch.io/the-unwelcome",
    buttonText: "Play for Free on Itch",
    newWindow: true,
    role: "Lead Programmer",
    whitespace: 1,
    roleDescription:
      "The biggest constraint on this project was the small time scope of ten days. With so little time, preperation was key." +
      " I knew we needed to quickly define the systems and divide work to appropriate programmers, so they could get started as soon as possible." +
      " I therefore spent the full first day defining every tasks and the different dependencies. After that, it was simply a matter of assigning the tasks to the correct person." +
      "\nThe result is quite impressive for the small time we had, and especially the artists performed tremendously well under the time pressure." +
      "\nI am personally proud of being able to quickly jump between the different integral system (entity pathfinding, UI, performance optimisations) and helping the programmers perform their best.",
    experienceGained: [
      "3D",
      "narrative",
      "game development",
      "project management",
      "scoping",
      "teamwork",
      "pathfinding",
    ],
  },
  {
    name: "Midnight Snack",
    desc: "A VR horror game where you have to fight back against a monster chef trying to eat you.",
    link: "https://dreunin.itch.io/midnight-snack",
    buttonText: "Play for Free on Itch",
    gif: "./gifs/MidnightSnack.gif",
    newWindow: true,
    role: "Developer",
    whitespace: 2,
    images: [
      "./MidnightSnack/Splash.jpg",
      //"./MidnightSnack/Icon.png",
      "./MidnightSnack/Chef.png",
      "./MidnightSnack/Concept.jpg",
    ],
    imagesText: ["Splash screen", "Chef", "Concept"],
    roleDescription:
      'The game was developed by a team of three at DTU for the excellent "Creating Digital Visual Experiences" course. ' +
      "We all worked on game design, and after defining the core gameplay loop, we seperated into the roles of developer (me), artist and environment designer. " +
      "This was my first time working in a team with so clearly defined roles, and I not only learned a lot from the others, but also honed my skills in game development communication as I had to realise the collective vision of the group.",
    experienceGained: ["VR", "horror", "game development", "teamwork"],
  },
  {
    name: "Tooth Pick",
    desc: "Play as a the mouse Dave who is a down-on-his-luck toothfairy. Resort to desperate measures to meet your quota and not get fired.",
    link: "https://dreunin.itch.io/tooth-pick",
    buttonText: "Play for Free on Itch",
    gif: "./gifs/ToothPick.gif",
    newWindow: true,
    role: "Developer",
    roleDescription:
      "I was one of two developers in a group with two artists and a game designer. The strict time limit of 48 hours for the Nordic Game Jam 2024, meant that we had to quickly define the game and get started on working. It was the first time where I felt behind as a programmer, since the game designer and artists filled so many of the roles that I have previously had to do myself. However, our excellent teamwork meant that we succeeded in staying ahead of the time limit and finished with a decent game. I spearheaded the 2D, physics-based platformer part of the game and only handled UI elements of the surprising point-and-click twist at the end.",
    experienceGained: ["2D", "platformer", "game development"],
    images: [
      "./ToothPick/Room.png",
      "./ToothPick/Sneak.png",
      "./ToothPick/Wake.png",
      "./ToothPick/Fall.png",
      "./ToothPick/Credits.png",
    ],
    imagesText: ["Credits", "Falling", "Sneaking", "Waking", "Room"],
  },
  {
    name: "Daily Grind: The Speedrun",
    desc: "A game of minigames. Join John as he speedruns his workweek. Inspired by Warioware and McPixel. \nPlaced #366	in Narrative and #472 in Audio in the GMTK Game Jam 2025.",
    link: "https://blumbye.itch.io/daily-grind-the-speedrun",
    buttonText: "Play for Free on Itch",
    link2: "https://youtu.be/7wzYWKhF90Q",
    buttonText2: "Watch the Trailer",
    gif: "./gifs/dailygrind.gif",
    newWindow: true,
    role: "Every",
    experienceGained: ["game jam", "game development", "sound design", "juice"],
  },
  {
    name: "Post the Most",
    desc: "A frantic mail sorting game that will test your skills and your nerves. Developed for Ludum Dare 53 Game jam and placed in top 33%.",
    link: "https://ldjam.com/events/ludum-dare/53/post-the-most",
    buttonText: "Play on Ludum Dare",
    gif: "./gifs/PostTheMost.gif",
    newWindow: true,
    role: "Developer",
    experienceGained: ["game jam", "game development", "innovation"],
  },
  /*{
    name: "Lyngbyvej",
    desc: "An in-person escape room game. The game area is my own fully modeled apartment and the player needs clues placed in the real world to solve in-game puzzles which means it cannot be played remotely. Made as a gift for my better half.",
    //gif: "./gifs/Lyngbyvej.gif" //TODO: Add gif
    newWindow: true,
    role: "Sole developer",
  },
  {
    name: "Tons of prototypes",
    desc: "I have made more prototypes and proof of concepts than I can count. Some examples are shown below.",
    //gif: "./gifs/Prototypes.gif", //TODO: add gif
    newWindow: true,
    role: "Sole developer",
  },*/
];

export const feedbacks: FeedbackType[] = [];

// See object prototype on /types/section.ts page
export const seoData: SEODataType = {
  title: "Victor G. H. Rasmussen - Portfolio",
  description: greetings.description,
  author: "Victor G. H. Rasmussen",
  image: "./img/Profile.png",
  //url: "", //TODO: update url
  keywords: [
    "Victor Gustav Harbo Rasmussen",
    "Victor Harbo Rasmussen",
    "@dreunin",
    "@s204475",
    "Portfolio",
    "Victor Rasmussen Portfolio ",
  ],
};
