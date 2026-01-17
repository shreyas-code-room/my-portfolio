
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="flex items-center">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:.6 }}>
          <h2 className="text-4xl font-extrabold">About Me</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            I’m an MCA graduate driven by curiosity and the joy of building. I enjoy turning messy requirements into clear systems — whether it's a web app, an ML pipeline, or an IoT integration.
          </p>

          <p className="mt-4 text-slate-600 leading-relaxed">
            I particularly love debugging complex flows, optimizing model performance, and delivering clean user experiences.
            My work blends backend reliability with thoughtful front-end design.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border shadow-sm">
              <h4 className="text-sm font-semibold">Why I code</h4>
              <p className="text-xs text-gray-500 mt-1">To create tools that simplify tasks and bring ideas to life.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border shadow-sm">
              <h4 className="text-sm font-semibold">Approach</h4>
              <p className="text-xs text-gray-500 mt-1">Plan → Prototype → Iterate → Ship — with tests and docs.</p>
            </div>
          </div>
        </motion.div>

        <motion.aside initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:.6 }} className="rounded-2xl p-6 bg-gradient-to-br from-indigo-50 to-white border shadow-lg">
          <h4 className="text-lg font-semibold mb-2">Passion Statement</h4>
          <p className="text-sm text-slate-700 mb-4">
            I find the most satisfaction in turning ambiguous problems into simple, repeatable systems — and in mentoring others while doing it.
          </p>

          <div className="text-xs text-gray-500">Core strengths</div>
          <ul className="mt-3 text-sm space-y-2">
            <li>• Building reliable backends & APIs</li>
            <li>• Designing intuitive frontends</li>
            <li>• Deploying ML prototypes to production</li>
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
