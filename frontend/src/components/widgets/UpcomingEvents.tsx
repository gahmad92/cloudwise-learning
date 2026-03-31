import { BsCalendar3, BsBell, BsPeople, BsCalendarCheck, BsClock, BsArrowRight } from "solid-icons/bs";
import { A } from "@solidjs/router";

type Event = {
  id: number;
  title: string;
  date: string;
  type: "event" | "exam" | "meeting" | "important";
  time: string;
  location?: string;
};

const mockEvents: Event[] = [
  { id: 1, title: "Parent-Teacher Meeting", date: "2026-04-05", type: "meeting", time: "10:00 AM", location: "Main Hall" },
  { id: 2, title: "Math Exam - Grade 10", date: "2026-04-07", type: "exam", time: "9:00 AM", location: "Room 201" },
  { id: 3, title: "Staff Meeting", date: "2026-04-08", type: "meeting", time: "3:00 PM", location: "Conference Room" },
  { id: 4, title: "Science Fair", date: "2026-04-10", type: "event", time: "All Day", location: "Science Block" },
  { id: 5, title: "Spring Break", date: "2026-04-15", type: "important", time: "All Day" },
];

const eventConfig = {
  event: { icon: BsCalendarCheck, gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-500" },
  exam: { icon: BsBell, gradient: "from-red-500 to-pink-500", bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500" },
  meeting: { icon: BsPeople, gradient: "from-green-500 to-emerald-500", bg: "bg-green-50", text: "text-green-600", dot: "bg-green-500" },
  important: { icon: BsCalendar3, gradient: "from-purple-500 to-violet-500", bg: "bg-purple-50", text: "text-purple-600", dot: "bg-purple-500" },
};

export const UpcomingEvents = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcomingEvents = [...mockEvents]
    .filter((event) => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg overflow-hidden">
      {/* Header */}
      <div class="p-6 border-b border-gray-100/80 flex items-center justify-between">
        <div>
          <h3 class="text-lg font-bold text-gray-800">Upcoming Events</h3>
          <p class="text-sm text-gray-500 mt-0.5">{upcomingEvents.length} events this month</p>
        </div>
        <A href="/calendar" class="flex items-center space-x-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
          <span>View All</span>
          <BsArrowRight class="w-4 h-4" />
        </A>
      </div>

      {/* Events List */}
      <div class="p-4 space-y-2 max-h-[400px] overflow-y-auto">
        {upcomingEvents.slice(0, 5).map((event, index) => {
          const config = eventConfig[event.type];
          const Icon = config.icon;
          const eventDate = new Date(event.date);

          return (
            <div class="group flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50/80 transition-all duration-300 cursor-pointer">
              {/* Date Badge */}
              <div class={`w-14 h-14 ${config.bg} rounded-2xl flex flex-col items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                <span class={`text-lg font-bold ${config.text}`}>{eventDate.getDate()}</span>
                <span class="text-[10px] font-medium text-gray-400 uppercase">{eventDate.toLocaleDateString(undefined, { month: 'short' })}</span>
              </div>

              {/* Event Info */}
              <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-2">
                  <div class={`w-2 h-2 rounded-full ${config.dot}`}></div>
                  <h4 class="font-semibold text-gray-800 truncate">{event.title}</h4>
                </div>
                <div class="flex items-center space-x-3 mt-1.5">
                  <div class="flex items-center space-x-1 text-gray-400">
                    <BsClock class="w-3 h-3" />
                    <span class="text-xs">{event.time}</span>
                  </div>
                  {event.location && (
                    <span class="text-xs text-gray-400">• {event.location}</span>
                  )}
                </div>
              </div>

              {/* Icon */}
              <div class={`w-9 h-9 bg-gradient-to-br ${config.gradient} rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg`}>
                <Icon class="w-4 h-4 text-white" />
              </div>
            </div>
          );
        })}
        {upcomingEvents.length === 0 && (
          <div class="text-center py-12">
            <BsCalendar3 class="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p class="text-gray-400 font-medium">No upcoming events</p>
            <p class="text-sm text-gray-300 mt-1">Events will appear here when scheduled</p>
          </div>
        )}
      </div>
    </div>
  );
};
