// LTR adaptation of OpenUI's react-components Carousel (b9ed7d22a).
// See licenses/OpenUI.txt. Each snap item contains one page of four works.
import React, { useRef, useLayoutEffect, useImperativeHandle } from 'react'

export default function Carousel({ref, initial, onChange, children}) {
  const scrollDivRef = useRef(null)
  const current = useRef(initial)
  useImperativeHandle(ref, () => ({
    scroll(direction) {
      const container = scrollDivRef.current
      const items = Array.from(container.children)
      if (!items.length) return
      const containerRect = container.getBoundingClientRect()
      const visibleIndex = items.findIndex(child =>
        child.getBoundingClientRect().left >= containerRect.left - 1)
      const currentIndex = visibleIndex === -1 ? items.length - 1 : visibleIndex
      const targetIndex = (currentIndex + direction + items.length) % items.length
      container.scrollTo({
        left: items[targetIndex].offsetLeft,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      })
    }
  }), [])
  useLayoutEffect(() => {
    const container = scrollDivRef.current
    const align = () => { container.scrollLeft = container.children[current.current].offsetLeft }
    const handleScroll = () => {
      current.current = Math.max(0, Math.min(container.children.length-1,
        Math.round(container.scrollLeft / container.clientWidth)))
      onChange(current.current)
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(container)
    container.addEventListener('scroll',handleScroll)
    return () => {
      observer.disconnect()
      container.removeEventListener('scroll',handleScroll)
    }
  },[onChange])
  return <div ref={scrollDivRef} className="carousel">{children}</div>
}
