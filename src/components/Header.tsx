"use client";

import { useState, useEffect } from "react";
import { Github, Menu, X, ExternalLink } from "lucide-react";
import Link from "next/link";

const navItems = [
  { label: "功能", href: "#features" },
  { label: "平台", href: "#platforms" },
  { label: "集成", href: "#integrations" },
  { label: "文档", href: "#docs" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-dark-900/90 backdrop-blur-xl border-b border-dark-700/50 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-base shadow-lg group-hover:shadow-brand-500/30 transition-shadow duration-300">
                🦞
              </div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Open<span className="gradient-text">Claw</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-dark-200 hover:text-white rounded-lg hover:bg-dark-700/50 transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/openclaw/openclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-dark-200 hover:text-white rounded-lg border border-dark-600 hover:border-dark-500 hover:bg-dark-700/50 transition-all duration-200"
            >
              <Github size={15} />
              <span>GitHub</span>
              <ExternalLink size={11} className="opacity-50" />
            </a>
            <a
              href="#get-started"
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-400 hover:to-brand-500 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 transition-all duration-200"
            >
              立即开始
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 text-dark-200 hover:text-white rounded-lg hover:bg-dark-700/50 transition-all"
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-dark-800/95 backdrop-blur-xl border-t border-dark-700/50">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-dark-200 hover:text-white rounded-lg hover:bg-dark-700/50 transition-all"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="https://github.com/openclaw/openclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-dark-200 rounded-lg border border-dark-600"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="#get-started"
                className="flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-brand-500 to-brand-600"
              >
                立即开始
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
