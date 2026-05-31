import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

export default class AnimationManager {
    constructor() {
        gsap.registerPlugin(ScrollTrigger)

        // Custom Cursor Logic
        const cursorDot = document.querySelector('.cursor-dot')
        const cursorOutline = document.querySelector('.cursor-outline')

        if (cursorDot && cursorOutline) {
            // Center them initially using GSAP
            gsap.set([cursorDot, cursorOutline], { xPercent: -50, yPercent: -50, opacity: 1 })

            window.addEventListener('mousemove', (e) => {
                const { clientX, clientY } = e

                // Dot follows exactly
                gsap.to(cursorDot, {
                    x: clientX,
                    y: clientY,
                    duration: 0,
                    overwrite: true
                })

                // Outline follows with delay
                gsap.to(cursorOutline, {
                    x: clientX,
                    y: clientY,
                    duration: 0.15,
                    ease: "power2.out",
                    overwrite: true
                })
            })
        }
    }

    // Helper to split text and animate lines/words/chars
    animateText(selector, type = 'chars', vars = {}) {
        const elements = document.querySelectorAll(selector)

        elements.forEach(el => {
            const text = new SplitType(el, { types: 'lines, words, chars' })

            let target = text.chars
            if (type === 'words') target = text.words
            if (type === 'lines') target = text.lines

            gsap.from(target, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                rotationX: -45,
                stagger: 0.05,
                duration: 1,
                ease: "power3.out",
                ...vars
            })
        })
    }

    // Helper for batch reveals
    revealBatch(selector, vars = {}) {
        ScrollTrigger.batch(selector, {
            onEnter: batch => gsap.to(batch, {
                opacity: 1,
                y: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: "power3.out",
                overwrite: true,
                ...vars
            }),
            start: "top 85%",
        })
    }
}
