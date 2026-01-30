import navbarMenu from "../Data/NavbarMenu";
import { Link } from "react-router-dom";

export default function DesktopMenu() {
  return (
    <div className="hidden md:flex space-x-10">
      {navbarMenu.map((menu) => (
        <div key={menu.label} className="relative group">
          {/* Top label */}
          <span className="cursor-pointer">{menu.label}</span>

          {/* Dropdown */}
          <div className="absolute right-0 top-full hidden group-hover:block bg-black/80 text-white p-3 shadow-xl z-50 transition-all duration-200 ease-out min-w-40 border border-gray-400 outline-2 outline-offset-4">
            <ul className="space-y-2 divide-y divide-gray-800 ">
              {menu.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="block hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
