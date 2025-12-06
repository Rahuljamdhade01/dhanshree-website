import React from 'react'
import { motion } from 'framer-motion'
import About from './About'
import Services from './Services'
// import "./Home.css"

export default function Home(){
  return (
    <motion.section className="max-w-6xl mx-auto p-8" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <div className="grid md:grid-cols-2 gap-10 items-center home-container">
        <></>
        <div>
          <h1 className="text-4xl font-extrabold leading-tight">We build software that moves your business forward</h1>
          <p className="mt-4 text-gray-600">Custom web and mobile applications, cloud-native architectures, and UX that users love. We partner with startups and enterprises.</p>
          <div className="mt-6 flex gap-3">
            <a className="px-5 py-3 bg-accent text-black rounded-md font-medium shadow">Get Started</a>
           
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="bg-white p-4 rounded-lg shadow">Projects<br/><strong className="text-xl">51+</strong></div>
            <div className="bg-white p-4 rounded-lg shadow">Clients<br/><strong className="text-xl">10+</strong></div>
            <div className="bg-white p-4 rounded-lg shadow">Experience<br/><strong className="text-xl">1 yrs</strong></div>
          </div>
        </div>
        <div>
          <div className="bg-gradient-to-tr from-accent/10 to-warm/10 rounded-xl p-6">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=123456789" alt="team" className="rounded-lg shadow-lg w-full object-cover h-72" />
          </div>
        </div>
      </div>

      <section className="mt-12">     
        <h3 className="text-2xl font-semibold">Our Capabilities</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow">Frontend Development<br/><strong>React, Next.js</strong></div>
          <div className="p-6 bg-white rounded-lg shadow">Backend & APIs<br/><strong>Node.js, Express</strong></div>
          <div className="p-6 bg-white rounded-lg shadow">Cloud & DevOps<br/><strong>AWS, Docker</strong></div>
        </div>
      </section>
      <section>
        <div className="flex items-center justify-center bg-blue-500 mt-10 p-4">
        <h1>About us</h1>
</div>

        <About/>

      </section>

                            {/* {Services page} */}
      <section>
        <div className="flex items-center justify-center bg-blue-500 mt-10 p-4">
        <h1>Services</h1>
</div>

        <Services/>
        
      </section>
      
    </motion.section>
  )
}
