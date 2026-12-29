import type { NewHomepage, WorkWithUs } from "../lib/sanity/new-site";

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
      title: "We build",
      body: "We team up and turn ideas into impactful products.",
      link: {
        label: "See what we’re building",
        href: "#inspired",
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
      title: "We have fun",
      link: {
        label: "See what we got up to",
        href: "#year",
      },
    },
  ],
  intro: "Pivotech is the place to come to be inspired and turn an idea into something real, with other curious and ambitious technologists and builders.",
  introLink: {
    label: "Join us",
    href: "#join",
  },
  nowHeading: "What’s going on right now",
  salonBody: "Our flagship salon series. Come connect with other technologists, learn what people are building, and get inspired.",
  nowCards: [
    {
      label: "Starting early 2027",
      title: "Build your own home assistant",
      body: "We’re learning what it takes to build our own home assistants from the hardware up.",
      link: {
        label: "Join the build",
        href: "#join",
      },
    },
    {
      label: "Field Notes, in the works",
      title: "Can technology bring us together in real life?",
      body: "We’re researching the apps people are building to meet up, play and stay close. Exploring this too? We’d love to hear from you.",
      link: {
        label: "Share your notes",
        href: "#join",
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
        href: "#on",
      },
    },
    {
      title: "In your relationships",
      question: "How can technology bring us together in real life?",
      body: "We’re noticing a rise in builders using technology to improve the way we relate and connect. Building something like this? Come talk to us about it.",
      link: {
        label: "Share your notes",
        href: "#join",
      },
    },
    {
      title: "In your money",
      question: "How could technology change the way we experience money?",
      body: "We’re curious about the infrastructure making finance faster, and newer ways of creating wealth. If you’re curious or building something, we’d love to hear from you.",
      link: {
        label: "Tell us about it",
        href: "#join",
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
  joinBody: "You don’t need a finished idea, or to write code. Tell us what you’re curious about, and we’ll tell you where to start.",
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
