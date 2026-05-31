import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Services {
    constructor() {
        this.section = document.querySelector('#services')
        this.container = document.querySelector('#services-container')

        if (this.section && this.container) {
            // Wait for images to load or timeout, then init
            // But since we are using high quality placeholders, we can just init
            // For production, maybe wait for load.
            this.init()
        }
    }

    init() {
        const scrollWidth = this.container.scrollWidth
        const viewportWidth = window.innerWidth

        gsap.to(this.container, {
            x: () => -(scrollWidth - viewportWidth + 100), // Scroll full width + subtle padding
            ease: "none",
            scrollTrigger: {
                trigger: this.section,
                pin: true,
                scrub: 1,
                end: () => "+=" + this.container.scrollWidth, // The scroll length matches the width
                invalidateOnRefresh: true,
            }
        })

        // Card Entrance Animations
        const cards = document.querySelectorAll('.service-card')
        cards.forEach((card, index) => {
            gsap.from(card, {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: this.section,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.1
            })
        })
    }
}
