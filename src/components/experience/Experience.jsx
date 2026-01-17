// import React from "react";
// import { motion } from "framer-motion";
// import { FaLaptopCode, FaBrain, FaNetworkWired } from "react-icons/fa";

// export default function Experience() {

//   const exp = [
//     {
//       icon: <FaLaptopCode className="text-indigo-600 text-3xl" />,
//       role: "Full Stack Developer",
//       company: "Freelance / Academic Projects",
//       period: "2022 — Present",
//       desc: "Developed full-stack MERN systems, Flask+MySQL dashboards, and modern APIs with authentication, role management, and deployment workflows.",
//     },
//     {
//       icon: <FaBrain className="text-purple-600 text-3xl" />,
//       role: "Machine Learning Engineer (Intern)",
//       company: "DreamBuzz",
//       period: "2023",
//       desc: "Built ML prediction models, optimized datasets, performed data cleaning, and created interactive frontends for ML tools using Streamlit & Python.",
//     },
//     {
//       icon: <FaNetworkWired className="text-cyan-600 text-3xl" />,
//       role: "IoT + Embedded ML Developer",
//       company: "Self-driven Projects",
//       period: "2024 — Present",
//       desc: "Created EEG-based home automation using ESP32 + ML, built real-time classifiers, and designed IoT-enabled smart environments.",
//     },
//   ];

//   return (
//     <section id="experience" className="flex items-center scroll-mt-32">
//       <div className="max-w-6xl mx-auto px-6">
        
//         <h2 className="text-4xl font-extrabold text-center mb-10">
//           Experience
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8">

//           {exp.map((e, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="p-6 bg-white rounded-2xl shadow-md border hover:shadow-xl transition"
//             >
//               <div className="mb-4">{e.icon}</div>
//               <h3 className="text-xl font-bold">{e.role}</h3>
//               <div className="text-sm text-gray-500 mt-1">
//                 {e.company} • {e.period}
//               </div>
//               <p className="mt-3 text-sm text-gray-700 leading-relaxed">
//                 {e.desc}
//               </p>
//             </motion.div>
//           ))}

//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { FaLaptopCode, FaBrain, FaNetworkWired } from "react-icons/fa";

export default function Experience() {
  const experience = [
    {
      icon: <FaBrain className="text-indigo-600 text-3xl" />,
      title: "Machine Learning Intern",
      company: "DreamBuzz",
      year: "2023",
      desc: `Developed ML models using scikit-learn for classification and 
      predictive analytics. Worked on preprocessing, cleaning, feature 
      extraction, and model evaluation. Improved knowledge in ML 
      fundamentals, metrics, optimization, and practical deployment.`
    },
    {
      icon: <FaLaptopCode className="text-purple-600 text-3xl" />,
      title: "Full Stack & ML Projects",
      company: "Academic & Personal",
      year: "2022 — Present",
      desc: `Built intelligent systems integrating Python, React.js, FastAPI, 
      and database workflows. Created ML-driven solutions, EEG automation 
      systems, and visualization tools. Strengthened understanding of 
      system design, data pipelines, and modular development patterns.`
    }
  ];

  return (
    <section id="experience" className="min-h-screen flex items-center scroll-mt-32 py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-extrabold text-center mb-12">Experience</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="p-8 bg-white dark:bg-slate-800 border rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="mb-4">{exp.icon}</div>
              <h3 className="text-xl font-semibold">{exp.title}</h3>

              <div className="text-sm text-gray-500 mb-3">
                {exp.company} • {exp.year}
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
