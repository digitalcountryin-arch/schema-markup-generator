export function generateSchema(type, fields) {
  const allowed = {Organization:["name","url"],LocalBusiness:["name","address"],Product:["name"],Service:["name"],Article:["headline"],FAQPage:["mainEntity"],BreadcrumbList:["itemListElement"],Event:["name","startDate","location"],Course:["name","description","provider"]};
  if (!Object.hasOwn(allowed,type)) throw new Error("Unsupported schema type");
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) throw new Error("Expected fields object");
  for (const key of allowed[type]) if (!fields[key]) throw new Error("Missing "+key);
  const result = {...fields,"@context":"https://schema.org","@type":type};
  return JSON.stringify(result,null,2).replace(/</g,"\\u003c");
}
