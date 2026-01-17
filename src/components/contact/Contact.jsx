import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="flex items-center">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-white border shadow-lg">
            {/* <h2 className="text-3xl font-extrabold">Let’s Build Something Together</h2>
            <p className="mt-3 text-slate-600">Have an idea or a problem to solve? I love collaborating on meaningful projects and mentoring new developers. Drop a message — I’ll respond within 48 hours.</p> */}
            <h3 className="text-xl font-semibold mb-3">
              Let’s Build Something Meaningful
            </h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              I'm always excited to collaborate on new ideas, innovative digital
              products, and real-world tech solutions. Whether it’s ML-driven
              automation, full-stack development, IoT integration, or building
              something from scratch, feel free to reach out — I’d love to
              connect.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="mailto:shreyasshnimugam@gmail.com"
                className="px-5 py-3 rounded-full bg-indigo-600 text-white"
              >
                Email Me
              </a>
              <a
                href="/mnt/data/SHREYAS-B-CV-Resume (2).pdf"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-full border"
              >
                Download CV
              </a>
            </div>

            <div className="mt-6 text-sm text-slate-600">
              <div>Or connect on</div>
              <div className="mt-3 flex gap-3">
                <a
                  href="https://github.com/your-github-username"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-white border rounded-full"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/your-linkedin"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-white border rounded-full"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <form className="bg-white rounded-2xl p-8 shadow-md border">
            <div className="grid gap-4">
              <input
                className="p-3 border rounded-md"
                placeholder="Your name"
              />
              <input
                className="p-3 border rounded-md"
                placeholder="Your email"
              />
              <textarea
                className="p-3 border rounded-md"
                rows={6}
                placeholder="Tell me about your idea"
              ></textarea>
              <button className="px-6 py-3 rounded-full bg-indigo-600 text-white">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
