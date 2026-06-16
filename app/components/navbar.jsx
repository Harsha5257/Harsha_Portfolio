'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RiMenu3Fill, RiCloseFill } from 'react-icons/ri';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { label: 'ABOUT', href: '/#about' },
    { label: 'SKILLS', href: '/#skills' },
    { label: 'PROJECTS', href: '/#projects' },
    { label: 'EXPERIENCES', href: '/#experience' },
    { label: 'CERTIFICATIONS', href: '/#certificate' },
    { label: 'PUBLICATIONS', href: '/#publications' },
    { label: 'EDUCATION', href: '/#education' },
  ];

  return (
    <nav className="sticky top-0 z-[9999] bg-[#0d1224]/75 border-b border-violet-500/10 backdrop-blur-md">
      <div className="mx-auto px-4 sm:px-6 md:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-5">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="bg-gradient-to-r from-pink-500 to-violet-600 bg-clip-text text-xl font-bold tracking-wider text-transparent hover:from-violet-600 hover:to-pink-500 transition-all duration-300">
              HARSHA PRIYA
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <ul className="flex items-center space-x-2 text-sm font-medium">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <Link
                    className="rounded-md px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:text-pink-600 outline-none"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-[#1a1443]/40 hover:text-white focus:outline-none transition-all duration-300"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <RiCloseFill className="block h-6 w-6 text-pink-500" aria-hidden="true" />
              ) : (
                <RiMenu3Fill className="block h-6 w-6 text-[#16f2b3]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 py-4 border-t border-[#1a1443]/60' : 'max-h-0 opacity-0 overflow-hidden'
        } bg-[#0d1224]/95 backdrop-blur-xl`}
        id="mobile-menu"
      >
        <ul className="space-y-2 px-4 pb-3 pt-2 text-center">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-3 text-base font-semibold text-white hover:bg-gradient-to-r hover:from-pink-500/10 hover:to-violet-600/10 hover:text-pink-500 transition-all duration-200"
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;