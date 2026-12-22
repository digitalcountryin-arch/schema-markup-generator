import {generateSchema} from "./schema.mjs";
import assert from "node:assert/strict";
assert.equal(JSON.parse(generateSchema("Organization",{name:"Example",url:"https://example.com"}))["@type"],"Organization");
assert.throws(()=>generateSchema("Product",{}));
for(const [type,fields] of Object.entries({FAQPage:{mainEntity:[{"@type":"Question",name:"Example?",acceptedAnswer:{"@type":"Answer",text:"Example."}}]},BreadcrumbList:{itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://example.com"}]},Event:{name:"Workshop",startDate:"2030-01-01",location:"Example venue"},Course:{name:"Example",description:"Intro",provider:{"@type":"Organization",name:"Example"}}})){assert.equal(JSON.parse(generateSchema(type,fields))["@type"],type);assert.throws(()=>generateSchema(type,{}));}
