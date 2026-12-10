// GitHub Pages serves 404.html for unknown paths. Making it a copy of index.html lets
// the client-side router handle deep links like /after-hours.
import { copyFileSync } from "node:fs";

copyFileSync("dist/index.html", "dist/404.html");
console.log("Copied dist/index.html to dist/404.html");
