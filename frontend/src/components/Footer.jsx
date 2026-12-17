import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Heart, Shield, Sparkles } from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-gray-300 pt-16 pb-12 border-t border-emerald-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-900/80">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl text-white tracking-tight leading-none">
                  Dermacare <span className="text-emerald-400">AI</span>
                </span>
                <span className="text-[10px] font-medium text-emerald-300/70 tracking-wider uppercase">
                  Plant Health Assistant
                </span>
              </div>
            </Link>
            <p className="text-sm text-emerald-100/70 max-w-sm leading-relaxed">
              Empowering gardeners and farmers worldwide with instant AI disease diagnosis, smart organic care plans, and tailored plant treatment solutions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 text-emerald-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 text-emerald-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 text-emerald-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-emerald-300 transition-colors">
                  Features & AI Tools
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-emerald-300 transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/70">
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>AI Disease Scanner</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Treatment Guides</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                <span>Care Reminders</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Status */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Mission
            </h4>
            <p className="text-xs text-emerald-200/70 leading-relaxed mb-3">
              Building next-generation computer vision tools to protect crops and make plant care effortless for everyone.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-700/50 text-emerald-300 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AI Vision Engine Online</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}

      </div>
    </footer>
  );
};

export default Footer;
