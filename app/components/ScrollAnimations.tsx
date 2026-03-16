"use client"

import { useEffect } from "react"

const ScrollAnimations = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible")
            // Also animate stagger children
            const children = entry.target.querySelectorAll(
              ".scroll-fade-up, .scroll-fade-left, .scroll-fade-right, .scroll-fade-in, .scroll-scale"
            )
            children.forEach((child) => {
              child.classList.add("scroll-visible")
            })
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    )

    const elements = document.querySelectorAll(
      ".scroll-fade-up, .scroll-fade-left, .scroll-fade-right, .scroll-fade-in, .scroll-scale"
    )
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return null
}

export default ScrollAnimations
