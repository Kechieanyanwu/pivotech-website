import type { AboutPage, HomeAssistantPage, NewHomepage, WorkWithUs } from "../lib/sanity/new-site";

// The approved words, used until the same page is published in Sanity.
// Photos and talks are never kept here: this repository is public, and people
// choose whether they are shown. They live in Sanity.
export const defaultNewHomepage: NewHomepage = {
  doorways: [
    {
      title: "We connect",
      body: "Salons in London and Lagos for people who are curious and making things.",
      link: {
        label: "Come to the next one",
        href: "#on",
      },
    },
    {
      title: "We explore",
      body: "This year, we’re curious about technology you can feel.",
      link: {
        label: "See our themes",
        href: "#themes",
      },
    },
    {
      title: "We build",
      body: "We team up and turn ideas into impactful products.",
      link: {
        label: "See what we’re building",
        href: "#inspired",
      },
    },
    {
      title: "We have fun",
      link: {
        label: "See what we got up to",
        href: "#year",
      },
    },
  ],
  intro: "Pivotech is the place to come to be inspired and turn an idea into something real, with other curious and ambitious technologists and builders.",
  nowHeading: "What’s going on right now",
  salonBody: "Our flagship salon series. Come connect with other technologists, learn what people are building, and get inspired.",
  nowCards: [
    {
      label: "Starting early 2027",
      title: "Build your own home assistant",
      body: "We’re learning what it takes to build our own home assistants from the hardware up.",
      link: {
        label: "Join the build",
        href: "/home-assistant",
      },
    },
    {
      label: "Field Notes, in the works",
      title: "Can technology bring us together in real life?",
      body: "We’re researching the apps people are building to meet up, play and stay close. Exploring this too? We’d love to hear from you.",
      link: {
        label: "Share your notes",
        href: "#field-note-relationships",
      },
    },
  ],
  themesHeading: "We’re exploring technology you can feel",
  themesIntro: "We believe technology should improve the way we live and interact with each other. So that’s what we’re currently building, writing and talking about.",
  themes: [
    {
      title: "In your home",
      question: "What if we could build and understand the technology physically around us?",
      body: "We’re building our own home assistants this year, from the hardware up.",
      link: {
        label: "Join the build",
        href: "/home-assistant",
      },
    },
    {
      title: "In your relationships",
      question: "How can technology bring us together in real life?",
      body: "We’re noticing a rise in builders using technology to improve the way we relate and connect. Building something like this? Come talk to us about it.",
      link: {
        label: "Share your notes",
        href: "#field-note-relationships",
      },
    },
    {
      title: "In your money",
      question: "How could technology change the way we experience money?",
      body: "We’re curious about the infrastructure making finance faster, and newer ways of creating wealth. If you’re curious or building something, we’d love to hear from you.",
      link: {
        label: "Tell us about it",
        href: "#field-note-money",
      },
    },
  ],
  talksHeading: "Hear from builders in our network",
  talksIntro: "The talks people have given at Conversations with Technologists, and what they’re building.",
  inviteHeading: "Working on something cool?",
  inviteBody: "Or see the world a little differently? We’d love to meet you. You could show a demo, give a talk or find the person you build it with.",
  inviteLink: {
    label: "Tell us about it",
    href: "#join",
  },
  inspiredHeading: "Get inspired",
  inspired: [
    {
      label: "See what we’re exploring",
      title: "Field Notes",
      body: "Exploring the world through the eyes of people building its future, in films, essays and conversations.",
      link: {
        label: "Start exploring",
        href: "https://pivotech.substack.com/",
      },
    },
    {
      label: "See what we’re building",
      title: "Working Files",
      body: "An open window into how things get made, starting with our home assistants. Coming soon.",
    },
    {
      label: "Meet the people doing it",
      title: "What’s your Curriculum?",
      body: "A video series on what technologists are learning, building and fascinated by.",
      link: {
        label: "Watch episode one",
        href: "https://youtu.be/hp4u9MKtGFs",
      },
    },
  ],
  yearHeading: "What we got up to in 2026",
  yearHighlights: [
    {
      label: "London, all year",
      title: "Conversations with Technologists",
      body: "Talks, pizza and new friends.",
    },
    {
      label: "London, April",
      title: "Our first Build Session",
      body: "Six people, one Saturday, working products.",
    },
    {
      label: "London, July",
      title: "Our first Demo Day",
      body: "Three teams showed the room what they’d built.",
    },
    {
      label: "Lagos, October",
      title: "Our first Lagos salon",
      body: "Outdoors, under the lights.",
    },
  ],
  joinHeading: "Come and be part of it",
  joinBody: "Whether you’re deep in a build or still exploring an idea, come build with us. Join our ecosystem, show us what you’re working on, or share what you’re exploring.",
};

