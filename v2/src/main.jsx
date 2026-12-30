import React, { useEffect, useMemo, useRef, useState } from 'react'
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
  const exit=()=>{
    if(panel.current.classList.contains('leaving')) return
    panel.current.classList.add('leaving')
    setTimeout(close,matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280)
  }
  return <Modal label={t.menu} close={exit} variant="menu">
    <div ref={panel}>
      <button className="plus close" aria-label={t.close} onClick={exit}/>
      <nav>{pages.map((key,i)=>
        <a key={key} href={paths[i]} onClick={exit}>{t[key]}</a>)}</nav>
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
    function navigate(){
      const update=()=>{
        flushSync(()=>{ setOpen(false); setPath(currentPath()) })
        window.scrollTo(0,0)
        document.querySelector('main')?.setAttribute('tabindex','-1')
        document.querySelector('main')?.focus({preventScroll:true})
      }
      if(document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        document.startViewTransition(update)
      else update()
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
