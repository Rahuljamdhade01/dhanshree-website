import React from 'react'
import { motion } from 'framer-motion'

export default function Careers(){
  return (
    <motion.section className="max-w-5xl mx-auto p-8" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <h2 className="text-3xl font-bold">Careers</h2>
      <p className="text-gray-600 mt-2">Join a fast-growing product team. We hire engineers, designers, and product managers.</p>
      <div className="mt-6 space-y-4">
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <div>
              <h4 className="font-semibold">Frontend Engineer</h4>
              <div className="text-sm text-gray-500">Pune — Full time</div>
            </div>
            <div className="flex items-center gap-2">
              <a className="px-3 py-2 bg-accent text-white rounded-md text-sm">Apply</a>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <div>
              <h4 className="font-semibold">Backend Engineer</h4>
              <div className="text-sm text-gray-500">Remote — Full time</div>
            </div>
            <div className="flex items-center gap-2">
              <a className="px-3 py-2 bg-accent text-white rounded-md text-sm">Apply</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-sm text-gray-600">Don't see a match? Email your resume to <strong>jobs@acme.co</strong></div>
    </motion.section>
  )
}

