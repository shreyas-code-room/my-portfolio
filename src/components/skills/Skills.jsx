
// import React from "react";
// import { motion } from "framer-motion";

// const timeline = [
//   {
//     mistake: "Unstructured React code",
//     lesson: "Modular folder structure",
//     impact: "Clean & scalable apps",
//   },
//   {
//     mistake: "Skipping ML validation",
//     lesson: "Cross-validation & proper metrics",
//     impact: "More reliable models",
//   },
//   {
//     mistake: "Blocking UI loads",
//     lesson: "Lazy loading & skeletons",
//     impact: "Better UX & performance",
//   },
// ];

// export default function Skills() {
//   const groups = [
//     { title: "Languages", items: ["Java", "Python", "JavaScript", "C"] },
//     { title: "Frontend", items: ["React.js", "TailwindCSS", "3Dmol.js"] },
//     { title: "Backend", items: ["Node.js", "Express.js", "Flask", "FastAPI"] },
//     { title: "Databases", items: ["MySQL", "MongoDB", "SQLite"] },
//     {
//       title: "Machine Learning",
//       items: ["scikit-learn", "pandas", "numpy", "matplotlib"],
//     },
//     { title: "IoT & Tools", items: ["ESP32", "Docker", "Git", "RDKit"] },
//   ];

//   const techJourney = [
//     "React",
//     "Java",
//     "Python",
//     "Flask",
//     "MongoDB",
//     "MySQL",
//     "RDKit",
//     "ESP32",
//     "Docker",
//     "ML",
//   ];

//   return (
//     <section id="skills" className="flex items-center scroll-mt-[110px] py-20">
      
//       <div className="text-center max-w-3xl mx-auto mb-8">
//         <h2 className="text-4xl font-extrabold text-center mb-10">Skills</h2>

//         {/* Horizontal Tech Journey */}
//         <div className="relative overflow-hidden py-4 rounded-3xl bg-gradient-to-r from-indigo-50 to-cyan-50">
//           <div className="whitespace-nowrap animate-marquee px-4">
//             {techJourney.concat(techJourney).map((t, i) => (
//               <span
//                 key={i}
//                 className="inline-block mr-6 px-4 py-2 bg-white border rounded-full shadow text-sm"
//               >
//                 {t}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Skill Grid
//         <div className="grid md:grid-cols-3 gap-6 mb-14">
//           {groups.map((g) => (
//             <motion.div
//               key={g.title}
//               initial={{ opacity: 0, y: 15 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               className="p-6 bg-white border rounded-2xl shadow hover:shadow-lg"
//             >
//               <h3 className="text-lg font-semibold text-indigo-600">
//                 {g.title}
//               </h3>
//               <ul className="mt-3 text-slate-700 space-y-1 text-sm">
//                 {g.items.map((i) => (
//                   <li key={i}>• {i}</li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div> */}

//         <div className="grid md:grid-cols-2 gap-6 mb-14">
//           <div className="p-6 bg-white dark:bg-slate-800 border rounded-2xl shadow">
//             <h3 className="text-lg font-semibold">
//               What I learned from React & Web Development
//             </h3>
//             <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
//               <li>• Building reusable component-driven UI architecture</li>
//               <li>• Clean state management, hooks, and API integration</li>
//               <li>• Designing responsive layouts with Tailwind CSS</li>
//               <li>• Improving UX with animations, modals, and interactivity</li>
//               <li>• Structuring scalable full-stack applications</li>
//             </ul>
//           </div>

//           <div className="p-6 bg-white dark:bg-slate-800 border rounded-2xl shadow">
//             <h3 className="text-lg font-semibold">
//               What I learned from ML, Python & IoT
//             </h3>
//             <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
//               <li>• Data cleaning, preprocessing, and feature engineering</li>
//               <li>• Model training, evaluation, and optimization</li>
//               <li>• Real-time IoT communication using ESP32 + Python</li>
//               <li>• Understanding signal patterns and classification logic</li>
//               <li>• Designing end-to-end ML-driven systems</li>
//             </ul>
//           </div>
//         </div>

//         <style>{`
//           @keyframes marquee {
//             from { transform: translateX(0); }
//             to { transform: translateX(-50%); }
//           }
//           .animate-marquee {
//             animation: marquee 18s linear infinite;
//             display: inline-block;
//           }
//         `}</style>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { motion } from "framer-motion";

