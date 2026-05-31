import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Footer {
    constructor() {
        this.footer = document.querySelector('footer')
        if (this.footer) this.init()
    }

    init() {
        // Footer Content Reveal
        gsap.from('.footer-content > *', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: this.footer,
                start: "top 90%"
            }
        })
    }
}
