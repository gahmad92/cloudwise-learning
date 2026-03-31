import type { RouteSectionProps } from "@solidjs/router";
import { BsGrid, BsCalendar3, BsPerson, BsBook, BsListUl, BsBell, BsBoxArrowRight, BsSearch, BsPeople, BsClipboardCheck, BsBuilding, BsClipboardData } from "solid-icons/bs";
import { A } from "@solidjs/router";
import { createSignal } from "solid-js";

export const AdminLayout = (props: RouteSectionProps) => {
  const [searchOpen, setSearchOpen] = createSignal(false);

  const navItems = [
    { path: "/", icon: BsGrid, label: "Dashboard" },
    { path: "/students", icon: BsPeople, label: "Students" },
    { path: "/employees", icon: BsBuilding, label: "Employees" },
    { path: "/attendance", icon: BsClipboardCheck, label: "Attendance" },
    { path: "/calendar", icon: BsCalendar3, label: "Calendar" },
    { path: "/classes", icon: BsBook, label: "Classes" },
    { path: "/subjects", icon: BsListUl, label: "Subjects" },
    { path: "/exams", icon: BsBell, label: "Exams" },
    { path: "/tests", icon: BsClipboardData, label: "Tests" },
    { path: "/announcements", icon: BsPerson, label: "Announcements" },
  ];

  return (
    <div class="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      {/* Sidebar */}
      <aside class="w-72 bg-white/80 backdrop-blur-xl border-r border-white/50 shadow-lg flex flex-col relative z-10">
        {/* Logo */}
        <div class="p-6 border-b border-gray-100/80">
          <div class="flex items-center space-x-3">
            <div class="w-11 h-11 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <BsGrid class="text-white w-5 h-5" />
            </div>
            <div>
              <h1 class="text-lg font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Cloudwise</h1>
              <p class="text-[10px] font-medium text-gray-400 uppercase tracking-widest">Learning Platform</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav class="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <p class="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-4 mb-3">Main Menu</p>
          {navItems.map((item, index) => (
            <A
              href={item.path}
              end={item.path === "/"}
              class={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-gray-600 transition-all duration-300 group
                ${item.path === "/" ? "" : ""}`}
              activeClass="bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/25"
              inactiveClass="hover:bg-white/60 hover:shadow-sm"
            >
              <div class={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300
                group-[.active]:bg-white/20`}>
                <item.icon class="w-5 h-5" />
              </div>
              <span class="font-medium text-sm">{item.label}</span>
            </A>
          ))}
        </nav>

        {/* User Profile */}
        <div class="p-4 border-t border-gray-100/80">
          <div class="bg-gradient-to-r from-gray-50 to-slate-50 rounded-2xl p-4">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/25">
                A
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-semibold text-gray-800 truncate">Admin User</p>
                <p class="text-xs text-gray-500">Super Admin</p>
              </div>
              <button class="p-2 hover:bg-white/80 rounded-xl transition-colors text-gray-400 hover:text-red-500">
                <BsBoxArrowRight class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main class="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header class="bg-white/60 backdrop-blur-xl border-b border-white/50 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div class="flex items-center space-x-4">
            <div class="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen())}
                class="p-2.5 hover:bg-white/80 rounded-xl transition-all duration-200 text-gray-400 hover:text-gray-600"
              >
                <BsSearch class="w-5 h-5" />
              </button>
              {searchOpen() && (
                <div class="absolute top-full left-0 mt-2 w-80 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-3 animate-scale-in">
                  <div class="relative">
                    <BsSearch class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search anything..."
                      class="w-full pl-10 pr-4 py-2.5 bg-gray-50/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      autofocus
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <button class="relative p-2.5 hover:bg-white/80 rounded-xl transition-all duration-200 text-gray-400 hover:text-gray-600">
              <BsBell class="w-5 h-5" />
              <span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse-soft"></span>
            </button>
            <div class="h-8 w-px bg-gray-200/60"></div>
            <button class="flex items-center space-x-3 pl-2 pr-4 py-1.5 hover:bg-white/60 rounded-xl transition-all duration-200">
              <div class="w-9 h-9 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/20">
                A
              </div>
              <div class="text-left hidden md:block">
                <p class="text-sm font-semibold text-gray-700">Admin</p>
                <p class="text-[10px] text-gray-400 uppercase tracking-wider">Super Admin</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div class="flex-1 overflow-auto p-8">
          {props.children}
        </div>
      </main>
    </div>
  );
};
