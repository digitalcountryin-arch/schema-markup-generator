import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch();
try {
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:850},acceptDownloads:true});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:8000/");
  await page.locator("#generate").click();
  await page.waitForFunction(()=>document.querySelector("#output").textContent.includes("Organization"));
  const download=page.waitForEvent("download");await page.locator("#save").click();assert.equal((await download).suggestedFilename(),"schema.json");
  await page.locator("#fields").fill("{}");assert.equal(await page.locator("#save").isDisabled(),true);
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.close();
 }
} finally {await browser.close()}
