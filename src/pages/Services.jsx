import React from 'react'
import { motion } from 'framer-motion'

const ServiceCard = ({title, desc}) => (
  <div className="bg-white p-6 rounded-lg shadow">
    <h5 className="font-semibold">{title}</h5>
    <p className="text-sm text-gray-600 mt-2">{desc}</p>
    <a className="mt-4 inline-block text-accent font-medium">Learn more →</a>
  </div>
)

export default function Services(){
  return (
    <motion.section className="max-w-6xl mx-auto p-8" initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{opacity:0}}>
      <h2 className="text-3xl font-bold">Services</h2>
      <p className="text-gray-600 mt-2">We offer end-to-end product development services.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <ServiceCard title="Product Design" desc="UX research, UI design, prototyping." />
        <ServiceCard title="Website Design And Devlopment" desc="React, React Native, Next.js, performance-first apps." />
        <ServiceCard title=" Mobile Apps" desc="Android Java" />
        <ServiceCard title=" Database Manegment" desc="MongoDB ,SQL ,MYSql" />
        <ServiceCard title="Cloud & DevOps" desc="AWS architecture, CI/CD pipelines, containerization." />
      </div>

      <section className="mt-10 bg-gradient-to-r from-accent/5 to-warm/5 p-6 rounded-lg">
        <h3 className="text-xl font-semibold">Custom Solution — Built for you</h3>
        <p className="mt-2 text-gray-600">Tell us about your project and we’ll propose a roadmap, timeline, and cost estimate.</p>
        <div className="mt-4">
          <a className="px-4 py-2 bg-accent text-white rounded-md">Contact Sales</a>
        </div>
      </section>
    </motion.section>
  )
}