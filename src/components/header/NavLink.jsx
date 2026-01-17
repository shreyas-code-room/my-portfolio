import React from "react";

export default function NavLink({ href, label, active }) {
  return (
    // <a
    //   href={href}
    //   className={`text-sm font-medium px-3 py-2 rounded-md transition ${
    //     active ? "text-indigo-600 underline decoration-indigo-300 underline-offset-4" : "text-gray-600 hover:text-indigo-600"
    //   }`}
    // >
    //   {label}
    // </a>
    <a
      href={href}
      className={`text-sm font-medium px-3 py-2 rounded-md transition ${
        active
          ? "text-indigo-600 font-semibold border-b-2 border-indigo-400 pb-1"
          : "text-gray-600 hover:text-indigo-600"
      }`}
    >
      {label}
    </a>
  );
}
