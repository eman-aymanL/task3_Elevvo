import { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 shadow-lg bg-neutral-700 shadow-amber-500  text-white">
      <div className="container mx-auto flex justify-between items-center px-6 py-8">
        <Link to="hero" smooth={true} duration={500}>
          <h3 className="text-xl font-extrabold cursor-pointer">TaskFlow</h3>
        </Link>

        <div className="hidden md:flex font-bold gap-8">
          <Link to="hero" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Hero
          </Link>
          <Link to="features" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Features
          </Link>
          <Link to="testmonial" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Testimonials
          </Link>
          <Link to="pricing" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Pricing
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black text-white flex flex-col items-center gap-6 py-6 font-bold">
          <Link onClick={() => setIsOpen(false)} to="hero" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Hero
          </Link>
          <Link onClick={() => setIsOpen(false)} to="features" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Features
          </Link>
          <Link onClick={() => setIsOpen(false)} to="testmonial" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Testmonial
          </Link>
          <Link onClick={() => setIsOpen(false)} to="pricing" smooth={true} duration={500} className="hover:text-amber-500 cursor-pointer">
            Pricing
          </Link>
        </div>
      )}
    </nav>
  );
}
