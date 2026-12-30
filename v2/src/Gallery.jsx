import React, { useRef, useState } from 'react'
import { cycle, total, number, pageSize } from './content'
import { Arrow, Controls, Fitted, Monogram, useArrows, useSwipe } from './UI'
import Carousel from './Carousel'

function Preview({p, large=false}) {
  const video=useRef(null)
  const [playing,setPlaying]=useState(false)
  const alt=p.video?.label ?? p.cover.alt
  function enter() {
    if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)
      video.current?.play().catch(()=>{})
  }
  function exit() {
    video.current?.pause()
    setPlaying(false)
  }
  return <span className={'preview work-'+p.slug+(large?' large':'')}
    onPointerEnter={enter} onPointerLeave={exit}>
    <img alt={alt} src={p.poster} draggable="false"/>
    {p.video && <video ref={video} className={playing?'visible':''} playsInline muted loop
      aria-hidden="true" preload="none" src={p.video.src} onPlaying={()=>setPlaying(true)} />}
  </span>
}

export function Home({works,t,slide,setSlide}) {
  const p=works[slide]
  const move=n=>setSlide(i=>cycle(i+n))
  useArrows(move)
  const swipe=useSwipe(move)
  return <main className="home">
    <section className="hero" {...swipe}>
      <a className="heroCaption" href={p.url} aria-live="polite">
        {number(slide+1)} / {number(total)}<br/>{p.title}
      </a>
      <a key={slide} className="feature" href={p.url} aria-label={p.title}>
        {slide===0?<Monogram/>:<Preview p={p} large/>}
      </a>
      <Controls t={t} move={move}/>
    </section>
    <h1 className="name" aria-label="Artem Lobkov">
      <span className="wideName"><Fitted>Artem Lobkov</Fitted></span>
      <span className="narrowName"><Fitted>Artem</Fitted><Fitted>Lobkov</Fitted></span>
    </h1>
    <footer className="foot">
      <span>Vilnius, LT</span>
      <a href="#/works">{t.selected} <Arrow dir="down"/></a>
      <a href="#/about">{t.about} <Arrow dir="upRight"/></a>
    </footer>
  </main>
}

function Tile({p}) {
  return <a className="tile" href={p.url}>
    <Preview p={p}/>
    <span className="caption"><span>{number(p.i+1)}</span> {p.title} <Arrow dir="upRight"/></span>
  </a>
}

export function Works({works,t,page,setPage,list,setList}) {
  const carousel=useRef(null)
  const startIndex=page*pageSize
  const endIndex=Math.min(startIndex+pageSize,total)
  const move=direction=>carousel.current?.scroll(direction)
  useArrows(move)
  return <main className="works">
    <div className="heading">
      <h1>{t.works}<sup>({number(total)})</sup></h1>
      <div className="toggle">
        <button aria-pressed={!list} onClick={()=>setList(false)}>{t.grid}</button>
        <span> / </span>
        <button aria-pressed={list} onClick={()=>setList(true)}>{t.list}</button>
      </div>
    </div>
    {list ? <div className="indexList">
      {works.map(p=><a href={p.url} key={p.slug}>
        <span>{number(p.i+1)}</span><strong>{p.title}</strong>
        <img src={p.poster} alt=""/><span>{p.role}</span><Arrow dir="upRight"/>
      </a>)}
    </div> : <>
      <Carousel ref={carousel} initial={page} onChange={setPage}>
        {Array.from({length:Math.ceil(total/pageSize)},(_,i)=>i*pageSize).map(start=><div key={start} className="grid">
          {works.slice(start,start+pageSize).map(p=><Tile key={p.slug} p={p}/>)}
        </div>)}
      </Carousel>
      <footer className="foot">
        <span aria-live="polite">{number(startIndex+1)}{endIndex>startIndex+1 && ' – '+number(endIndex)} / {number(total)}</span>
        <Controls t={t} move={move}/>
      </footer>
    </>}
  </main>
}
