import React, { useState } from "react";

export default function ImageZoom({ src, alt }) {
  const [zoom, setZoom] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={alt}
        onClick={() => setZoom(true)}
        className="rounded-2xl w-full h-[26rem] object-cover shadow-lg cursor-pointer transition hover:opacity-90"
      />

      {zoom && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-[300]"
          onClick={() => setZoom(false)}
        >
          <img
            src={src}
            className="max-w-[90%] max-h-[90%] rounded-2xl shadow-xl"
          />
        </div>
      )}
    </>
  );
}
