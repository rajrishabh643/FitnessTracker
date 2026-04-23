import {
  Activity,
  Home,
  User,
  Utensils,
 
} from "lucide-react";

import { NavLink } from "react-router-dom";

const BottomNav = () => {
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/food", label: "Food", icon: Utensils },
    { path: "/activity", label: "Activity", icon: Activity },
    { path: "/profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700 p-4 flex justify-around pb-safe lg:hidden transition-colors duration-300">
      
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 ${
                isActive ? "text-blue-500" : "text-gray-500"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs  font-medium">{item.label}</span>
          </NavLink>
        ))}
  
    </nav>
  );
};

export default BottomNav;
