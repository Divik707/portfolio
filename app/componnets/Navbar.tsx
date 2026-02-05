export default function Navbar() {
    return (
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          
          <a
            href="/"
            className="text-sm  tracking-tight text-black"
          >
            Portfolio
          </a>
  
          <div className="flex items-center gap-8 text-sm font-medium text-black/80">
            <a
              href="https://github.com/Divik707"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              GitHub
            </a>
  
            <a
              href="https://www.linkedin.com/in/divik-saxena-22a6982a6/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </nav>
    );
  }
  