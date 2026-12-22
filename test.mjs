import {generateSchema} from "./schema.mjs";
import assert from "node:assert/strict";
assert.equal(JSON.parse(generateSchema("Organization",{name:"Example",url:"https://example.com"}))["@type"],"Organization");
assert.throws(()=>generateSchema("Product",{}));
