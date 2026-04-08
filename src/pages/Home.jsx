import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Resume from '../components/Resume'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Service from '../components/Service'
import Portfolio from '../components/Portfolio'
import Testimonial from '../components/Testimonial'

import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init();

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Skills />
                <Resume />
                <Service />
                <Portfolio />
                <Testimonial />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default Home
