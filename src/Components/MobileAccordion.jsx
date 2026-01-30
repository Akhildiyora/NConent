import { Link } from "react-router-dom"
import { ChevronDown } from "lucide-react"

export default function MobileAccordion({
    menu,
    isOpen,
    onToggle,
    closeMenu,
}) {
    return (
        <div className="border-b border-gray-800">

            {/* HEADER */}
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center px-6 py-4 text-white"
            >
                <span>{menu.label}</span>

                <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                />
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-100" : "max-h-0"
                    }`}
            >
                {/* LINKS */}
                {isOpen && (
                    <div className="bg-black">

                        {menu.links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={closeMenu}
                                className="block px-10 py-3 text-sm border-t border-gray-800"
                            >
                                {link.name}
                            </Link>
                        ))}

                    </div>
                )}
            </div>
        </div>
    )
}
