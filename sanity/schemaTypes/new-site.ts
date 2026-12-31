import { defineArrayMember, defineField, defineType } from "sanity";

// Content for the public site, read by lib/sanity/new-site-content.ts.
const HREF = /^(#[a-z][a-z0-9-]*|\/[a-z0-9/#-]*|https:\/\/\S+)$/;

const line = (name: string, title: string, max = 120, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "string",
    validation: (rule) => rule.required().max(max),
  });
const paragraph = (name: string, title: string, max = 300) =>
  defineField({
    name,
    title,
    type: "text",
    rows: 3,
    validation: (rule) => rule.required().max(max),
  });
const group = (name: string, title: string) => ({ name, title });

const photo = (name = "photo", title = "Photo") =>
  defineField({
    name,
    title,
    type: "image",
    description:
      "Anything published here is public. Check that the people in it are happy to be shown.",
    options: { hotspot: true },
    validation: (rule) => rule.required().assetRequired(),
    fields: [
      defineField({
        name: "alt",
        title: "Image description",
        type: "string",
        description: "What the photo shows, for people who can't see it.",
        validation: (rule) => rule.required().max(200),
      }),
    ],
  });
const link = (name = "link", title = "Link") =>
  defineField({
    name,
    title,
    type: "object",
    validation: (rule) => rule.required(),
    fields: [
      line("label", "Words", 40),
      defineField({
        name: "href",
        title: "Goes to",
        type: "string",
        description:
          "A section (#themes), a page (/work-with-us) or a full https:// address.",
        validation: (rule) =>
          rule.required().custom((value) =>
            !value || HREF.test(value)
              ? true
              : "Use #section, /page or an https:// address",
          ),
      }),
    ],
  });
const list = (
  name: string,
  title: string,
  fields: ReturnType<typeof defineField>[],
  max: number,
) =>
  defineField({
    name,
    title,
    type: "array",
    validation: (rule) => rule.required().min(1).max(max),
    of: [
      defineArrayMember({
        type: "object",
        fields,
        preview: { select: { title: "title", media: "photo" } },
      }),
    ],
  });
const inGroup = <T extends object>(name: string, fields: T[]) =>
  fields.map((field) => ({ ...field, group: name }));

