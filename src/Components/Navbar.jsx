import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react';
import DesktopMenu from './DesktopMenu';
import MobileAccordion from "./MobileAccordion"
import navbarMenu from "../Data/NavbarMenu"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openIndex, setOpenIndex] = useState(null)
    const menuRef = useRef(null)
    const location = useLocation()



    useEffect(() => {
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handler)
        return () => document.removeEventListener("mousedown", handler)
    }, [])

    useEffect(() => {
        setIsOpen(false)
        setOpenIndex(null)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }, [location])

    return (
        <div className="bg-[#616161]">
            <nav className="bg-black text-white lg:max-w-[80%] w-full mx-auto" ref={menuRef}>
                <div className="max-w-7xl py-4 mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-24">

                        {/* --- LOGO SECTION --- */}
                        {/* Replace this div with: <img src="/your-logo.png" alt="Nancy Conant" className="h-16" /> */}
                        <Link to="/" className="flex flex-col items-start justify-center group cursor-pointer">
                            <h1 className="font-serif italic text-3xl md:text-4xl tracking-tighter">
                                Nancy Conant
                            </h1>
                            <span className="text-[0.5rem] md:text-[0.6rem] uppercase tracking-[0.2em] text-gray-300 mt-1">
                                Painted Portraits of Pets and Their People™
                            </span>
                        </Link>

                        {/* --- DESKTOP NAVIGATION --- */}
                        <DesktopMenu />

                        {/* MOBILE BUTTON */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {isOpen && (
                
                    <div className="absolute bg-black z-40 md:hidden  w-full border-t border-gray-800">

                        {navbarMenu.map((menu, index) => (
                            <MobileAccordion
                                key={menu.label}
                                menu={menu}
                                isOpen={openIndex === index}
                                onToggle={() =>
                                    setOpenIndex(openIndex === index ? null : index)
                                }
                                closeMenu={() => setIsOpen(false)}
                            />
                        ))}

                    </div>
    )
}


            </nav >
        </div >
    );
};

export default Navbar;