// components/Footer.js
export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        <div className="mb-4 md:mb-0">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-350">
            🌱 BloomPath AI Learning Support Platform
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Empowering students, parents, and teachers with personalized cognitive assessment and support.
          </p>
        </div>
        <div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium max-w-md">
            ⚠️ Disclaimer: BloomPath provides educational guidance and mock assessment insights. It does not provide medical, clinical, or physical therapy diagnoses. Please consult qualified pediatricians or therapists for medical evaluations.
          </p>
          <p className="text-xs text-slate-450 dark:text-slate-500 mt-2">
            © {new Date().getFullYear()} BloomPath. Hackathon Edition.
          </p>
        </div>
      </div>
    </footer>
  );
}
