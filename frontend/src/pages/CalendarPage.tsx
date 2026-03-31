import { BsCalendar3, BsChevronLeft, BsChevronRight, BsPlus, BsClock, BsGeoAlt, BsX } from "solid-icons/bs";
import { createSignal } from "solid-js";

type CalendarEvent = {
  id: number;
  title: string;
  date: string;
  type: "event" | "exam" | "meeting" | "important";
  time: string;
  location?: string;
  description?: string;
};

const mockEvents: CalendarEvent[] = [
  { id: 1, title: "Staff Meeting", date: "2026-03-31", type: "meeting", time: "10:00 AM - 11:30 AM", location: "Conference Room A", description: "Monthly staff coordination meeting" },
  { id: 2, title: "Math Mid-Term Exam", date: "2026-04-05", type: "exam", time: "9:00 AM - 11:00 AM", location: "Room 201", description: "Mid-term examination for Grade 10" },
  { id: 3, title: "Annual Science Fair", date: "2026-04-10", type: "event", time: "9:00 AM - 4:00 PM", location: "Science Block", description: "Students showcase science projects" },
  { id: 4, title: "Parent-Teacher Meeting", date: "2026-04-15", type: "meeting", time: "2:00 PM - 5:00 PM", location: "Main Hall", description: "Discuss student progress with parents" },
  { id: 5, title: "Spring Break Begins", date: "2026-04-20", type: "important", time: "All Day", description: "School closed for spring break" },
  { id: 6, title: "Sports Day", date: "2026-04-25", type: "event", time: "8:00 AM - 3:00 PM", location: "Sports Ground", description: "Annual inter-house sports competition" },
];

