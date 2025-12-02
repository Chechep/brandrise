import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 dark:border-zinc-800 py-10 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-y-6 gap-x-8">
          <nav className="text-center">
            <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-gray-600 dark:text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-gray-900 dark:hover:text-white transition">Home</Link></li>
              <li><Link to="/services" className="hover:text-black dark:hover:text-white transition">Services</Link></li>
              <li><Link to="/packages" className="hover:text-black dark:hover:text-white transition">Packages</Link></li>
              <li><Link to="/about" className="hover:text-black dark:hover:text-white transition">About</Link></li>
              <li><Link to="/contact" className="hover:text-black dark:hover:text-white transition">Contact</Link></li>
            </ul>
          </nav>
          <div className="text-center md:text-right text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} brandrise. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
