import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Navbar {
    constructor() {
        this.nav = document.querySelector('#main-nav')
        if (this.nav) this.init()
    }

    init() {
        // Hidden by default (moved up)
        gsap.set(this.nav, { yPercent: -100 })

        // Show navbar when Hero section leaves the viewport (or slightly before)
        const hero = document.querySelector('#hero')

        ScrollTrigger.create({
            trigger: hero,
            start: "bottom top+=100", // When bottom of hero passes top of screen (with 100px buffer)
            onLeave: () => {
                gsap.to(this.nav, { yPercent: 0, duration: 0.5, ease: "power2.out", overwrite: true })
            },
            onEnterBack: () => {
                gsap.to(this.nav, { yPercent: -100, duration: 0.5, ease: "power2.out", overwrite: true })
            }
        })

        // Smooth scroll to links
        const links = this.nav.querySelectorAll('a')
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault()
                const targetId = link.getAttribute('href')
                const target = document.querySelector(targetId)
                if (target && window.lenis) {
                    window.lenis.scrollTo(target)
                }
            })
        })
    }
}
