import * as fs from "fs";
import * as path from "path";

const recipe = `Kitchen Perfumery: Inspired by Black Opium (20g batch)
Weigh in glass on a 0.1g kitchen scale:
Coffee absolute/CO2 extract 0.6g, vanilla absolute (or vanillin) 0.7g, jasmine absolute 0.5g, orange blossom absolute (or neroli) 0.4g, pear accord (ethyl decadienoate pre-diluted to 10% in alcohol, so it won't overpower) 0.3g, pink pepper essential oil 0.2g, patchouli essential oil 0.4g, cedarwood essential oil 0.3g, perfumer's alcohol (ethanol) 16.6g.
About 17% fragrance: warm, sweet, floral.
Mix base first: patchouli, cedar, vanilla, coffee. Add heart: jasmine, orange blossom, pear. Add top: pink pepper. Pour in alcohol, swirl gently, seal in dark glass; label date + ingredients.
Macerate 2-4 weeks in a cool dark place, shaking occasionally. Then rest 24h undisturbed, coffee-filter if cloudy, and decant into a spray bottle.
Patch test on inner elbow for 24h before use.
Safety: flammable; keep from eyes, flames and children; stop if irritation occurs.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
console.log("Wrote entry.txt to " + outDir);
