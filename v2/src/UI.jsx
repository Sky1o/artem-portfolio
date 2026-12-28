import React, { useEffect, useRef, useState, useLayoutEffect } from 'react'

export function Arrow({dir='right'}) {
  return <svg className={'arrow '+dir} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M2 16H28M17 5l11 11-11 11" fill="none" stroke="currentColor" strokeWidth="3.6"/>
  </svg>
}

export function Controls({t,move}) {
  return <div className="controls">{[-1,1].map(n=>
    <button key={n} aria-label={n<0?t.prev:t.next} onClick={()=>move(n)}>
      <Arrow dir={n<0?'left':'right'}/>
    </button>)}</div>
}

export function useArrows(move) {
  useEffect(()=>{
    function key(e) {
      if(e.altKey || e.ctrlKey || e.metaKey || e.target.tagName === 'VIDEO' ||
        document.querySelector('dialog[open]')) return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        move(e.key==='ArrowRight'?1:-1)
      }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[move])
}

export function useSwipe(move) {
  const point=useRef(null)
  return {
    onTouchStart(e) {point.current=e.touches.length===1 ? e.touches[0] : null},
    onTouchEnd(e) {
      if(!point.current) return
      const dx=e.changedTouches[0].clientX-point.current.clientX
      const dy=e.changedTouches[0].clientY-point.current.clientY
      point.current=null
      if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx<0?1:-1)
    }
  }
}

export function Fitted({children}) {
  const ref = useRef(null)
  useLayoutEffect(()=>{
    const text=ref.current
    const resize=()=>{
      if (!text.isConnected || !text.parentElement.clientWidth) return
      text.style.fontSize='100px'
      const width=text.getBoundingClientRect().width
      if(width) text.style.fontSize=100*text.parentElement.clientWidth/width+'px'
    }
    const observer=new ResizeObserver(resize)
    observer.observe(text.parentElement)
    document.fonts.ready.then(resize)
    resize()
    return ()=>observer.disconnect()
  },[children])
  return <span className="fit"><span ref={ref}>{children}</span></span>
}

export function Monogram() {
  const canvas=useRef(null)
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    const abort = new AbortController()
    let cleanup
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return
    Promise.all([import('./chrome.js'),fetch('./media/al.bin',{signal:abort.signal}).then(r=>{
      if(!r.ok) throw Error(r.status)
      return r.arrayBuffer()
    })]).then(([module,bytes])=>{
      if(abort.signal.aborted) return
      cleanup=module.mountChrome(canvas.current,bytes)
      setReady(true)
    }).catch(()=>{ if(!abort.signal.aborted) setReady(false) })
    return ()=>{abort.abort();cleanup?.()}
  },[])
  return <span className={'monogram'+(ready?' ready':'')}>
    <img alt="" src="./media/logo.png"/>
    <canvas ref={canvas} aria-hidden="true" onContextLost={()=>setReady(false)}/>
  </span>
}

export function Modal({label,close,children,variant,onKeyDown}) {
  const ref=useRef(null)
  useLayoutEffect(()=>{
    const dialog=ref.current
    dialog.showModal()
    return ()=>dialog.close()
  },[])
  return <dialog ref={ref} aria-label={label} className={variant} onKeyDown={onKeyDown}
    onCancel={e=>{e.preventDefault(); close()}}>
    {children}
  </dialog>
}
