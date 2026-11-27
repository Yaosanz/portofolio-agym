import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const featured = path.join(root, "public", "images", "projects", "featured");
const projectDir = path.join(root, "src", "app", "work", "projects");
const [projectPage, projectCard, carousel] = await Promise.all([
  readFile(path.join(root, "src", "app", "work", "[slug]", "page.tsx"), "utf8"),
  readFile(path.join(root, "src", "components", "ProjectCard.tsx"), "utf8"),
  readFile(path.join(root, "src", "components", "ProjectMediaCarousel.tsx"), "utf8"),
]);

const expected = {
  "erp-system.mdx": [
    "erp-system-dashboard.webp",
    "erp-dashboard.webp",
    "erp-transaction.webp",
    "erp-prediction-features.webp",
    "erp-dashboard-surya-cipta-estetika-mandiri.webp",
    "erp-transaction-product-surya-cipta-estetika-mandiri.webp",
    "erp-recap-transaction-surya-cipta-estetika-mandiri.webp",
  ],
  "morningstar-library.mdx": [
    "morningstar-web-mockup-app.webp",
    "morningstar-landing-page.mp4",
    "morningstar-web-book-category.webp",
    "morningstar-desktop-admin-panel.webp",
    "morningstar-desktop-book-description.webp",
    "morningstar-desktop-mockup-app.webp",
    "morningstar-mobile-home-app.webp",
    "morningstar-mobile-mockup-app.webp",
    "morningstar-admin-panel.webp",
    "morningstar-features-app.webp",
    "morningstar-mockup-app.webp",
  ],
  "mydigilearn-lrs.mdx": [
    "telkom-corpu-research-lrs.webp",
    "mydigilearn-data-pipeline-architecture.webp",
    "mydigilearn-lrs-learning-record-uploads.webp",
    "mydigilearn-lrs-process-insert-collection.webp",
    "mydigilearn-lrs-insert-collection.webp",
  ],
  "mydigilearn-scheduler.mdx": [
    "telkom-corpu-scheduler-services.webp",
    "mydigilearn-data-pipeline-architecture.webp",
    "mydigilearn-scheduler-lrs-processing.webp",
    "mydigilearn-scheduler-kafka-value-json.webp",
  ],
  "sewain.mdx": [
    "sewain-mobile-app-mockup.webp",
    "sewain-rental-marketplace-ui-ux.mp4",
    "sewain-architecture-diagram.webp",
    "sewain-rdbms-design.webp",
    "sewain-figma-prototype.webp",
    "sewain-mobile-app-figma.webp",
    "sewain-cloud-architecture.webp",
    "bangkit-cloud-capstone.webp",
  ],
  "student-data-collection.mdx": [
    "student-data-collection.webp",
    "student-data-collection-announcement.webp",
    "student-data-collection-login.webp",
    "student-data-collection-register.webp",
  ],
};

for (const [project, assets] of Object.entries(expected)) {
  const source = await readFile(path.join(projectDir, project), "utf8");
  for (const asset of assets) {
    await access(path.join(featured, asset));
    assert.match(source, new RegExp(`/images/projects/featured/${asset.replaceAll(".", "\\.")}`), `${asset} must be assigned to ${project}`);
  }
}

const files = await readdir(featured);
const legacyUploads = files.filter((file) => /[ ()]/.test(file) || /\.(png|jpe?g)$/i.test(file));
assert.deepEqual(legacyUploads, [], `Featured uploads must use web-safe names and formats: ${legacyUploads.join(", ")}`);
const sewain = await readFile(path.join(projectDir, "sewain.mdx"), "utf8");
assert.doesNotMatch(sewain, /sewain-color-guidance\.webp/, "SewaIN color guidance must be removed");
assert.doesNotMatch(sewain, /sewain-mobile-app-brand\.webp/, "SewaIN must show color guidance once");
assert.match(projectPage, /<ProjectMediaCarousel/);
assert.match(projectPage, /objectFit="contain"/);
assert.match(projectCard, /objectFit="contain"/);
assert.match(carousel, /aria-roledescription="carousel"/);
assert.match(carousel, /aria-live="polite"/);
assert.match(carousel, /Previous media/);
assert.match(carousel, /Next media/);
assert.match(carousel, /objectFit="contain"/);

console.log("Project media mapping verified.");
