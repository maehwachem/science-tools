// Requires playwright and Chromium. Optional: LAB_CHROMIUM_EXECUTABLE=/path/to/chromium.
// Use a real pointer: DOM dispatchEvent cannot detect an SVG cue covering the TARE button.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.LAB_CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 try{
  const page=await browser.newPage();await page.goto('file://'+path.resolve(__dirname,'../index.html'));
  await page.locator('[data-chapter="usage"]').first().click();
  await page.locator('[data-mode="practice"]').click();
  await page.locator('[data-practice-action="dish"]').click();
  await page.locator('[data-practice-action="settle"]').click();
  await page.locator('[data-balance-tare]').click();
  assert((await page.locator('.scene-caption').textContent()).includes('제외됨'));
  await page.waitForFunction(()=>document.querySelector('.practice-drawing').textContent.includes('0.00'));
  console.log('PASS real pointer reaches TARE during SVG animation and display becomes 0.00 g');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
