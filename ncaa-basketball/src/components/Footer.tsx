function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏀</span>
            <span className="font-bold text-gray-900">March Madness</span>
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-gray-500 text-sm">NCAA Basketball Teams</span>
          </div>
          <p className="text-gray-400 text-sm">
            Built with React + TypeScript + Tailwind CSS
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-xs">
            Team logos provided by ESPN. Data sourced from public NCAA records.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
