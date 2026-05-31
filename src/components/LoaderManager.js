import gsap from 'gsap'

export default class LoaderManager {
    constructor() {
        this.preloader = document.querySelector('#preloader')
        this.counter = document.querySelector('#counter')
        this.progress = 0

        // Disable scrolling during load
        document.body.style.overflow = 'hidden'

        this.init()
    }

    init() {
        const tl = gsap.timeline({
            onComplete: () => {
                // Enable scrolling
                document.body.style.overflow = ''
                // Dispatch event for other components to start
                window.dispatchEvent(new CustomEvent('app:loaded'))
            }
        })

        // Simulate loading progress
        tl.to(this, {
            progress: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
                if (this.counter) {
                    this.counter.textContent = Math.round(this.progress)
                }
            }
        })

        // Reveal animation
        tl.to(this.counter.parentNode, {
            y: -50,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
        })

        tl.to(this.preloader, {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut"
        }, "-=0.2") // Contrast slightly with text fade out
    }
}
