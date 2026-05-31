import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

export default class About {
    constructor() {
        this.section = document.querySelector('#about')
        this.image = document.querySelector('#about-image')
        this.imageWrapper = document.querySelector('#about-image-wrapper')
        this.text = document.querySelector('#about-text')

        if (this.section) this.init()
    }

    init() {
        // 1. Image Clip Path Reveal
        gsap.fromTo(this.imageWrapper,
            { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
            {
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: this.section,
                    start: "top 60%",
                }
            }
        )

        // Image Zoom Effect parallel to reveal
        gsap.fromTo(this.image,
            { scale: 1.3 },
            {
                scale: 1,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: this.section,
                    start: "top 60%",
                }
            }
        )

        // 2. Text Stagger
        const splitText = new SplitType(this.text, { types: 'lines' })

        gsap.from(splitText.lines, {
            y: 50,
            opacity: 0,
            rotationX: -20,
            stagger: 0.1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: this.text,
                start: "top 75%",
            }
        })
    }
}
