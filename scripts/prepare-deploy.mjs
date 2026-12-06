import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const target = join(root, ".deploy");
const files = [
  "index.html",
  "server.mjs",
  "analytics.mjs",
  "package.json",
  "zone-start.mjs",
  "chemistry/index.html",
  "lab/lab.html",
  "lab3d/lab3d.html",
  "lab3d/course_lab_models.mjs",
  "lab3d/mechanics.mjs",
  "lab3d/mechanics_core.mjs",
  "lab3d/sample_transfer.mjs",
  "lab3d/bench_state.mjs",
  "lab3d/phase_state.mjs",
  "lab3d/investigation_models.mjs",
  "lab3d/investigation_reports.mjs",
  "lab3d/molecule_graph.mjs",
  "lab3d/molecule_panel.mjs",
  "lab3d/molecule_text.mjs",
  "hub-assets/lab-biology.jpg",
  "hub-assets/lab-chemistry.jpg",
  "hub-assets/lab-geography.jpg",
  "hub-assets/lab-math.jpg",
  "hub-assets/lab-navigation.jpg",
  "hub-assets/lab-strength.jpg",
  "hub-assets/lab-thermodynamics.jpg",
  "hub-assets/chemistry-motion.webm",
  "hub-assets/chemistry-motion.mp4",
  "hub-assets/strength-motion.mp4"
];

await rm(target, { recursive: true, force: true });
for (const relativePath of files) {
  const destination = join(target, relativePath);
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(root, relativePath), destination);
}

console.log(`Prepared ${files.length} production files in ${target}`);
