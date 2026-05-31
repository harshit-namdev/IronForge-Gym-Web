import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Transformation {
    constructor() {
        this.section = document.querySelector('#transformation')
        this.slider = document.querySelector('.comparison-slider')
        if (this.section && this.slider) this.init()
    }

    init() {
        gsap.to(this.slider, {
            width: "100%", // Reveal 'After' image fully
            ease: "none",
            scrollTrigger: {
                trigger: this.section,
                start: "top center",
                end: "bottom center",
                scrub: true
            }
        })
    }
}
