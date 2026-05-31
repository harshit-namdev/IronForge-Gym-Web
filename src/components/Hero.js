import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

export default class Hero {
    constructor() {
        this.section = document.querySelector('#hero')
        this.bg = document.querySelector('#hero-bg')
        this.title = document.querySelector('#hero-title')
        this.subtitle = document.querySelector('#hero-subtitle')
        this.cta = document.querySelector('#hero-cta')

        // Wait for app load to start heavy animations
        window.addEventListener('app:loaded', () => this.init())
    }

    init() {
        // 1. Parallax Background
        gsap.to(this.bg, {
            scrollTrigger: {
                trigger: this.section,
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            yPercent: 30, // Move image slower than scroll to create depth
            scale: 1.2
        })

        // 2. Text Reveal (Split Type)
        const splitTitle = new SplitType(this.title, { types: 'chars' })

        const tl = gsap.timeline({ delay: 0.5 })

        tl.to(this.title, { opacity: 1, duration: 0.1 }) // Make visible before animating
            .from(splitTitle.chars, {
                y: 100,
                opacity: 0,
                rotateX: -90,
                stagger: 0.05,
                duration: 1,
                ease: "back.out(1.7)"
            })
            .to(this.subtitle, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.5")
            .to(this.cta, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "elastic.out(1, 0.5)"
            }, "-=0.6")

        // 3. Magnetic Button Effect
        const btn = this.cta.querySelector('button')

        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect()
            const x = e.clientX - rect.left - rect.width / 2
            const y = e.clientY - rect.top - rect.height / 2

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3
            })

            // Also move text slightly more for depth
            gsap.to(btn.querySelector('span'), {
                x: x * 0.1,
                y: y * 0.1,
                duration: 0.3
            })
        })

        btn.addEventListener('mouseleave', () => {
            gsap.to([btn, btn.querySelector('span')], {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            })
        })
    }
}
