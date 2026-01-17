export default function Footer() {
  return (
    <footer className="fixed bottom-4 left-0 right-0 z-50 px-6">
      {/* full width wrapper */}
      <div className="w-full px-6 pb-4">
        {/* centered glass card */}
        <div className="max-w-6xl mx-auto glass rounded-2xl p-4 shadow-deep text-center text-sm text-slate-600 dark:text-slate-300">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-slate-800 dark:text-white">
            Shreyas B
          </span>{" "}
          — Built with React & TailwindCSS
        </div>
      </div>
    </footer>
  );
}
