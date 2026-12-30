import React, { useState, useRef } from 'react'
import { number, cycle, total } from './content'
import { Arrow, Modal, Controls, useSwipe, Monogram } from './UI'

function Viewer({images,initial,t,close}) {
  const [i,setI]=useState(initial)
  const move=n=>setI(old=>cycle(old+n,images.length))
  const swipe=useSwipe(move)
  function key(e) {
    if(e.key==='ArrowRight') move(1)
    if(e.key==='ArrowLeft') move(-1)
  }
  return <Modal label={t.expand} close={close} variant="viewer" onKeyDown={key}>
    <button className="plus close" aria-label={t.close} onClick={close}/>
    <div {...swipe} onClick={close}>
      <img key={i} src={images[i].src} alt={images[i].alt}/>
    </div>
    <footer className="foot">
      <span>{number(i+1)} / {number(images.length)}</span>
      {images.length>1 && <Controls move={move} t={t}/>}
    </footer>
  </Modal>
}

function Film({p,t}) {
  const ref=useRef(null)
  const [started,setStarted]=useState(false)
  const [error,setError]=useState(false)
  function play(){
    setStarted(true)
    ref.current.play().catch(()=>setError(true))
  }
  return <div className="film">
    <video src={p.video.src} poster={p.video.poster} ref={ref} controls={started}
      aria-label={p.video.label} playsInline preload="none" onEnded={()=>setStarted(false)}/>
    {!started && <button className="poster" onClick={play} aria-label={t.play}>
      <img src={p.poster} alt={p.video.label}/><span className="glass"><i/></span>
    </button>}
    {error && <a className="videoLink" href={p.video.src}>{t.play} ↗</a>}
  </div>
}

export default function Project({p,t,works}) {
  const [active,setActive]=useState(null)
  const next=works[cycle(p.i+1)]
  const images=[p.cover,...p.galleries.flatMap(g=>g.images),p.nodes].filter(Boolean)
    .filter((img,i,all)=>all.findIndex(item=>item.src===img.src)===i)
  const open=img=>setActive(images.findIndex(item=>item.src===img.src))
  const thumb=img=><button key={img.src} className="thumb" onClick={()=>open(img)} aria-label={t.expand+' — '+img.alt}>
    <img loading="lazy" src={img.src} alt={img.alt}/><Arrow dir="upRight"/>
  </button>
  return <main className={'project work-'+p.slug}>
    <section className="projectFold">
      <div className="heading">
        <h1 style={{'--letters':p.title.length}}>{p.title}</h1>
        <span>{p.role}<br/>{p.app}</span>
      </div>
      {p.video ? <Film p={p} t={t}/> :
        <button className="still" onClick={()=>open(p.cover)} aria-label={t.expand}>
          {p.i===0?<Monogram/>:<img src={p.cover.src} alt={p.cover.alt}/>}
          <Arrow dir="upRight"/>
        </button>}
      <nav className="foot">
        <a href="#/works"><Arrow dir="left"/> {t.all}</a>
        <a href="#details" title={t.details} onClick={e=>{
          e.preventDefault()
          document.getElementById('details').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
        }}>{number(p.i+1)} / {number(total)} <Arrow dir="down"/></a>
        <a href={next.url}>{next.title} <Arrow/></a>
      </nav>
    </section>
    <section className="details" id="details">
      <div className="description">
        <h2>{p.subtitle}</h2><div>{p.description.map(line=><p key={line}>{line}</p>)}</div>
      </div>
      {p.galleries.map(group=><section className="collection" key={group.title}>
        <h3>{group.title}</h3>
        <div className="thumbs">{group.images.map(thumb)}</div>
      </section>)}
      {p.nodes && <section className="collection">
        <div className="description"><h3>Geometry Nodes</h3><p>{p.nodes.description}</p></div>
        {thumb(p.nodes)}
      </section>}
    </section>
    <footer className="foot"><a href="#/works"><Arrow dir="left"/> {t.all}</a><a href={next.url}>{next.title} <Arrow/></a></footer>
    {active!==null && <Viewer t={t} initial={active} images={images} close={()=>setActive(null)}/>}
  </main>
}
