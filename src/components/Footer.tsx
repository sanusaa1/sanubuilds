export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-headline text-base font-semibold text-on-surface">
            SANU BUILDS
          </span>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            © 2026
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="mailto:sanusinghseller@gmail.com"
            className="font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
          >
            sanusinghseller@gmail.com
          </a>
          <a
            href="https://youtube.com/@sanubuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
          >
            YouTube
          </a>
          <a
            href="https://in.linkedin.com/in/sanu-singh-821017423/en"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
