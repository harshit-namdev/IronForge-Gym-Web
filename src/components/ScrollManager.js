import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class ScrollManager {
    constructor() {
        this.lenis = null
        this.init()
    }

    init() {
        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        })

        // Integrate with GSAP ScrollTrigger
        this.lenis.on('scroll', ScrollTrigger.update)

        gsap.ticker.add((time) => {
            this.lenis.raf(time * 1000)
        })

        gsap.ticker.lagSmoothing(0)

        // Expose lenis instance globally if needed for other components
        window.lenis = this.lenis
    }

    stop() {
        this.lenis.stop()
    }

    start() {
        this.lenis.start()
    }
}
