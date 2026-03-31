import { BsCalendar3, BsChevronLeft, BsChevronRight, BsClock } from "solid-icons/bs";
import { createSignal } from "solid-js";

type CalendarEvent = {
  day: number;
  title: string;
  type: "event" | "exam" | "meeting" | "important";
};

const mockEvents: CalendarEvent[] = [
  { day: 5, title: "Parent-Teacher Meeting", type: "meeting" },
  { day: 7, title: "Math Exam", type: "exam" },
  { day: 10, title: "Science Fair", type: "event" },
  { day: 15, title: "Spring Break", type: "important" },
  { day: 20, title: "Staff Meeting", type: "meeting" },
];

export const MiniCalendar = () => {
  const [currentDate, setCurrentDate] = createSignal(new Date());
  const [selectedDay, setSelectedDay] = createSignal<number | null>(null);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const today = new Date();
  const currentMonth = currentDate().getMonth();
  const currentYear = currentDate().getFullYear();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  const isToday = (day: number) =>
    day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

  const getEventsForDay = (day: number) => mockEvents.filter(e => e.day === day);

  const eventDots = {
    event: "bg-blue-500",
    exam: "bg-red-500",
    meeting: "bg-green-500",
    important: "bg-purple-500",
  };

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let day = 1; day <= daysInMonth; day++) days.push(day);

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  return (
    <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg overflow-hidden">
      {/* Header */}
      <div class="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-6">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-xl font-bold text-white">{monthNames[currentMonth]}</h3>
            <p class="text-sm text-white/70">{currentYear}</p>
          </div>
          <div class="flex items-center space-x-2">
            <button onClick={prevMonth} class="p-2 hover:bg-white/20 rounded-xl transition-colors">
              <BsChevronLeft class="w-5 h-5 text-white" />
            </button>
            <button onClick={nextMonth} class="p-2 hover:bg-white/20 rounded-xl transition-colors">
              <BsChevronRight class="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div class="p-6">
        <div class="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div key={day} class="text-center text-xs font-semibold text-gray-400 py-2 uppercase tracking-wider">{day}</div>
          ))}
        </div>
        <div class="space-y-1">
          {weeks.map((week, wi) => (
            <div key={wi} class="grid grid-cols-7 gap-1">
              {week.map((day, di) => {
                const dayEvents = day ? getEventsForDay(day) : [];
                const isTodayDay = day ? isToday(day) : false;
                const isSelected = day === selectedDay();
                return (
                  <button
                    key={di}
                    onClick={() => day && setSelectedDay(day)}
                    class={`relative h-10 flex flex-col items-center justify-center rounded-xl text-sm transition-all duration-200
                      ${!day ? "" : isTodayDay
                        ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/25"
                        : isSelected
                          ? "bg-blue-50 text-blue-600 font-semibold ring-2 ring-blue-200"
                          : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    <span>{day}</span>
                    {dayEvents.length > 0 && (
                      <div class="flex space-x-0.5 mt-0.5">
                        {dayEvents.slice(0, 3).map((e, ei) => (
                          <div key={ei} class={`w-1 h-1 rounded-full ${isTodayDay ? 'bg-white/80' : eventDots[e.type]}`}></div>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
