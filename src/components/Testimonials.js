import gsap from 'gsap'

export default class Testimonials {
    constructor() {
        this.container = document.querySelector('.testimonials-track')
        if (this.container) this.init()
    }

    init() {
        const items = this.container.children
        const totalWidth = items.length * 100 // assuming 100% width per item

        // Clone for infinite loop
        this.container.innerHTML += this.container.innerHTML

        gsap.to(this.container, {
            xPercent: -50,
            duration: 20,
            ease: "none",
            repeat: -1
        })
    }
}
