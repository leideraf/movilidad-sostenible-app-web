import {
  FaHome,
  FaUserFriends,
  FaBiking,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { BsCloudMinus } from "react-icons/bs";
import { IoIosStarOutline } from "react-icons/io";
import logo from "../assets/icons/icono-logo.png";

interface SidebarProps {
  onMenuClick: (menuId: string) => void;
  activeMenu: string;
  isExpanded: boolean;
  onToggleExpand: (expanded: boolean) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export default function Sidebar({
  onMenuClick,
  activeMenu,
  isExpanded,
  onToggleExpand,
}: SidebarProps) {
  const menuItems: MenuItem[] = [
    { id: "home", label: "Home", icon: <FaHome size={24} /> },
    { id: "dashboard", label: "Dashboard", icon: <MdDashboard size={24} /> },
    { id: "usuarios", label: "Usuarios", icon: <FaUserFriends size={24} /> },
    { id: "co2", label: "CO₂", icon: <BsCloudMinus size={24} /> },
    { id: "rutas", label: "Rutas", icon: <FaBiking size={24} /> },
    { id: "puntos", label: "Puntos", icon: <IoIosStarOutline size={26} /> },
  ];

  const toggleSidebar = () => onToggleExpand(!isExpanded);

  return (
    <div
      className={`${
        isExpanded ? "w-64" : "w-24"
      } bg-green-600 h-screen fixed left-0 top-0 transition-all duration-300 flex flex-col overflow-hidden shadow-lg z-20`}
    >
      {/* Encabezado con logo y botón */}
      <div
        className={`flex items-center justify-between px-4 h-16 bg-green-100 border-b border-green-200 transition-all ${
          isExpanded ? "flex-row" : "flex-col"
        }`}
      >
        <div
          className={`flex items-center justify-center gap-3 flex-1 ${
            isExpanded ? "" : "flex-col"
          }`}
        >
          <img
            src={logo}
            alt="Logo"
            className={`${isExpanded ? "w-10 h-10" : "w-12 h-12"} transition-all`}
          />
          {isExpanded && (
            <span className="text-green-800 font-bold text-sm text-center">
              Movilidad Sostenible
            </span>
          )}
        </div>

        <button
          onClick={toggleSidebar}
          className="text-green-700 hover:text-green-800 transition-all bg-transparent border-none cursor-pointer flex-shrink-0"
          title={isExpanded ? "Contraer menú" : "Expandir menú"}
        >
          {isExpanded ? (
            <FaChevronLeft size={12} />
          ) : (
            <FaChevronRight size={12} />
          )}
        </button>
      </div>

      {/* Menú lateral */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onMenuClick(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-md transition-all duration-200 ${
                  activeMenu === item.id
                    ? "bg-green-700 text-white shadow-md"
                    : "text-white hover:bg-green-500"
                }`}
              >
                <div className="text-white flex justify-center items-center flex-shrink-0 w-6">
                  {item.icon}
                </div>
                {isExpanded && (
                  <span className="text-base font-medium whitespace-nowrap ml-4">{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}