const timeline = [
  {
    mistake: "Unstructured React code",
    lesson: "Modular folder structure",
    impact: "Clean & scalable apps",
  },
  {
    mistake: "Skipping ML validation",
    lesson: "Cross-validation & proper metrics",
    impact: "More reliable models",
  },
  {
    mistake: "Blocking UI loads",
    lesson: "Lazy loading & skeletons",
    impact: "Better UX & performance",
  },
];

export default function Skills() {
  const groups = [
    { title: "Languages", items: ["Java", "Python", "JavaScript", "C"] },
    { title: "Frontend", items: ["React.js", "TailwindCSS", "3Dmol.js"] },
    { title: "Backend", items: ["Node.js", "Express.js", "Flask", "FastAPI"] },
    { title: "Databases", items: ["MySQL", "MongoDB", "SQLite"] },
    {
      title: "Machine Learning",
      items: ["scikit-learn", "pandas", "numpy", "matplotlib"],
    },
    { title: "IoT & Tools", items: ["ESP32", "Docker", "Git", "RDKit"] },
  ];

  const techJourney = [
    "React",
    "Java",
    "Python",
    "Flask",
    "MongoDB",
    "MySQL",
    "RDKit",
    "ESP32",
    "Docker",
    "ML",
  ];

  const cardVariant = {
    hidden: { opacity: 0, y: 12 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
    }),
  };

  return (
    <section
      id="skills"
      className="scroll-mt-[110px] px-6 py-24 bg-transparent"
      aria-label="Skills section"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-6">Skills</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-8">
          Tools, languages and patterns I use frequently — organized for readability.
        </p>

        {/* Horizontal Tech Journey */}
        <div className="relative overflow-hidden py-4 rounded-3xl bg-gradient-to-r from-indigo-50 to-cyan-50 dark:from-slate-800 dark:to-slate-700 mb-8">
          <div className="flex items-center">
            <div
              className="min-w-full"
              style={{ transform: "translateZ(0)" }} /* promote to own layer for smoother animation */
            >
              <div className="flex animate-marquee whitespace-nowrap gap-4 px-4 py-2">
                {techJourney.concat(techJourney).map((t, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center justify-center mr-4 px-4 py-2 bg-white/90 dark:bg-slate-800 border rounded-full shadow text-sm font-medium"
                    style={{ minWidth: 88 }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skill Grid (3 cols on md+)
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3 mb-10">
          {groups.map((g, idx) => (
            <motion.div
              key={g.title}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariant}
              className="h-full p-6 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-2xl shadow-sm flex flex-col"
            >
              <h3 className="text-lg font-semibold text-indigo-600 mb-3">
                {g.title}
              </h3>
              <ul className="mt-1 text-slate-700 dark:text-slate-300 space-y-2 text-sm flex-1">
                {g.items.map((i) => (
                  <li key={i} className="leading-6">
                    <span className="inline-block w-2 h-2 mr-3 rounded-full bg-indigo-300 dark:bg-indigo-500 align-middle" />
                    <span className="align-middle">{i}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div> */}

        {/* Two columns: Learnings */}
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="p-6 bg-white dark:bg-slate-800 border rounded-2xl shadow"
          >
            <h3 className="text-lg font-semibold mb-3">
              What I learned from React & Web Development
            </h3>
            <ul className="mt-1 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-6">
              <li>• Building reusable component-driven UI architecture</li>
              <li>• Clean state management, hooks, and API integration</li>
              <li>• Designing responsive layouts with Tailwind CSS</li>
              <li>• Improving UX with animations, modals, and interactivity</li>
              <li>• Structuring scalable full-stack applications</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="p-6 bg-white dark:bg-slate-800 border rounded-2xl shadow"
          >
            <h3 className="text-lg font-semibold mb-3">
              What I learned from ML, Python & IoT
            </h3>
            <ul className="mt-1 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-6">
              <li>• Data cleaning, preprocessing, and feature engineering</li>
              <li>• Model training, evaluation, and optimization</li>
              <li>• Real-time IoT communication using ESP32 + Python</li>
              <li>• Understanding signal patterns and classification logic</li>
              <li>• Designing end-to-end ML-driven systems</li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Local styles for marquee */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 16s linear infinite;
        }

        /* smaller screens — slow down a bit */
        @media (max-width: 640px) {
          .animate-marquee { animation-duration: 24s; }
        }
      `}</style>
    </section>
  );
}
