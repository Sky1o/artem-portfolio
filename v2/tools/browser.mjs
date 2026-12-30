import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { mkdirSync, existsSync } from 'node:fs'

mkdirSync('.qa',{recursive:true})
const server=await preview({base:'/artem-portfolio/',preview:{host:'127.0.0.1',port:4267,open:false}})
const url=server.resolvedUrls.local[0]
const browser=await chromium.launch({
  executablePath:process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium'].find(existsSync),
  args:['--enable-unsafe-swiftshader']
})
try {
 const logoPage=await browser.newPage({viewport:{width:1875,height:950}})
 await logoPage.goto(url+'#/darbai')
 await logoPage.locator('.languages button:last-child').click()
 await logoPage.locator('.tile').first().click()
 const still=logoPage.locator('.work-logo-projektas .still')
 await still.waitFor()
 for(const [width,height,reducedMotion] of [[1875,950,'no-preference'],[1366,768,'reduce'],[390,844,'no-preference']]){
   await logoPage.emulateMedia({reducedMotion})
   await logoPage.setViewportSize({width,height})
   if(width!==1875) await logoPage.reload()
   const selector=reducedMotion==='reduce'?'.monogram img':'.monogram.ready canvas'
   const logo=still.locator(selector)
   await logo.waitFor({state:'attached'})
   await logoPage.waitForTimeout(800)
   const area=await still.boundingBox()
   const box=await logo.boundingBox()
   console.log('Logo',width,reducedMotion,area,box)
   await logoPage.screenshot({path:'.qa/logo-'+width+'.png'})
   assert(box && box.width>Math.min(area.width,area.height)*.7 && box.height>area.height*.7,'Logo is too small')
   assert(Math.abs(box.y+box.height/2-area.y-area.height/2)<3,'Logo is off centre')
   await still.click()
   await logoPage.locator('.viewer img').waitFor()
   await logoPage.keyboard.press('Escape')
 }
 await logoPage.close()
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 page.setDefaultTimeout(6000)
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
 page.on('console',m=>{if(m.type()==='error') console.error(m.text().slice(0,600))})
 const click=selector=>page.locator(selector).first().click()
 const wait=async()=>{await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(720)}
 async function check(name,shot=false){
   await wait()
   const dimensions=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,document.documentElement.scrollHeight])
   console.log(name,...dimensions)
   if(shot) await page.screenshot({path:'.qa/'+name+'.png'})
   assert(dimensions[1]<=dimensions[0]+1,name+' horizontal overflow')
 }
 await page.goto(url)
 await page.waitForSelector('.monogram')
 await check('home',true)
 console.log('WebGL',await page.locator('.ready').count())
 await page.mouse.move(1400,130)
 await check('rotate',true)
 await click('.controls button:last-child')
 await page.waitForSelector('.work-y2k')
 assert.equal(await page.locator('.feature').getAttribute('href'),'#/works/y2k')
 await click('.home .foot a')
 await page.waitForFunction(()=>!document.documentElement.classList.contains('to-works'))
 await check('works',true)
 await page.hover('.work-samurajai.preview')
 await page.waitForSelector('video.visible')
 assert.equal(await page.locator('.grid .tile:nth-child(2)').first().getAttribute('href'),'#/works/y2k')
 await click('.tile[href="#/works/samurajai"]')
 await check('case',true)
 await click('.poster')
 await page.waitForFunction(()=>document.querySelector('video')?.currentTime>0)
 await click('.thumb')
 await page.waitForSelector('.viewer[open]')
 await page.keyboard.press('ArrowRight')
 await page.keyboard.press('Escape')
 await click('header .plus')
 await check('menu',true)
 await click('.menu .close')
 await page.waitForSelector('dialog.menu',{state:'detached'})
 await click('header .plus')
 await click('dialog nav a:nth-child(2)')
 await page.waitForSelector('.grid')
 await page.waitForSelector('dialog.menu',{state:'detached'})
 await page.waitForSelector('main.works:focus')
 await click('.works .controls button:last-child')
 await check('more',true)
 assert.match(await page.locator('.works .foot').innerText(),/05/)
 await click('.toggle button:last-child')
 assert.equal(await page.locator('.indexList a').count(),9)
 await click('.languages button:last-child')
 await check('list-lt',true)
 await click('.contact')
 await check('contact',true)
 await click('.brand')
 await click('.languages button:first-child')
 await page.setViewportSize({width:390,height:844})
 await check('phone',true)
 await click('.controls button:last-child')
 await check('phoneSlide',true)
 await click('.home .foot a')
 await check('phoneWorks',true)
 await click('.toggle button:first-child')
 await check('phoneGrid',true)
 await click('header .plus')
 await click('dialog nav a:nth-child(3)')
 await check('about',true)
 await click('.contact')
 await check('phoneContact',true)
 await page.evaluate(()=>{location.hash='/works'})
 await page.waitForSelector('.tile')
 const links=await page.locator('.tile').evaluateAll(nodes=>nodes.map(a=>a.href))
 assert.equal(links.length,9)
 assert.ok(links.includes(url+'#/works/y2k'))
 for(const [i,link] of links.entries()){
   await page.goto(link)
   await page.waitForSelector('.projectFold')
   await check('phoneProject'+i,i===1)
   await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
   await page.waitForTimeout(100)
 }
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:320,height:640})
 await click('.languages button:last-child')
 await page.goto(url+'#/')
 await check('small-lt',true)
 await click('.home .foot a')
 await check('small-grid-lt',true)
 await click('.contact')
 await check('small-contact-lt',true)
 for(const [i,link] of links.entries()){
   await page.goto(link)
   await page.waitForSelector('.projectFold')
   await check('lt'+i,i===0)
 }
 await page.setViewportSize({width:768,height:1024})
 await page.goto(url+'#/')
 await check('tablet',true)
 await page.setViewportSize({width:1366,height:768})
 await page.goto(url+'#/works')
 await check('laptop',true)
 await page.goto(links[0])
 await check('logoPage',true)
 for (const i of [3,6]) {
   await page.goto(links[i])
   await click('.poster')
   await page.waitForFunction(()=>document.querySelector('video')?.currentTime>0)
 }
 for (const code of ['EN','LT']) {
   const pdf=await page.request.get(url+'Artem_Lobkov_CV_'+code+'.pdf')
   assert.equal((await pdf.body()).subarray(0,4).toString(),'%PDF')
 }
 await page.setViewportSize({width:390,height:844})
 await click('.brand')
 await check('reduced-logo',true)
 await click('header .plus')
 await check('phoneMenu',true)
 await page.keyboard.press('Escape')
 await page.reload()
 await page.waitForSelector('html[lang=lt]')
 for (const [hash, selector] of [
   ['#/darbai/momentum','.project.work-momentum'],
   ['#/apie','.bio'],
   ['#/susisiekime','.address a[href^="mailto:"]']
 ]){
   await page.goto(url+hash)
   await page.waitForSelector(selector)
 }
 await page.goto(url+'#/works/y2k')
 await page.waitForSelector('.project h1:text-is("Y2K")')
 for (const [lang,heading,role] of [
   ['lt','Stilizuotas 3D autoportretas','Personažo dizainas'],
   ['en','Stylised 3D Self-Portrait','Character design']
 ]) {
   await click('.languages button[lang="'+lang+'"]')
   assert.equal(await page.locator('.description h2').textContent(),heading)
   assert.ok((await page.locator('.projectFold .heading span').textContent()).includes(role))
   assert.equal(await page.locator('.thumb').count(),3)
   await click('.still')
   for(const name of ['portrait','angles','wire','process']){
     await page.locator('.viewer img[src$="y2k-'+name+'.webp"]').evaluate(img=>img.decode())
     await page.keyboard.press('ArrowRight')
   }
   await page.keyboard.press('Escape')
 }
 await click('.projectFold .foot a')
 await page.waitForSelector('.works')
 assert.match(await page.locator('.works .foot').innerText(),/01 – 04 \/ 09/)
 await click('.works .controls button:last-child')
 await page.waitForFunction(()=>document.querySelector('.works .foot').innerText.includes('05 – 08 / 09'))
 await click('.works .controls button:last-child')
 await page.waitForFunction(()=>document.querySelector('.works .foot').innerText.includes('09 / 09'))
 await click('.grid:last-child .tile')
 await page.waitForSelector('.project.work-kiti-projektai')
 assert.deepEqual(errors,[])
 console.log('Browser checks passed')
} finally {
 await browser.close()
 await server.close()
}
