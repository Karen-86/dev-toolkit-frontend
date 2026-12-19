'use client'

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-18">
      {/* <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8"> */}
      <div className="container">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 min-h-[150px]">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold mb-3 block">
              Your Project
            </Link>

            <p className="max-w-xs text-sm leading-6 text-zinc-400">Building better experiences through technology.</p>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Explore</h3>
            <div className="flex flex-col gap-3">
              <Link href="/about" className="text-sm text-zinc-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Legal</h3>
            <div className="flex flex-col gap-3">
              <Link href="/privacy-policy" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Connect</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com"
                target="_blank"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-white/10 py-6">
        <div className="container">
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
