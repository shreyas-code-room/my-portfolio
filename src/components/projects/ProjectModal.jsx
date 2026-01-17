import React from "react";
import Modal from "../ui/Modal";

export default function ProjectModal({ open, onClose, project }) {
  if (!project) return null;

  return (
    <Modal open={open} onClose={onClose}>
      {/* Title */}
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
        {project.title}
      </h2>

      {/* Bigger Image */}
      <img
        src={project.img}
        className="rounded-2xl w-full h-96 object-cover shadow-lg mb-10"
      />

      {/* Description */}
      <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-3 mb-8">
        {project.tags.map((t) => (
          <span
            key={t}
            className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium border border-indigo-200 dark:border-indigo-800"
          >
            {t}
          </span>
        ))}
      </div>

      {/* GitHub Button */}
      <div className="flex justify-end">
        <a
          href="https://github.com/shreyas-code-room/"
          target="_blank"
          className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow hover:bg-indigo-700 transition"
        >
          View on GitHub
        </a>
      </div>
    </Modal>
  );
}