export const CalendarPage = () => {
  const [currentDate, setCurrentDate] = createSignal(new Date());
  const [selectedDay, setSelectedDay] = createSignal<number | null>(null);
  const [showAddModal, setShowAddModal] = createSignal(false);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const today = new Date();
  const currentMonth = currentDate().getMonth();
  const currentYear = currentDate().getFullYear();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  const isToday = (day: number) => day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

  const getEventsForDay = (day: number) =>
    mockEvents.filter((e) => {
      const d = new Date(e.date);
      return d.getDate() === day && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

  const eventConfig = {
    event: { gradient: "from-blue-500 to-cyan-500", bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-500", border: "border-blue-200" },
    exam: { gradient: "from-red-500 to-pink-500", bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", border: "border-red-200" },
    meeting: { gradient: "from-green-500 to-emerald-500", bg: "bg-green-50", text: "text-green-600", dot: "bg-green-500", border: "border-green-200" },
    important: { gradient: "from-purple-500 to-violet-500", bg: "bg-purple-50", text: "text-purple-600", dot: "bg-purple-500", border: "border-purple-200" },
  };

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let day = 1; day <= daysInMonth; day++) days.push(day);

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  const selectedDayEvents = selectedDay()
    ? mockEvents.filter((e) => {
        const d = new Date(e.date);
        return d.getDate() === selectedDay() && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
    : [];

  const todayEvents = mockEvents.filter((e) => {
    const d = new Date(e.date);
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  });

  const displayEvents = selectedDay() ? selectedDayEvents : todayEvents;

  return (
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Calendar</h1>
          <p class="text-gray-500 mt-1">Manage events, exams, and meetings</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium"
        >
          <BsPlus class="w-5 h-5" />
          <span>Add Event</span>
        </button>
      </div>

      <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg overflow-hidden">
        <div class="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <button onClick={prevMonth} class="p-2.5 hover:bg-white/20 rounded-xl transition-colors">
                <BsChevronLeft class="w-5 h-5 text-white" />
              </button>
              <h2 class="text-xl font-bold text-white">{monthNames[currentMonth]} {currentYear}</h2>
              <button onClick={nextMonth} class="p-2.5 hover:bg-white/20 rounded-xl transition-colors">
                <BsChevronRight class="w-5 h-5 text-white" />
              </button>
            </div>
            <button
              onClick={() => { setCurrentDate(new Date()); setSelectedDay(today.getDate()); }}
              class="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-white text-sm font-medium transition-colors backdrop-blur-sm"
            >
              Today
            </button>
          </div>
        </div>

        <div class="p-6">
          <div class="grid grid-cols-7 gap-2 mb-3">
            {dayNames.map((day) => (
              <div key={day} class="text-center text-xs font-semibold text-gray-400 py-2 uppercase tracking-wider">{day}</div>
            ))}
          </div>
          <div class="space-y-2">
            {weeks.map((week, wi) => (
              <div key={wi} class="grid grid-cols-7 gap-2">
                {week.map((day, di) => {
                  const dayEvents = day ? getEventsForDay(day) : [];
                  const isTodayDay = day ? isToday(day) : false;
                  const isSelected = day === selectedDay();
                  return (
                    <button
                      key={di}
                      onClick={() => day && setSelectedDay(day)}
                      class={`relative min-h-[90px] rounded-2xl p-2 border-2 transition-all duration-300 text-left
                        ${!day ? "border-transparent" : ""}
                        ${isTodayDay ? "border-blue-400 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md shadow-blue-500/10" : ""}
                        ${isSelected && !isTodayDay ? "border-indigo-300 bg-indigo-50/50 shadow-md" : ""}
                        ${!isTodayDay && !isSelected && day ? "border-gray-100 hover:border-gray-200 hover:bg-gray-50/50" : ""}`}
                    >
                      {day && (
                        <>
                          <span class={`text-sm font-semibold ${isTodayDay ? "text-blue-600" : "text-gray-700"}`}>{day}</span>
                          <div class="mt-1.5 space-y-1">
                            {dayEvents.slice(0, 3).map((event, ei) => (
                              <div key={ei} class={`text-[10px] font-medium px-1.5 py-0.5 rounded-md truncate ${eventConfig[event.type].bg} ${eventConfig[event.type].text}`}>
                                {event.title}
                              </div>
                            ))}
                            {dayEvents.length > 3 && (
                              <div class="text-[10px] text-gray-400 font-medium">+{dayEvents.length - 3} more</div>
                            )}
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-bold text-gray-800">
              {selectedDay()
                ? `${monthNames[currentMonth]} ${selectedDay()}, ${currentYear}`
                : "Today's Schedule"}
            </h3>
            <p class="text-sm text-gray-500 mt-0.5">
              {displayEvents.length} event{displayEvents.length !== 1 ? 's' : ''} scheduled
            </p>
          </div>
        </div>

        <div class="space-y-4">
          {displayEvents.length === 0 ? (
            <div class="text-center py-12">
              <div class="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BsCalendar3 class="w-8 h-8 text-gray-300" />
              </div>
              <p class="text-gray-500 font-medium">No events scheduled</p>
              <p class="text-sm text-gray-400 mt-1">Click "Add Event" to create one</p>
            </div>
          ) : (
            displayEvents.map((event) => {
              const config = eventConfig[event.type];
              return (
                <div class={`group flex items-start space-x-4 p-5 rounded-2xl border-2 ${config.border} ${config.bg} hover:shadow-md transition-all duration-300`}>
                  <div class={`w-1.5 h-full min-h-[60px] bg-gradient-to-b ${config.gradient} rounded-full flex-shrink-0`}></div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                      <h4 class="font-bold text-gray-800">{event.title}</h4>
                      <span class={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${config.bg} ${config.text} border ${config.border}`}>
                        {event.type}
                      </span>
                    </div>
                    <div class="flex items-center space-x-4 mt-2">
                      <div class="flex items-center space-x-1.5 text-gray-500">
                        <BsClock class="w-4 h-4" />
                        <span class="text-sm">{event.time}</span>
                      </div>
                      {event.location && (
                        <div class="flex items-center space-x-1.5 text-gray-500">
                          <BsGeoAlt class="w-4 h-4" />
                          <span class="text-sm">{event.location}</span>
                        </div>
                      )}
                    </div>
                    {event.description && (
                      <p class="text-sm text-gray-500 mt-2">{event.description}</p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {showAddModal() && (
        <div class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div class="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 class="text-lg font-bold text-gray-800">Add New Event</h3>
              <button onClick={() => setShowAddModal(false)} class="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <BsX class="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div class="p-6 space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">Event Title</label>
                <input type="text" placeholder="Enter event title" class="clay-input w-full px-4 py-3 text-sm focus:outline-none" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
                  <input type="date" class="clay-input w-full px-4 py-3 text-sm focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1.5">Time</label>
                  <input type="text" placeholder="e.g. 9:00 AM - 11:00 AM" class="clay-input w-full px-4 py-3 text-sm focus:outline-none" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                  <select class="clay-input w-full px-4 py-3 text-sm focus:outline-none bg-white">
                    <option value="event">Event</option>
                    <option value="exam">Exam</option>
                    <option value="meeting">Meeting</option>
                    <option value="important">Important</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                  <input type="text" placeholder="Enter location" class="clay-input w-full px-4 py-3 text-sm focus:outline-none" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea placeholder="Enter event description" rows="3" class="clay-input w-full px-4 py-3 text-sm focus:outline-none resize-none"></textarea>
              </div>
            </div>
            <div class="p-6 border-t border-gray-100 flex items-center justify-end space-x-3">
              <button onClick={() => setShowAddModal(false)} class="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                Cancel
              </button>
              <button class="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 text-sm font-medium hover:shadow-xl transition-all duration-300">
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
