export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050718] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-[#f7f3e9]">Wishora</p>
          <p className="mt-1 text-xs text-[#9ea6cf]">Celebrating 2027 together under the night sky.</p>
        </div>

        <p className="text-sm text-[#c3c8e6]">
          <a
            href="https://github.com/hafsa-zeeshan"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#ffe399] underline underline-offset-4 decoration-[#f5c451]/45 hover:text-[#fff5d1] hover:decoration-[#ffe399] transition-colors"
          >
            Made by Hafsa Zeeshan
          </a>
        </p>
      </div>
    </footer>
  );
}
