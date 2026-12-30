import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { localize, email, socials, pageSize } from './content'
import { Arrow, Fitted, Modal, Monogram } from './UI'
import { Home, Works } from './Gallery'
import Project from './Project'
import '@fontsource-variable/inter-tight'
import './style.css'

const pages = ['home','works','about','contact']
const paths = ['#/','#/works','#/about','#/contact']
const languageKey = 'al-portfolio-v2-lang'

// Keep links shared from the first GitHub Pages version working.
function currentPath() {
  const hash = location.hash.split('?')[0].replace(/\/$/, '')
  if (!hash || hash === '#') return '#/'
  if (hash === '#/apie') return '#/about'
  if (hash === '#/susisiekime') return '#/contact'
  return hash.replace(/^#\/darbai(?=\/|$)/, '#/works')
}

function Header({lang,t,setLang,open,setOpen,reset}) {
  return <header>
    <a className="brand" href="#/" aria-label={t.home} onClick={reset}>AL.</a>
    <div className="role">{t.artist}<br/>{t.designer}</div>
    <button className="plus" onClick={()=>setOpen(true)} aria-label={t.menu} aria-expanded={open}/>
    <div className="languages">
      <button lang="en" aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button>
      <span>/</span>
      <button lang="lt" aria-pressed={lang==='lt'} onClick={()=>setLang('lt')}>LT</button>
    </div>
    <a className="contact" href="#/contact">{t.contact} <Arrow dir="upRight"/></a>
  </header>
}

function Menu({t,close}) {
  const panel=useRef(null)
  useLayoutEffect(()=>{
    // Commit the offscreen position before starting the staggered entrance.
    panel.current.getBoundingClientRect()
    panel.current.classList.add('shown')
  },[])
  async function exit(){
    const node=panel.current
    if(!node.classList.contains('shown')) return
    node.classList.remove('shown')
    const motion=node.getAnimations().find(a=>a.transitionProperty==='transform')
    if(motion) await motion.finished.catch(()=>{})
    if(node.isConnected) close()
  }
  return <Modal label={t.menu} close={exit} variant="menu">
    <div ref={panel}>
      <button className="plus close" aria-label={t.close} onClick={exit}/>
      <nav>{pages.map((key,i)=>
        <a key={key} href={paths[i]} onClick={exit} style={{'--row':i,'--reverse':pages.length-1-i}}>
          <span>{t[key]}</span>
        </a>)}</nav>
      <footer className="foot"><span>Vilnius, LT</span><a href={'mailto:'+email}>{email} <Arrow dir="upRight"/></a></footer>
    </div>
  </Modal>
}

function Information({t,lang,contact}) {
  const [copied,setCopied]=useState(false)
  const cv='./Artem_Lobkov_CV_'+lang.toUpperCase()+'.pdf'
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(()=>setCopied(false),2400)
    } catch {location.href='mailto:'+email}
  }
  return <main className="info">
    <h1>{contact?t.contact:t.about}</h1>
    {contact?<div className="address">
      <a href={'mailto:'+email}><Fitted>{email}</Fitted></a>
      <button onClick={copy} aria-live="polite">{copied?t.copied:t.copy} {copied?'✓':'⧉'}</button>
    </div>:<div className="bio">
      <Monogram/>
      <div>{t.bio.map(text=><p key={text}>{text}</p>)}
      <h3>{t.tools}</h3>
      <p>Blender, Unity, Adobe Illustrator</p></div>
    </div>}
    <footer className="foot">
      {contact?Object.entries(socials).map(([name,url])=>
        <a key={name} href={url} target="_blank" rel="noreferrer">{name} <Arrow dir="upRight"/></a>):
        <a href="#/works">{t.selected} <Arrow/></a>}
      <a href={cv} download>{t.cv} <Arrow dir="down"/></a>
    </footer>
  </main>
}

function App(){
  const [lang,setLang]=useState(()=>localStorage.getItem(languageKey)==='lt'?'lt':'en')
  const [path,setPath]=useState(currentPath)
  const [open,setOpen]=useState(false)
  const [slide,setSlide]=useState(0)
  const [page,setPage]=useState(0)
  const [list,setList]=useState(false)
  const content=useMemo(()=>localize(lang),[lang])
  const {works,t}=content
  const p=works.find(work=>work.url===path)
  const route=pages[paths.indexOf(path)] || 'home'
  useEffect(()=>{
    localStorage.setItem(languageKey,lang)
    document.documentElement.lang=lang
    document.title=(p?.title || (route==='home' ? t.artist : t[route]))+' — Artem Lobkov'
  },[lang,p,route,t])
  useEffect(()=>{
    history.scrollRestoration='manual'
    let activeTransition
    function navigate(){
      const menu=document.querySelector('dialog.menu[open]')
      const target=currentPath()
      const toWorks=document.querySelector('main.home') && target==='#/works'
      const toHome=document.querySelector('main.works') && target==='#/'
      const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
      const root=document.documentElement
      activeTransition?.skipTransition()
      root.classList.remove('to-works','to-home')
      const focusMain=()=>{
        const main=document.querySelector('main')
        main.setAttribute('tabindex','-1')
        main.focus({preventScroll:true})
      }
      const update=()=>{
        flushSync(()=>{ setPath(currentPath()) })
        window.scrollTo(0,0)
        if(!menu) focusMain()
      }
      if(menu){
        menu.addEventListener('close',focusMain,{once:true})
        if(menu.querySelector('.shown')) menu.querySelector('.close').click()
        update()
        return
      }
      if(reduce) return update()
      if(!document.startViewTransition) {
        update()
        return
      }
      if(toWorks) root.classList.add('to-works')
      if(toHome) root.classList.add('to-home')
      const transition=document.startViewTransition(update)
      activeTransition=transition
      transition.finished.finally(()=>{
        if(activeTransition===transition){
          root.classList.remove('to-works','to-home')
          activeTransition=null
        }
      })
    }
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange',navigate)
  },[])
  useEffect(()=>{
    if(p) setPage(Math.floor(p.i/pageSize))
  },[p])
  return <>
    <Header {...content} setLang={setLang} open={open} setOpen={setOpen} reset={()=>setSlide(0)}/>
    {open && <Menu t={t} close={()=>setOpen(false)}/>}
    {p?<Project {...content} key={p.slug} p={p}/>:
      route==='works'?<Works {...content} {...{list,setList,page,setPage}}/>:
      route==='home'?<Home {...content} {...{slide,setSlide}}/>:
      <Information key={route} {...content} contact={route==='contact'}/>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
