// Copy for the unlisted /core-team recruitment page.
// Edit wording here; app/core-team/page.tsx only handles layout.

export type RoleId = "venture" | "media" | "community";

export type CoreTeamImage = { src: string; alt: string };

export type CoreTeamRole = {
  id: RoleId;
  number: string;
  instinct: string;
  title: string;
  accent: string;
  forWho: string;
  what: string;
  ownership: string[];
  imagine: string;
  closing: string;
};

export const coreTeam = {
  // Drop approved photos into public/core-team/ and list them here, e.g.
  // { src: "/core-team/salon-lagos.jpg", alt: "Builders laughing at the Lagos salon" }.
  // When the list is empty the page uses a typographic fallback.
  images: [] as CoreTeamImage[],

  hero: {
    eyebrow: "Pivotech · Core team",
    subhead: "There’s a world of interesting things waiting to be built.",
    paragraphs: [
      "At Pivotech, we’re bringing together curious, ambitious people to explore ideas, experiment with technology and create things worth putting into the world.",
      "We’re building an independent innovation company with the spirit of a creative collective.",
      "We want to create an environment where we can geek out over interesting technologies, follow our curiosity beyond the boundaries of our day jobs, exchange ideas, build products, tell fascinating stories and enjoy the process of creating together.",
    ],
  },

  sometimes: [
    "Sometimes that means experimenting with a technology simply because we’re fascinated by what it makes possible.",
    "Sometimes it means developing a product that solves a real problem.",
    "Sometimes it means bringing brilliant people together and discovering an opportunity none of us could have seen alone.",
  ],

  alongTheWay:
    "Along the way, we want to develop meaningful relationships, create memorable experiences, build commercially successful ventures and have an extraordinary amount of fun doing it.",

  proofIntro: "Over the past year, we’ve",
  proof: [
    { stat: "London + Lagos", label: "brought technologists together" },
    { stat: "6 builders → 3 products", label: "developed and demonstrated" },
    { stat: "Conversations with Technologists", label: "explored interesting ideas" },
  ],
  proofOutro:
    "Now, we’re bringing together a small, multidisciplinary core team to help shape what comes next.",

  instinctsIntro:
    "We’re not necessarily looking for people with particular job titles or conventional career paths. We’re looking for people who naturally approach the world in these ways and are excited about bringing their capabilities, curiosity and creativity into Pivotech.",

  roles: [
    {
      id: "venture",
      number: "01",
      instinct: "I wonder what we could build.",
      title: "Innovation &",
      accent: "Venture Building",
      forWho:
        "For the endlessly curious, entrepreneurial builder who enjoys going down rabbit holes, exploring technologies, connecting ideas and imagining what could exist.",
      what:
        "You’ll work alongside our founder and wider ecosystem to explore interesting technologies, develop experiments and turn promising ideas into products, partnerships and ventures.",
      ownership: [
        "Exploring emerging technologies, industries and commercial opportunities.",
        "Developing experiments, Build Sessions and collaborative projects.",
        "Connecting people with complementary expertise.",
        "Developing partnerships with founders, companies and accelerators.",
        "Helping promising ideas progress from curiosity to experimentation, product development and commercialisation.",
        "Contributing to Pivotech’s wider strategic direction.",
      ],
      imagine:
        "Imagine exploring physical computing with fellow hardware enthusiasts, partnering with a company to experiment with programmable money, or developing one of our own prototypes into a commercially viable product.",
      closing:
        "Not every experiment needs to become a business. Sometimes discovering something new is a worthwhile outcome in itself.",
    },
    {
      id: "media",
      number: "02",
      instinct: "There’s a fascinating story here.",
      title: "Media &",
      accent: "Creative Direction",
      forWho:
        "For the creative storyteller who gets excited about discovering interesting people, ideas and technologies, and finding imaginative ways to share them.",
      what:
        "You’ll help shape Pivotech’s creative and editorial identity and develop Conversations with Technologists into a distinctive technology media platform.",
      ownership: [
        "Developing our creative and editorial direction.",
        "Discovering interesting builders, technologies and stories.",
        "Creating interviews, films, essays and original content formats.",
        "Managing our content calendar, social platforms and publishing cadence.",
        "Documenting our experiments, gatherings and creative work.",
        "Growing our audience through thoughtful storytelling and distribution.",
      ],
      imagine:
        "Imagine visiting technologists in their workshops, documenting a product being built from scratch, developing an editorial series about an emerging technology or experimenting with entirely new storytelling formats.",
      closing:
        "We want someone who enjoys making interesting creative work, not simply promoting events.",
    },
    {
      id: "community",
      number: "03",
      instinct: "These people should meet.",
      title: "Community &",
      accent: "Experiences",
      forWho:
        "For the natural connector who genuinely enjoys bringing interesting people together and creating environments where friendships, intellectual discovery and unexpected collaborations can flourish.",
      what: "You’ll help shape what it means to be part of Pivotech.",
      ownership: [
        "Getting to know the people, interests and capabilities within our ecosystem.",
        "Nurturing relationships and engagement between gatherings.",
        "Facilitating meaningful introductions.",
        "Developing interest-led gatherings and builder circles.",
        "Helping shape our salons and community experiences.",
        "Encouraging people to share ideas, initiate projects and build together.",
      ],
      imagine:
        "Imagine creating a Saturday hardware club, organising an intimate dinner around a fascinating idea, visiting a robotics lab or connecting two people who discover a shared interest and end up building something together.",
      closing: "We want being part of Pivotech to be enjoyable, not merely useful.",
    },
  ] satisfies CoreTeamRole[],

  together: {
    paragraphs: [
      "The three opportunities represent complementary areas of ownership, not separate departments.",
      "We want to build a team that thinks together, gets excited about ideas together and collaborates across different disciplines, while giving each person the freedom and trust to independently pursue initiatives within their area.",
      "Sometimes we’ll come together to brainstorm, explore new possibilities or create something collectively. Other times, we’ll independently develop ideas, relationships, stories or experiments and bring what we’ve learned back to the team.",
      "We want everyone to feel empowered to contribute beyond their nominal area of ownership.",
    ],
    example: {
      label: "An illustrative possibility, not a programme that exists yet",
      title: "From curiosity to creation: exploring hardware",
      setup:
        "Imagine discovering that several people within Pivotech are experimenting with electronics, Raspberry Pis and physical computing.",
      steps: [
        {
          role: "community" as RoleId,
          who: "Community & Experiences",
          text: "brings those people together for an informal Saturday tinkering session.",
        },
        {
          role: "venture" as RoleId,
          who: "Innovation & Venture Building",
          text: "explores interesting technologies, collaborative experiments and potential projects emerging from the group.",
        },
        {
          role: "media" as RoleId,
          who: "Media & Creative Direction",
          text: "joins the exploration, captures interesting discoveries and helps turn what we’re learning into stories, films or collaborative field notes.",
        },
        {
          role: null,
          who: "Together",
          text: "we get our hands dirty, experiment, laugh, share ideas and see what happens.",
        },
      ],
      outcomesIntro: "Perhaps we…",
      outcomes: [
        "discover an opportunity to build a genuinely useful product",
        "develop a partnership with a hardware company",
        "just make something ridiculous and have a fabulous Saturday",
      ],
      outcomesNote: "All of those are worthwhile outcomes.",
    },
    closing:
      "The shared experience of creating together is as important as the things we eventually create.",
  },

  traits: [
    ["Curious", "Genuinely fascinated by the world and how things work."],
    ["Creative", "Excited by imagination, experimentation and making things."],
    ["Playful", "Willing to explore without needing every experiment to succeed."],
    ["Entrepreneurial", "Able to see possibilities and create opportunities."],
    ["Collaborative", "Generous with their ideas, knowledge and relationships."],
    ["Proactive", "Comfortable taking initiative and making things happen."],
    ["Ambitious", "Excited about what we could collectively build over time."],
  ] as [string, string][],
  traitsNote:
    "We’re not looking for people to simply execute a predefined vision. We want people who will help shape it.",
  voluntary:
    "These are voluntary, unpaid core team opportunities. We recognise that everyone has their own careers, projects and ambitions, and want to build together in a flexible, sustainable and mutually meaningful way.",
  multiArea: "You can express interest in more than one area.",

  benefits: [
    "Follow your curiosity beyond the boundaries of your day job.",
    "Build alongside interesting people from different disciplines.",
    "Develop ideas, products, relationships and creative work.",
    "Explore technologies and industries you might not otherwise encounter.",
    "Exercise genuine creative and strategic ownership.",
    "Participate in shaping a growing innovation company.",
    "Enjoy the process of learning, experimenting and creating together.",
  ],
  benefitsClosing:
    "Above all, this should feel like an exciting opportunity to spend time doing things you genuinely enjoy with people who share your curiosity and ambition.",

  cta: {
    heading: "What would you love",
    accent: "to build?",
    intro:
      "Start a conversation. Tell us a little about yourself, what you’re curious about and what you’d love to make with us. No CV needed.",
  },
};

export const roleIds: RoleId[] = ["venture", "media", "community"];
