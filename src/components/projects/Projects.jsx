// import React from "react";
// import { motion } from "framer-motion";

// const projects = [
//   {
//     title: "MolViewX",
//     desc: "SMILES → 3D molecule viewer using RDKit + FastAPI + React.",
//     tags: ["RDKit", "React", "FastAPI"],
//     img: "/assets/mol_placeholder.jpg",
//     repo: "#",
//   },
//   {
//     title: "EEG Smart Home",
//     desc: "EEG brainwave-controlled home automation using ESP32 + ML.",
//     tags: ["Python", "IoT", "ML"],
//     img: "/assets/eeg_placeholder.jpg",
//     repo: "#",
//   },
//   {
//     title: "Disease Predictor",
//     desc: "Diabetes, Heart, Parkinson prediction using ML models.",
//     tags: ["ML", "Streamlit"],
//     img: "/assets/disease_placeholder.jpg",
//     repo: "#",
//   },
// ];

// export default function Projects() {
//   return (
//     <section id="projects" className="flex items-center scroll-mt-32">
//       <div className="max-w-6xl mx-auto px-6">

//         <h2 className="text-4xl font-extrabold text-center mb-12">
//           Projects
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8">
//           {projects.map((p, idx) => (
//             <motion.div key={idx}
//               whileHover={{ scale: 1.03 }}
//               className="bg-white rounded-3xl border shadow-lg overflow-hidden"
//             >
//               <img src={p.img} className="h-48 w-full object-cover" />
//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-indigo-600">{p.title}</h3>
//                 <p className="text-sm mt-2 text-slate-700">{p.desc}</p>

//                 <div className="flex gap-2 flex-wrap mt-3">
//                   {p.tags.map((t) => (
//                     <span key={t} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs border">
//                       {t}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="mt-4 flex justify-between items-center">
//                   <a href={p.repo} className="text-sm text-indigo-600">GitHub</a>
//                   <a href="#" className="text-sm border px-3 py-2 rounded-full">Live</a>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const openModal = (project) => {
    setSelected(project);
    setOpen(true);
  };

  const projects = [
    {
      title: "MolViewX",
      description: "3D Molecular Visualization using RDKit + FastAPI + React.",
      tags: ["RDKit", "React", "FastAPI"],
      img: "./assets/mol_placeholder.png",
      repo: "#",
    },
    {
      title: "EEG Smart Home",
      description: "Brainwave controlled home automation using ESP32 + ML.",
      tags: ["IoT", "ML", "Python"],
      img: "/assets/eeg_placeholder.png",
      repo: "#",
    },
    {
      title: "Disease Predictor",
      description: "Multi-disease prediction using scikit-learn models.",
      tags: ["ML", "Streamlit"],
      img: "/assets/disease_placeholder.png",
      repo: "#",
    },
  ];

  return (
    // <section id="projects" className="flex items-center scroll-mt-32">
    //   <div className="max-w-6xl mx-auto px-6">
    //     <h2 className="text-4xl font-extrabold text-center mb-12">Projects</h2>

    //     <div className="grid md:grid-cols-3 gap-8">
    //       {projects.map((p, idx) => (
    //         <motion.div
    //           key={idx}
    //           whileHover={{ scale: 1.03 }}
    //           className="bg-white dark:bg-slate-800 rounded-3xl border shadow-lg overflow-hidden cursor-pointer"
    //           onClick={() => openModal(p)}
    //         >
    //           <img
    //             src={p.img}
    //             className="w-full h-64 md:h-72 object-cover rounded-t-3xl"
    //           />

    //           <div className="p-6">
    //             <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300">
    //               {p.title}
    //             </h3>

    //             <p className="text-sm mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">
    //               {p.description}
    //             </p>
    //           </div>
    //         </motion.div>
    //       ))}
    //     </div>

    //     <ProjectModal
    //       open={open}
    //       onClose={() => setOpen(false)}
    //       project={selected}
    //     />
    //   </div>
    // </section>
    <section
      id="projects"
      className="flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-extrabold text-center mb-16">Projects</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 justify-center items-start">
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="bg-white dark:bg-slate-800 rounded-3xl border shadow-xl overflow-hidden cursor-pointer w-full max-w-sm"
              onClick={() => openModal(p)}
            >
              <img
                src={p.img}
                className="w-full h-64 md:h-72 object-cover rounded-t-3xl"
                alt={p.title}
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-300">
                  {p.title}
                </h3>

                <p className="text-sm mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {p.description}
                </p>

                <div className="flex gap-2 flex-wrap mt-4">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-indigo-50 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <ProjectModal
          open={open}
          onClose={() => setOpen(false)}
          project={selected}
        />
      </div>
    </section>
  );
}
