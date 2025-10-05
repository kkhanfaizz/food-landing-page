// components/Footer.js
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">F</div>
            <div>
              <div className="font-bold text-white">food landing page</div>
              <div className="text-sm text-gray-400">© {new Date().getFullYear()} food landing page</div>
            </div>
          </div>
        </div>

        <div className="text-sm">
          <a className="mx-3 hover:text-white" href="#">Privacy</a>
          <a className="mx-3 hover:text-white" href="#">Terms</a>
          <a className="mx-3 hover:text-white" href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
