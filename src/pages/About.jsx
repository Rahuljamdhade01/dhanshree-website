import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <motion.section className="max-w-5xl mx-auto p-8" initial={{x:50, opacity:0}} animate={{x:0, opacity:1}} exit={{opacity:0}}>
      <h2 className="text-3xl font-bold">Dhanashree Technologies</h2>
      <p className="mt-4 text-gray-600">We are a team of engineers, designers and product thinkers building modern applications. We focus on quality, speed, and a delightful user experience.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h4 className="font-semibold">Mission</h4>
          <p className="mt-2 text-sm text-gray-600">Deliver sustainable software solutions that help businesses grow.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h4 className="font-semibold">Vision</h4>
          <p className="mt-2 text-sm text-gray-600">Be the trusted partner for digital transformation worldwide.</p>
        </div>
      </div>

      {/* <div className="mt-8">
        <h4 className="text-xl font-semibold">Leadership</h4>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-2"></div>
            <div className="font-semibold">Rajat Sharma</div>
            <div className="text-sm text-gray-500">CEO</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-2"></div>
            <div className="font-semibold">Priya Verma</div>
            <div className="text-sm text-gray-500">CTO</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-2"></div>
            <div className="font-semibold">Arjun Patel</div>
            <div className="text-sm text-gray-500">Head of Design</div>
          </div>
        </div>
      </div> */}
    </motion.section>
  )
}