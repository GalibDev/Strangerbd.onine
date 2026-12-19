import {chromium} from 'playwright-core'
import fs from 'node:fs'
import sharp from 'sharp'
import {url,slugs} from './src/data.js'
const browser=await chromium.launch({channel:'chrome'})
const page=await browser.newPage()
await page.route('**/*',r=>{let path=new URL(r.request().url()).pathname;return r.fulfill({path:'dist'+path+(path.endsWith('/')?'index.html':'')})})
for(let width of [850,375]){
await page.setViewportSize({width,height:800})
for(let b of [0,1])for(let i in slugs){
await page.goto('https://strangerbd.online'+url(b,+i))
await page.evaluate(()=>document.fonts.ready)
if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('link[rel=canonical]').href===location.href))console.log('issue',page.url(),width)
if(!b&&+i<2)await page.screenshot({path:(+i?'guide':'home')+width+'.png',fullPage:true})
}}
await browser.close()
await sharp('home850.png').extract({left:0,top:0,width:850,height:446}).resize(1200,630).png({palette:true}).toFile('public/share.png')
await sharp('home850.png').resize(340).toFile('thumb.png')