import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 md:px-16 lg:px-24">
      <div className="container py-3 flex justify-between items-center">
        
        {/* Logo / Name */}
        <div className="text-2xl md:text-3xl font-bold 
          bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 
          bg-clip-text text-transparent animate-gradient">
          Aditya Sahu – Developer • Data Analyst
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-gray-400">Home</a>
          <a href="#about" className="hover:text-gray-400">About Me</a>
          <a href="#service" className="hover:text-gray-400">Services</a>
          <a href="#project" className="hover:text-gray-400">Projects</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a>
        </div>

        {/* Github Button - Desktop only */}
        <button
          className="hidden md:inline bg-gradient-to-r from-green-400 to-blue-500 
          text-white transform transition-transform duration-300 hover:scale-105 
          px-4 py-2 rounded-full"
        >
          <a href="https://github.com/adityasahu2027" target="_blank" rel="noopener noreferrer">
            Github
          </a>
        </button>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X  className="text-white" size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Slider Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 bg-black text-white 
        transform ${isOpen ? "translate-x-0" : "translate-x-full"} 
        transition-transform duration-300 ease-in-out md:hidden shadow-lg z-50`}
      >
        <div className="flex flex-col p-6 space-y-6">
          <a href="#home" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>About Me</a>
          <a href="#service" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#project" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>Contact</a>

          <button
            className="bg-gradient-to-r from-green-400 to-blue-500 
            text-white px-4 py-2 rounded-full"
          >
            <a href="https://github.com/adityasahu2027" target="_blank" rel="noopener noreferrer">
              Github
            </a>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