export const talk = defineType({
  name: "talk",
  title: "Talk",
  type: "document",
  description:
    "One talk at Conversations with Technologists, shown in “Hear from builders in our network”.",
  initialValue: { visible: true, displayOrder: 0, aboutLabel: "building" },
  fields: [
    line("speaker", "Speaker", 100),
    defineField({
      name: "speakerUrl",
      title: "Speaker's link",
      type: "url",
      description: "Optional, for example their public LinkedIn profile.",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    line("title", "Talk title", 150),
    line("event", "Event", 100, "For example Winter salon."),
    line("city", "City", 80),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    photo(),
    defineField({
      name: "aboutLabel",
      title: "The bottom of the card is about",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "What they're building", value: "building" },
          { title: "What they built", value: "built" },
          { title: "The idea", value: "idea" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "projectName",
      title: "Product name",
      type: "string",
      hidden: ({ parent }) => parent?.aboutLabel === "idea",
      validation: (rule) =>
        rule.max(80).custom((value, { parent }) =>
          value || (parent as { aboutLabel?: string })?.aboutLabel === "idea"
            ? true
            : "Add the product name, or choose “The idea”",
        ),
    }),
    defineField({
      name: "projectUrl",
      title: "Product link",
      type: "url",
      hidden: ({ parent }) => parent?.aboutLabel === "idea",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    paragraph("about", "In a sentence", 160),
    defineField({
      name: "recordingUrl",
      title: "Recording or write-up",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "visible",
      title: "Show on the website",
      type: "boolean",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      description: "Lower values appear first.",
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: { select: { title: "speaker", subtitle: "title", media: "photo" } },
});

export const newHomepage = defineType({
  name: "newHomepage",
  title: "New homepage",
  type: "document",
  description:
    "The redesigned homepage. Event dates and links come from Luma, the latest essay from Substack.",
  groups: [
    group("opening", "Opening"),
    group("now", "What's going on"),
    group("themes", "Themes"),
    group("talks", "Talks"),
    group("invite", "Invitation"),
    group("inspired", "Get inspired"),
    group("year", "The year"),
    group("join", "Join us"),
  ],
  fields: [
    ...inGroup("opening", [
      list(
        "doorways",
        "We connect, build, explore, have fun",
        [
          line("title", "Heading", 40),
          defineField({
            name: "body",
            title: "Line underneath",
            type: "string",
            description: "Optional.",
            validation: (rule) => rule.max(150),
          }),
          link(),
          photo(),
        ],
        4,
      ),
      paragraph("intro", "What Pivotech is"),
    ]),
    ...inGroup("now", [
      line("nowHeading", "Heading"),
      paragraph("salonBody", "Next event: description"),
      photo("salonPhoto", "Next event: photo"),
      list(
        "nowCards",
        "Other cards",
        [
          line("label", "Small label", 60, "For example Starting early 2027."),
          line("title", "Title", 80),
          paragraph("body", "Description"),
          link(),
          photo(),
        ],
        4,
      ),
    ]),
    ...inGroup("themes", [
      line("themesHeading", "Heading"),
      paragraph("themesIntro", "Introduction"),
      list(
        "themes",
        "Themes",
        [
          line("title", "Theme", 60),
          line("question", "Question", 150),
          paragraph("body", "Shown when it opens", 400),
          link(),
          photo(),
        ],
        6,
      ),
    ]),
    ...inGroup("talks", [
      line("talksHeading", "Heading"),
      paragraph("talksIntro", "Introduction"),
    ]),
    ...inGroup("invite", [
      line("inviteHeading", "Heading"),
      paragraph("inviteBody", "Text"),
      link("inviteLink", "Button"),
      photo("invitePhoto"),
    ]),
    ...inGroup("inspired", [
      line("inspiredHeading", "Heading"),
      list(
        "inspired",
        "Series",
        [
          line("label", "Small label", 60),
          line("title", "Title", 80),
          paragraph("body", "Description"),
          defineField({
            ...link(),
            description: "Leave empty if there is nothing to open yet.",
            validation: undefined,
          }),
          defineField({
            ...photo(),
            description: "Only the first series shows its photo.",
            validation: undefined,
          }),
        ],
        6,
      ),
    ]),
    ...inGroup("year", [
      line("yearHeading", "Heading"),
      list(
        "yearHighlights",
        "Highlights",
        [
          line("label", "Place and month", 60),
          line("title", "Title", 80),
          paragraph("body", "Description", 150),
          photo(),
        ],
        8,
      ),
    ]),
    ...inGroup("join", [
      line("joinHeading", "Heading"),
      paragraph("joinBody", "Text"),
      defineField({
        name: "crowd",
        title: "People along the bottom",
        type: "array",
        description: "Cut-out photos on a transparent background.",
        validation: (rule) => rule.max(16),
        of: [defineArrayMember({ type: "image" })],
      }),
    ]),
  ],
  preview: { prepare: () => ({ title: "New homepage" }) },
});

export const workWithUs = defineType({
  name: "workWithUs",
  title: "Work with us",
  type: "document",
  fields: [
    line("heading", "Heading"),
    paragraph("intro", "Introduction"),
    link("introLink", "Button"),
    photo(),
    line("offersHeading", "Offers heading"),
    list(
      "offers",
      "What we can do",
      [
        line("title", "Offer", 80),
        line("audience", "Who it's for", 80),
        line("lead", "What they get", 150),
        paragraph("body", "How we do it"),
      ],
      6,
    ),
    line("stepsHeading", "How it works heading"),
    list(
      "steps",
      "Steps",
      [line("title", "Step", 80), paragraph("body", "Description", 200)],
      5,
    ),
    line("closingHeading", "Closing heading"),
    link("closingLink", "Closing button"),
  ],
  preview: { prepare: () => ({ title: "Work with us" }) },
});

const optionalPhoto = (name: string, title: string, description: string) =>
  defineField({ ...photo(name, title), description, validation: undefined });

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About",
  type: "document",
  fields: [
    line("heading", "Heading"),
    paragraph("intro", "Introduction"),
    optionalPhoto("photo", "Photo", "Leave empty to use one from the homepage."),
    line("storyHeading", "Story heading"),
    list(
      "story",
      "Story",
      [
        line("title", "Title", 80),
        paragraph("body", "Text"),
        optionalPhoto("photo", "Photo", "Leave empty to show no photo."),
      ],
      6,
    ),
    line("beliefsHeading", "Beliefs heading"),
    list(
      "beliefs",
      "Beliefs",
      [line("title", "Belief", 80), paragraph("body", "Description", 200)],
      6,
    ),
    line("founderHeading", "Founder heading"),
    paragraph("founderBody", "Founder's words (leave an empty line between paragraphs)", 1200),
    line("founderName", "Name and role", 100),
    optionalPhoto("founderPhoto", "Founder photo", "Leave empty to use the photo from Nkechi's talk."),
    link("founderLink", "Founder link"),
    line("closingHeading", "Closing heading"),
    link("closingLink", "Closing button"),
  ],
  preview: { prepare: () => ({ title: "About" }) },
});

const COUNT_HINT = "Write {number} where the number of sessions should go, and it stays right if you add or remove one.";

export const homeAssistantPage = defineType({
  name: "homeAssistantPage",
  title: "Home assistant build",
  type: "document",
  fields: [
    line("heading", "Heading"),
    { ...paragraph("intro", "Introduction"), description: COUNT_HINT },
    optionalPhoto("photo", "Photo", "Leave empty to use the one from Work with us."),
    defineField({
      ...list(
        "sessions",
        "Sessions",
        [
          defineField({
            name: "date",
            title: "Date",
            type: "date",
            validation: (rule) => rule.required(),
          }),
          line("title", "Title", 80),
          paragraph("body", "What happens", 200),
        ],
        8,
      ),
      description:
        "Add or remove a session and the page and form update their dates and how many Saturdays there are.",
    }),
    line("sessionsTime", "Time", 40, "Shown after the dates, for example 12 to 4pm."),
    { ...paragraph("sessionsNote", "Line under the sessions"), description: COUNT_HINT },
    line("examplesHeading", "Examples heading"),
    list(
      "examples",
      "Examples",
      [line("title", "What you could say", 80), paragraph("body", "Description", 200)],
      6,
    ),
    line("kitHeading", "Kit heading"),
    paragraph("kitIntro", "Kit introduction"),
    line("kitPrice", "Kit price, as the form says it", 40, "For example about £190."),
    list("kit", "Kit", [line("title", "Item", 120), line("price", "Price", 20)], 8),
    paragraph("kitNote", "Line under the kit"),
    optionalPhoto("kitPhoto", "Kit photo", "Leave empty to use the one from the In your home theme."),
    line("interestHeading", "Form heading"),
    paragraph("interestIntro", "Form introduction"),
    paragraph("interestNote", "Line under the form introduction"),
  ],
  preview: { prepare: () => ({ title: "Home assistant build" }) },
});

export const newSiteTypes = [newHomepage, workWithUs, aboutPage, homeAssistantPage, talk];
