import {
  BarChart3,
  Calendar,
  ClipboardList,
  File,
  FileSpreadsheet,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="w-64 h-full bg-white border-r border-slate-200 p-4 space-y-6">
      <div className="flex items-center space-x-2 px-2 pb-4 border-b border-b-slate-100">
        <ClipboardList size={26} className="text-pink-400" />
        <h1 className="text-xl font-semibold bg-gradient-to-r from-pink-400 to-orange-500 bg-clip-text text-transparent">
          Exam Schedule
        </h1>
      </div>

      <div className="space-y-2">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
            ${
              isActive
                ? "bg-indigo-50 text-zinc-700 "
                : "text-slate-600 hover:bg-slate-100"
            }`
          }
        >
          <FileSpreadsheet size={18} />
          Excel
        </NavLink>

        <NavLink
          to={"/exam-calendar"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
            ${
              isActive
                ? "bg-indigo-50 text-zinc-700"
                : "text-slate-600 hover:bg-slate-100"
            }`
          }
        >
          <Calendar size={18} />
          Calendar
        </NavLink>

        <NavLink
          to={"/docs"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
            ${
              isActive
                ? "bg-indigo-50 text-zinc-700"
                : "text-slate-600 hover:bg-slate-100"
            }`
          }
        >
          <File size={18} />
          Docs
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
