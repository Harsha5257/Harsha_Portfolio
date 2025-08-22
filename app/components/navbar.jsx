// @flow strict
import Link from "next/link";


function Navbar() {
  return (
    <nav className="sticky top-0 z-[9999] bg-[#0d1224]/60 backdrop-blur">
      <div className="flex items-center justify-center py-5">
        <div className="flex flex-shrink-0 items-center">
        </div>

        <ul className="flex w-full flex-row items-center justify-center space-x-4 text-sm" id="navbar-default">
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#about">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#skills"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#projects"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#experience"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCES</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#certificate"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">CERTIFICATIONS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#publications"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PUBLICATIONS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#education"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div></Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;