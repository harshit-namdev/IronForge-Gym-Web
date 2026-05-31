import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Stats {
    constructor() {
        this.section = document.querySelector('#stats')
        if (this.section) this.init()
    }

    init() {
        // Number Counters
        const startCount = (el) => {
            const target = parseInt(el.getAttribute('data-target'))

            gsap.to(el, {
                innerText: target,
                duration: 2,
                snap: { innerText: 1 }, // Snap to whole numbers
                ease: "power2.out",
                onUpdate: function () {
                    el.innerText = Math.ceil(this.targets()[0].innerText)
                }
            })
        }

        const counters = document.querySelectorAll('.count-up')
        counters.forEach(counter => {
            ScrollTrigger.create({
                trigger: counter,
                start: "top 85%",
                once: true,
                onEnter: () => startCount(counter)
            })
        })

        // Stagger Labels
        const labels = document.querySelectorAll('.stat-item .text-gym-red')
        gsap.from(labels, {
            scrollTrigger: {
                trigger: this.section,
                start: "top 70%"
            },
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out"
        })
    }
}
