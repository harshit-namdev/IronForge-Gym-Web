import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class Trainers {
    constructor() {
        this.section = document.querySelector('#trainers')
        if (this.section) this.init()
    }

    init() {
        // Card Entrance
        const cards = document.querySelectorAll('.trainer-card')
        cards.forEach((card, index) => {
            const direction = index % 2 === 0 ? -100 : 100

            gsap.from(card, {
                x: direction,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%"
                }
            })
        })
    }
}
