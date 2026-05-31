import './style.css'
import LoaderManager from './components/LoaderManager.js'
import ScrollManager from './components/ScrollManager.js'
import AnimationManager from './components/AnimationManager.js'
import Hero from './components/Hero.js'
import Marquee from './components/Marquee.js'
import About from './components/About.js'
import Services from './components/Services.js'
import Stats from './components/Stats.js'
import Gallery from './components/Gallery.js'
import Trainers from './components/Trainers.js'
import Footer from './components/Footer.js'
import Transformation from './components/Transformation.js'
import Testimonials from './components/Testimonials.js'
import Navbar from './components/Navbar.js'

// Initialize Managers
const loader = new LoaderManager()
const scroll = new ScrollManager()
const anim = new AnimationManager()

// Initialize Components
const hero = new Hero()
const marquee = new Marquee()
const about = new About()
const services = new Services()
const stats = new Stats()
const gallery = new Gallery()
const trainers = new Trainers()
const footer = new Footer()
const transformation = new Transformation()
const testimonials = new Testimonials()
const navbar = new Navbar()

console.log('App Fully Loaded & Managers Initialized')