export const defaultWorkWithUs: WorkWithUs = {
  heading: "Build with us.",
  intro: "Work with an ambitious group of technologists who bring innovation, curiosity and passion to your problems, products and ideas.",
  introLink: {
    label: "Tell us what you need",
    href: "#talk",
  },
  offersHeading: "What we can do with you",
  offers: [
    {
      title: "A build day",
      audience: "For your conference or company",
      lead: "People arrive with ideas and leave having made something.",
      body: "We set the theme, bring people who build, and help each team get to a first version they can show.",
    },
    {
      title: "An innovation day",
      audience: "For your team",
      lead: "Time to explore a new technology, and what it could mean for you.",
      body: "Talks, hands-on experiments and honest conversations about what’s worth trying next.",
    },
    {
      title: "A new product",
      audience: "For a problem or an opportunity",
      lead: "We explore it with you and turn it into something that works.",
      body: "We look at who needs it, make a first version and put it in front of real people.",
    },
  ],
  stepsHeading: "How it works",
  steps: [
    {
      title: "Tell us the question",
      body: "What you’re trying to do, who it’s for and when you need it.",
    },
    {
      title: "We shape it together",
      body: "You get a short plan with the people, the format and the cost.",
    },
    {
      title: "We make it happen",
      body: "You leave with something you can use, show or build on.",
    },
  ],
  closingHeading: "What would you like to build?",
  closingLink: {
    label: "Start a conversation",
    href: "#talk",
  },
};

// Without their own photos, these sections borrow published ones (see the About page).
export const defaultAboutPage: AboutPage = {
  heading: "Come with an idea. Leave with something real.",
  intro: "Pivotech is a community of curious and ambitious technologists in London and Lagos. We meet, swap ideas and turn them into products together.",
  storyHeading: "How we got here",
  story: [
    {
      title: "First, we talked",
      body: "It began with small salons, where builders geeked out over what they were learning, curious about and making.",
    },
    {
      title: "Then, we built",
      body: "In April 2026, six people gave up a Saturday for our first Build Session, and turned ideas into working products.",
    },
    {
      title: "Then, we showed people",
      body: "That July, three teams stood up at our first Demo Day and showed the room what they’d made.",
    },
  ],
  beliefsHeading: "What we believe",
  beliefs: [
    {
      title: "Meeting is only the start",
      body: "We talk, connect and learn. Then we go and make something.",
    },
    {
      title: "Technology should make life better",
      body: "It can improve the way we live, and the way we are with each other.",
    },
    {
      title: "Ambitious can still feel warm",
      body: "We take the work seriously, without taking ourselves too seriously.",
    },
  ],
  founderHeading: "Hi, I’m Nkechi",
  founderBody: "I’m a technologist, and the founder of Pivotech.\n\nI believe that when you bring ambitious, curious people together, something magical happens. And I believe in your ability to say: I have this idea, this is how I want the world to feel, and I’m going to take a step towards it.\n\nEverything we do is here to help you take that step.",
  founderName: "Nkechi Anyanwu, founder",
  founderLink: {
    label: "Say hello on LinkedIn",
    href: "https://www.linkedin.com/in/nkechianyanwu/",
  },
  closingHeading: "Sound like your kind of people?",
  closingLink: {
    label: "Join us",
    href: "/#join",
  },
};

// The number of sessions and their dates come from the sessions listed here.
export const defaultHomeAssistantPage: HomeAssistantPage = {
  heading: "Build your own home assistant",
  intro: "Spend {number} Saturday afternoons in London with a small group, building a personal AI assistant that can do things in your home as well as on your screen.",
  examplesHeading: "By the end, you could say",
  examples: [
    {
      title: "“Turn the lamp off.”",
      body: "It hears you, works out what you mean and does it, starting with one smart plug.",
    },
    {
      title: "“What’s on my calendar today?”",
      body: "It looks at your day and tells you out loud.",
    },
    {
      title: "Then whatever you’d like",
      body: "Once the basics work, the rest is up to you. That’s the part we’re most curious about.",
    },
  ],
  sessions: [
    {
      date: "2027-02-20",
      title: "Explore and design",
      body: "Set up your Raspberry Pi and decide what yours should do.",
    },
    {
      date: "2027-02-27",
      title: "Build",
      body: "Get it switching a smart plug on and off.",
    },
    {
      date: "2027-03-06",
      title: "Build",
      body: "Give it a voice, and let it read your calendar.",
    },
    {
      date: "2027-03-13",
      title: "Show and tell",
      body: "Finish it your way, then show the group.",
    },
  ],
  sessionsTime: "12 to 4pm",
  sessionsNote: "We’ll meet from 12 to 4pm each week, with food and drinks on us. Each session picks up where the last one stopped, so it’s best if you can make all {number}.",
  kitHeading: "What you’ll need",
  kitIntro: "A laptop, a phone and some curiosity. You don’t need any hardware experience. You buy your own kit, about £190 in all, and it’s yours to keep.",
  kitPrice: "about £190",
  kit: [
    {
      title: "A Raspberry Pi 5 starter kit, the small computer your assistant runs on",
      price: "£162",
    },
    {
      title: "A smart plug, so it has something to control",
      price: "£10",
    },
    {
      title: "A USB microphone and a small speaker",
      price: "£16",
    },
  ],
  kitNote: "Please don’t buy anything yet. We’ll send you the exact list once you have a place. You’ll also pay a few pounds for the AI your assistant uses.",
  interestHeading: "Fancy joining us?",
  interestIntro: "Tell us a little about you. It isn’t a booking, so you’re not committing to anything yet.",
  interestNote: "We’re keeping the group small, so everyone gets help when they’re stuck. We’ll write to you when dates and places are confirmed.",
};
