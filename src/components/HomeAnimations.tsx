'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HomeAnimations() {
  useEffect(() => {
    // Cinematic Hero Unveil
    const tl = gsap.timeline()
    
    tl.fromTo(".hero-image-wrapper img",
      { scale: 1.2, filter: 'blur(10px)' },
      { scale: 1, filter: 'blur(0px)', duration: 2.5, ease: "power3.out" }
    )
    .fromTo(".hero-display-text",
      { y: 100, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
      { y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.5, ease: "power4.out", stagger: 0.1 },
      "-=1.5"
    )
    .fromTo(".hero-subtext",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=1"
    )

    // Fade up sections on scroll
    gsap.utils.toArray(".fade-up-section").forEach((section: any) => {
      gsap.fromTo(section,
        { y: 100, opacity: 0 },
        { 
          y: 0, opacity: 1, 
          duration: 1.2, 
          ease: "expo.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          }
        }
      )
    })

    // Horizontal Scroll Section Pinning
    const horizontalContainer = document.querySelector('.horizontal-scroll-container')
    const horizontalWrapper = document.querySelector('.horizontal-scroll-wrapper')
    
    if (horizontalContainer && horizontalWrapper) {
      const getScrollAmount = () => horizontalWrapper.scrollWidth - window.innerWidth + 200

      // We animate the wrapper holding the cards negatively on the x-axis
      gsap.to(horizontalWrapper, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: horizontalContainer,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true
        }
      })
    }

    // Parallax Images
    gsap.utils.toArray(".parallax-img-container").forEach((container: any) => {
      const img = container.querySelector('img')
      if(img) {
        gsap.to(img, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        })
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return null
}
