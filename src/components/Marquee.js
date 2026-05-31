import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Marquee {
    constructor() {
        this.container = document.querySelector('#marquee-inner')
        if (!this.container) return

        this.init()
    }

    init() {
        // Clone content for seamless loop
        const content = this.container.innerHTML
        this.container.innerHTML = content + content + content // Clone multiple times to fill width

        // Infinite Scroll
        const totalWidth = this.container.scrollWidth / 3 // Since we cloned 3 times

        gsap.set(this.container, { x: 0 })

        const animation = gsap.to(this.container, {
            x: -totalWidth,
            repeat: -1,
            duration: 20,
            ease: "none",
        })

        // Reverse on scroll up (Optional advanced touch)
        /* 
        let lastScrollY = window.scrollY
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY
            const direction = currentScrollY > lastScrollY ? 1 : -1
            gsap.to(animation, { timeScale: direction, duration: 0.5 })
            lastScrollY = currentScrollY
        })
        */
    }
}
