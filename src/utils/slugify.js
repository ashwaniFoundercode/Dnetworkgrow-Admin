// slugify: "DPDP Gap Assessment" -> "dpdp-gap-assessment"
const slugify = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default slugify;
