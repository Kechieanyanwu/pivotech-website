import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultAboutPage,
  defaultNewHomepage,
  defaultWorkWithUs,
} from "../content/new-site";
import {
  aboutPageSchema,
  newHomepageSchema,
  normalizeNewSite,
  talkEvent,
  workWithUsSchema,
} from "../lib/sanity/new-site";
import {
  enquirySchema,
  fieldNoteSchema,
  joinSchema,
  readForm,
  talkOfferSchema,
} from "../lib/website-forms";

const image = "https://cdn.sanity.io/images/abc/production/photo-1000x750.jpg";
const talk = {
  id: "talk-1",
  speaker: "Example Speaker",
  title: "An example talk",
  event: "Example salon",
  city: "London",
  date: "2026-09-17",
  aboutLabel: "building",
  about: "An example product.",
};
const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const key in values) data.set(key, values[key]);
  return data;
};

test("the approved words follow the same rules as Sanity", () => {
  assert.ok(newHomepageSchema.safeParse(defaultNewHomepage).success);
  assert.ok(workWithUsSchema.safeParse(defaultWorkWithUs).success);
  assert.ok(aboutPageSchema.safeParse(defaultAboutPage).success);
});

test("an empty Sanity shows the approved words, with no photos or talks", () => {
  const site = normalizeNewSite({ home: null, work: null, talks: [] });
  assert.equal(site.home, defaultNewHomepage);
  assert.equal(site.work, defaultWorkWithUs);
  assert.equal(site.about, defaultAboutPage);
  assert.deepEqual(site.talks, []);
  assert.deepEqual(site.unfinished, []);
  assert.doesNotMatch(JSON.stringify(site), /"photo"|"crowd"/);
});

test("one unfinished page or talk never takes the others down", () => {
  const site = normalizeNewSite({
    home: { ...defaultNewHomepage, nowHeading: "Edited" },
    work: { heading: "Only a heading" },
    about: { heading: "Only a heading" },
    talks: [talk, { ...talk, id: "talk-2", about: null }],
  });
  assert.equal(site.home.nowHeading, "Edited");
  assert.equal(site.work, defaultWorkWithUs);
  assert.deepEqual(site.talks.map(({ id }) => id), ["talk-1"]);
  assert.deepEqual(site.unfinished, ["Work with us", "About", "a talk"]);
});

test("photos keep their focus point and only come from Sanity", () => {
  const withPhoto = (url: string) =>
    normalizeNewSite({
      home: null,
      work: null,
      talks: [{ ...talk, photo: { url, alt: "On stage", hotspot: { x: 0.5, y: 0.254 } } }],
    }).talks[0]?.photo;
  assert.deepEqual(withPhoto(image), { url: image, alt: "On stage", position: "50% 25%" });
  assert.equal(withPhoto("https://example.com/photo.jpg"), undefined);
});

test("unsafe links are refused", () => {
  for (const href of ["javascript:alert(1)", "http://example.com", "//evil.com"]) {
    const site = normalizeNewSite({
      home: { ...defaultNewHomepage, inviteLink: { label: "Go", href } },
    });
    assert.deepEqual(site.unfinished, ["New homepage"], href);
  }
});

test("talk labels do not say the city twice", () => {
  const parsed = normalizeNewSite({ talks: [talk] }).talks[0];
  assert.equal(talkEvent(parsed), "Example salon, London, September");
  assert.equal(
    talkEvent({ ...parsed, event: "Our first London salon" }),
    "Our first London salon, September",
  );
});

test("the join form trims answers and accepts a LinkedIn link without https", () => {
  const result = readForm(
    joinSchema,
    form({ name: " Ada ", email: "ada@example.com", linkedin: "linkedin.com/in/ada", building: "A radio", skills: "Maths" }),
  );
  assert.ok(result.ok);
  assert.equal(result.data.name, "Ada");
  assert.equal(result.data.linkedin, "https://linkedin.com/in/ada");
});

test("forms explain each problem and keep what was typed", () => {
  const result = readForm(
    joinSchema,
    form({ name: "Ada", email: "ada", linkedin: "https://evil.example/linkedin.com/", building: "", skills: "Maths" }),
  );
  assert.ok(!result.ok);
  assert.deepEqual(Object.keys(result.errors).sort(), ["building", "email", "linkedin"]);
  assert.equal(result.values.skills, "Maths");
  const enquiry = readForm(enquirySchema, form({ name: "Ada", email: "ada@example.com" }));
  assert.ok(!enquiry.ok);
  assert.deepEqual(Object.keys(enquiry.errors), ["build"]);
});

test("a talk offer needs a place, an idea and a reason, but not LinkedIn or slides", () => {
  const offer = { name: "Ada", email: "ada@example.com", location: "Lagos", sharing: "A radio", why: "It sings" };
  assert.ok(readForm(talkOfferSchema, form(offer)).ok);
  const empty = readForm(talkOfferSchema, form({}));
  assert.ok(!empty.ok);
  assert.deepEqual(Object.keys(empty.errors).sort(), ["email", "location", "name", "sharing", "why"]);
});

test("a field note needs one of the themes", () => {
  const note = { name: "Ada", email: "ada@example.com", note: "People want to meet" };
  assert.ok(readForm(fieldNoteSchema, form({ ...note, theme: "money" })).ok);
  for (const theme of ["", "constructor"]) {
    const result = readForm(fieldNoteSchema, form({ ...note, theme }));
    assert.ok(!result.ok);
    assert.deepEqual(result.errors, { theme: "Choose the closest one" });
  }
});
