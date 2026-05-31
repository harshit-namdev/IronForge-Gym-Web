import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Gallery {
    constructor() {
        this.section = document.querySelector('#gallery')
        if (this.section) this.init()
    }

    init() {
        // Batch Reveal
        ScrollTrigger.batch('.gallery-item', {
            onEnter: batch => gsap.from(batch, {
                y: 100,
                opacity: 0,
                scale: 0.9,
                stagger: 0.15,
                duration: 1,
                ease: "power3.out",
                overwrite: true
            }),
            start: "top 85%",
        })
    }
}
