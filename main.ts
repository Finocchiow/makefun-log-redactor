import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Latin1 keeps a 1:1 byte-to-code-unit map, so non-ASCII UTF-8 bytes pass
// through untouched and the ASCII-only patterns see exactly the brief's
// characters (\b and \d stay ASCII, as specified).
const name = readdirSync("/input")[0];
let text = readFileSync("/input/" + name, "latin1");

if (text.indexOf("k_") !== -1)
  text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
if (text.indexOf("@") !== -1)
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), text, "latin1");
