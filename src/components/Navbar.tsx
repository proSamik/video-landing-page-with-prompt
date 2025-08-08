"use client";

import Link from "next/link";
import type { ReactElement } from "react";

/**
 * Top navigation bar for the landing page.
 * Renders a transparent bar with white text for strong contrast over the video background.
 */
export default function Navbar(): ReactElement {
  return (
    <header className="fixed inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="#home"
          className="text-white text-xl font-semibold tracking-wide"
          aria-label="Aurelian Home"
        >
          AURELIAN
        </Link>
        <div className="hidden gap-8 md:flex">
          <Link href="#features" className="text-white/90 hover:text-white">Features</Link>
          <Link href="#craft" className="text-white/90 hover:text-white">Craftsmanship</Link>
          <Link href="#stories" className="text-white/90 hover:text-white">Stories</Link>
        </div>
      </nav>
    </header>
  );
}


