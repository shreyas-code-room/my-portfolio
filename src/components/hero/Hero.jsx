// import React, { useState } from "react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";

// // Fallback image in case the profile image fails to load
// const FALLBACK_AVATAR = "/assets/avatar.jpg"; // Assuming a default avatar exists in public/assets

// export default function Hero() {
//   const [imageSrc, setImageSrc] = useState("/assets/profile.jpg");
//   const [imageError, setImageError] = useState(false);

//   const handleImageError = () => {
//     if (!imageError) {
//       setImageSrc(FALLBACK_AVATAR);
//       setImageError(true);
//     }
//   };

//   return (
//     <section id="home" className="pt-16 pb-12">
//       <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 6 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <div className="relative mb-6">
//             <div className="rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-cyan-400 shadow-xl inline-block">
//               <div className="rounded-full bg-white p-1">
//                 <img
//                   src={imageSrc}
//                   alt="Profile picture of Shreyas B, a Full Stack Developer and Machine Learning enthusiast"
//                   className="w-44 h-44 object-cover rounded-full"
//                   loading="lazy"
//                   onError={handleImageError}
//                 />
//               </div>
//               <div className="absolute inset-0 rounded-full filter blur-2xl opacity-20 pointer-events-none"></div>
//             </div>
//           </div>

//           <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900">Shreyas B</h1>
//           <p className="mt-3 text-lg md:text-xl text-slate-600 max-w-2xl">
//             MCA · Full Stack Developer · Machine Learning enthusiast building data-driven applications, scalable backends, and practical ML pipelines.
//           </p>

//           <div className="mt-6 flex gap-4">
//             <a
//               href="#projects"
//               className="px-6 py-3 rounded-full bg-indigo-600 text-white font-medium shadow hover:shadow-lg transition"
//             >
//               View Projects
//             </a>
//             <a
//               href="#contact"
//               className="px-6 py-3 rounded-full border border-indigo-200 text-indigo-700 font-medium hover:bg-indigo-50 transition"
//             >
//               Contact Me
//             </a>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
// newcode
// import React from "react";
// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section id="home" className="flex items-center">
//       <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
//         <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: .6 }}>
//           <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
//             Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-400">Shreyas B</span>
//           </h1>
//           <p className="mt-4 text-lg text-slate-600">
//             MCA • Full Stack Developer & Machine Learning enthusiast. I build scalable web apps, ML pipelines, and IoT solutions.
//           </p>

//           <div className="mt-6 flex flex-wrap gap-3">
//             <a href="#projects" className="px-6 py-3 rounded-full bg-indigo-600 text-white shadow">Explore Projects</a>
//             <a href="#contact" className="px-6 py-3 rounded-full border border-indigo-200 text-indigo-700">Contact</a>

//             <div className="ml-4 flex gap-3 items-center">
//               <div className="text-xs text-gray-500">Open to</div>
//               <div className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs">Full Stack</div>
//               <div className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs">ML / IoT</div>
//             </div>
//           </div>

//           <div className="mt-8 grid grid-cols-3 gap-4">
//             <div className="p-4 bg-white rounded-2xl shadow border text-center">
//               <div className="text-2xl font-bold">3.5+</div>
//               <div className="text-xs text-gray-500">Years Experience</div>
//             </div>
//             <div className="p-4 bg-white rounded-2xl shadow border text-center">
//               <div className="text-2xl font-bold">10+</div>
//               <div className="text-xs text-gray-500">Projects</div>
//             </div>
//             <div className="p-4 bg-white rounded-2xl shadow border text-center">
//               <div className="text-2xl font-bold">Mysuru</div>
//               <div className="text-xs text-gray-500">Location</div>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div initial={{ opacity: 0, scale: .95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }} className="flex justify-center">
//           <div className="relative">
//             <div className="absolute -inset-6 rounded-full blur-3xl opacity-30 bg-gradient-to-r from-indigo-400 to-cyan-300"></div>
//             <img src="/assets/avatar.jpg" alt="avatar" className="w-64 h-64 rounded-full object-cover border-4 border-white shadow-2xl" />
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
// new test code
import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center scroll-mt-32 py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SECTION --------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* MAIN TITLE */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Hi, I'm{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-400">
              Shreyas B
            </span>
          </h1>

          {/* SUB-TITLE */}
          <p className="mt-4 text-xl text-slate-700 dark:text-slate-300 leading-relaxed">
            Full Stack Developer • ML Enthusiast • IoT Innovator  
          </p>

          {/* DESCRIPTION */}
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            I specialize in building intelligent digital solutions that combine 
            scalable full-stack engineering with powerful machine learning and 
            IoT capabilities. From EEG-based automation systems to complex FastAPI-powered 
            architectures, I turn ideas into modern, high-performance applications.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 transition font-medium"
            >
              Explore Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-indigo-400 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-800 transition font-medium"
            >
              Contact Me
            </a>
          </div>

          {/* OPEN TO BADGES */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="text-xs text-gray-500">Open to</div>

            <div className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs border border-indigo-300">
              Full Stack Roles
            </div>

            <div className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs border border-cyan-300">
              ML / IoT Development
            </div>
          </div>

          {/* STATS BLOCK */}
          <div className="mt-10 grid grid-cols-3 gap-5">
            <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow border text-center">
              <div className="text-3xl font-extrabold text-indigo-600">10+</div>
              <div className="text-xs text-gray-500">Projects Built</div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow border text-center">
              <div className="text-3xl font-extrabold text-indigo-600">3+</div>
              <div className="text-xs text-gray-500">Tech Fields</div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow border text-center">
              <div className="text-3xl font-extrabold text-indigo-600">Mysuru</div>
              <div className="text-xs text-gray-500">Based In</div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SECTION – AVATAR ---------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-10 rounded-full blur-3xl opacity-25 bg-gradient-to-tr from-indigo-500 to-cyan-400"></div>

            {/* Avatar */}
            <img
              src="/assets/avatar.jpg"
              alt="avatar"
              className="w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-2xl relative z-10"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
