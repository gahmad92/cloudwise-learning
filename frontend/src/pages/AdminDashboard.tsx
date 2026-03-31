import { StatsWidget } from "../components/widgets/StatsWidget";
import { MiniCalendar } from "../components/widgets/MiniCalendar";
import { UpcomingEvents } from "../components/widgets/UpcomingEvents";
import { BsBarChart, BsCalendarCheck, BsBell } from "solid-icons/bs";

export const AdminDashboard = () => {
  return (
    <div class="space-y-6">
      {/* Header */}
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900 tracking-tight">
            Dashboard
          </h1>
          <p class="text-sm text-gray-500">Overview of your platform</p>
        </div>

        <div class="flex items-center gap-2">
          <button class="px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            Export
          </button>
          <button class="px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition">
            + Action
          </button>
        </div>
      </div>

      {/* Stats */}
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsWidget title="Students" value="1,245" icon="students" /> 
        <StatsWidget title="Employees" value="89" icon="employees" />
        <StatsWidget title="Teachers" value="67" icon="teachers" />
        <StatsWidget title="Absent students" value="12" icon="absent" />
      </div>

      {/* Main Section */}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2">
          <MiniCalendar />
        </div>
        <UpcomingEvents />
      </div>

      {/* Bottom Cards */}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Attendance */}
        <div class="bg-white border border-gray-200/60 rounded-2xl p-4">
          <div class="flex items-center justify-between mb-3">
            <BsBarChart class="w-4 h-4 text-gray-500" />
            <span class="text-[10px] font-medium text-green-600">+15%</span>
          </div>

          <h3 class="text-lg font-semibold text-gray-900">94.2%</h3>
          <p class="text-xs text-gray-500">Attendance</p>

          <div class="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gray-900 rounded-full w-[94%]" />
          </div>
        </div>

        {/* Events */}
        <div class="bg-white border border-gray-200/60 rounded-2xl p-4">
          <div class="flex items-center justify-between mb-3">
            <BsCalendarCheck class="w-4 h-4 text-gray-500" />
            <span class="text-[10px] text-gray-500">This week</span>
          </div>

          <h3 class="text-lg font-semibold text-gray-900">8</h3>
          <p class="text-xs text-gray-500">Events</p>

          <div class="mt-3 flex gap-1">
            {Array(8)
              .fill(0)
              .map(() => (
                <div class="flex-1 h-1.5 bg-gray-300 rounded-full"></div>
              ))}
          </div>
        </div>

        {/* Announcements */}
        <div class="bg-white border border-gray-200/60 rounded-2xl p-4">
          <div class="flex items-center justify-between mb-3">
            <BsBell class="w-4 h-4 text-gray-500" />
            <span class="text-[10px] font-medium text-orange-600">3 new</span>
          </div>

          <h3 class="text-lg font-semibold text-gray-900">12</h3>
          <p class="text-xs text-gray-500">Announcements</p>

          <div class="mt-3 space-y-1 text-xs text-gray-500">
            <div>Students (5)</div>
            <div>Teachers (4)</div>
            <div>All (3)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
