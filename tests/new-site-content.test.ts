import test from "node:test";
import assert from "node:assert/strict";
import { createSchema, validateDocument, type SanityDocument } from "sanity";
import { schemaTypes } from "../sanity/schemaTypes";

const schema = createSchema({ name: "test", types: schemaTypes });
const problems = async (document: Record<string, unknown>) =>
  (
    await validateDocument({
      document: { _id: "test", ...document } as SanityDocument,
      workspace: { schema, getClient: () => ({}), i18n: undefined } as never,
      // Outside "studio", Sanity reports object and image rules as warnings.
      environment: "studio",
    })
  )
    .filter(({ level }) => level === "error")
    .map(({ path }) => path.join("."))
    // There is no dataset here to look the uploaded image up in.
    .filter((path) => path !== "photo.asset");

const photo = {
  _type: "image",
  alt: "The speaker on stage",
  asset: { _type: "reference", _ref: "image-abc-1000x750-jpg" },
};
const talk = {
  _type: "talk",
  speaker: "Example Speaker",
  title: "An example talk",
  event: "Example salon",
  city: "London",
  date: "2026-01-01",
  photo,
  aboutLabel: "building",
  projectName: "Example",
  about: "An example product.",
  visible: true,
  displayOrder: 0,
};
const link = { label: "Go", href: "#talk" };
const work = {
  _type: "workWithUs",
  heading: "Heading",
  intro: "Introduction",
  introLink: link,
  photo,
  offersHeading: "Offers",
  offers: [
    { _key: "a", title: "Offer", audience: "Anyone", lead: "Lead", body: "Body" },
  ],
  stepsHeading: "Steps",
  steps: [{ _key: "a", title: "Step", body: "Body" }],
  closingHeading: "Closing",
  closingLink: link,
};

test("complete talks and pages can be published", async () => {
  assert.deepEqual(await problems(talk), []);
  assert.deepEqual(await problems(work), []);
});

test("a talk needs a photo and a description of that photo", async () => {
  assert.ok((await problems({ ...talk, photo: undefined })).includes("photo"));
  const noFile = { ...photo, asset: undefined };
  assert.ok((await problems({ ...talk, photo: noFile })).includes("photo"));
  const noAlt = { ...photo, alt: undefined };
  assert.deepEqual(await problems({ ...talk, photo: noAlt }), ["photo.alt"]);
});

test("a talk about an idea needs no product name; other talks do", async () => {
  const unnamed = { ...talk, projectName: undefined };
  assert.deepEqual(await problems(unnamed), ["projectName"]);
  assert.deepEqual(await problems({ ...unnamed, aboutLabel: "idea" }), []);
});

test("links accept sections, pages and https addresses only", async () => {
  const at = (href: string) =>
    problems({ ...work, closingLink: { label: "Go", href } });
  for (const href of ["#join", "/work-with-us", "https://pivotech.io"])
    assert.deepEqual(await at(href), [], href);
  for (const href of ["javascript:alert(1)", "http://example.com", "//evil.com"])
    assert.deepEqual(await at(href), ["closingLink.href"], href);
});
