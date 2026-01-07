import {
  BarChart3,
  Calendar,
  ClipboardList,
  FileSpreadsheet,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="w-62 h-full bg-zinc-900 p-4 space-y-6">
      {/* logo */}
      <div className="flex items-center space-x-1">
        <ClipboardList size={24} className="text-pink-500" />
        <h1 className="text-2xl font-semibold bg-gradient-to-l from-pink-400 to-orange-500 bg-clip-text text-transparent">
          exam schedule
        </h1>
      </div>

      <div className="space-y-3">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `flex text-md gap-2 py-2 rounded items-center justify-center
     ${
       isActive
         ? "bg-zinc-700 text-white"
         : "bg-zinc-800 text-gray-200 hover:bg-zinc-700"
     }`
          }
        >
          <FileSpreadsheet size={16} />
          Excel
        </NavLink>

        <NavLink
          to={"/exam-calendar"}
          className={({ isActive }) =>
            `flex text-md gap-2 py-2 rounded items-center justify-center
     ${
       isActive
         ? "bg-zinc-700 text-white"
         : "bg-zinc-800 text-gray-200 hover:bg-zinc-700"
     }`
          }
        >
          <Calendar size={16} />
          Calendar
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
