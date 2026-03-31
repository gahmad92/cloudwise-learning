import { BsPlus, BsTrash, BsPencil, BsSearch, BsCalendar3, BsClock, BsBook, BsPerson, BsCheckCircle, BsXCircle, BsHourglassSplit } from "solid-icons/bs";
import { createSignal } from "solid-js";

type Exam = {
  id: number;
  name: string;
  subject: string;
  grade: string;
  date: string;
  time: string;
  duration: string;
  status: "scheduled" | "completed" | "cancelled";
  totalStudents?: number;
};

const mockExams: Exam[] = [
  { id: 1, name: "Mid-Term Mathematics", subject: "Mathematics", grade: "10", date: "2026-04-15", time: "09:00 AM", duration: "2 hours", status: "scheduled", totalStudents: 120 },
  { id: 2, name: "Physics Practical", subject: "Physics", grade: "11", date: "2026-04-18", time: "10:00 AM", duration: "1.5 hours", status: "scheduled", totalStudents: 85 },
  { id: 3, name: "Chemistry Theory", subject: "Chemistry", grade: "10", date: "2026-04-20", time: "11:00 AM", duration: "2 hours", status: "scheduled", totalStudents: 115 },
  { id: 4, name: "English Literature", subject: "English Literature", grade: "9", date: "2026-03-25", time: "09:00 AM", duration: "1.5 hours", status: "completed", totalStudents: 130 },
  { id: 5, name: "History Final", subject: "History", grade: "12", date: "2026-03-28", time: "10:00 AM", duration: "2 hours", status: "completed", totalStudents: 95 },
  { id: 6, name: "Biology Mid-Term", subject: "Biology", grade: "11", date: "2026-04-22", time: "02:00 PM", duration: "2 hours", status: "scheduled", totalStudents: 100 },
  { id: 7, name: "Computer Science Practical", subject: "Computer Science", grade: "10", date: "2026-03-20", time: "09:00 AM", duration: "1 hour", status: "cancelled", totalStudents: 110 },
];

const statusConfig = {
  scheduled: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", icon: BsHourglassSplit, gradient: "from-blue-500 to-indigo-500" },
  completed: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", icon: BsCheckCircle, gradient: "from-green-500 to-emerald-500" },
  cancelled: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", icon: BsXCircle, gradient: "from-red-500 to-pink-500" },
};

export const ExamsPage = () => {
  const [exams, setExams] = createSignal(mockExams);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [filterStatus, setFilterStatus] = createSignal<string>("all");

  const filteredExams = () =>
    exams().filter((exam) => {
      const matchesSearch = exam.name.toLowerCase().includes(searchTerm().toLowerCase()) || exam.subject.toLowerCase().includes(searchTerm().toLowerCase());
      const matchesStatus = filterStatus() === "all" || exam.status === filterStatus();
      return matchesSearch && matchesStatus;
    });

  const stats = {
    total: exams().length,
    scheduled: exams().filter(e => e.status === "scheduled").length,
    completed: exams().filter(e => e.status === "completed").length,
    cancelled: exams().filter(e => e.status === "cancelled").length,
  };

  return (
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Exams</h1>
          <p class="text-gray-500 mt-1">Manage examinations and schedules</p>
        </div>
        <button class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium">
          <BsPlus class="w-5 h-5" />
          <span>Add Exam</span>
        </button>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div class="bg-blue-50/80 backdrop-blur-xl rounded-2xl border border-blue-100 shadow-sm p-4">
          <p class="text-xs font-medium text-blue-500 uppercase tracking-wider">Scheduled</p>
          <p class="text-2xl font-bold text-blue-600 mt-1">{stats.scheduled}</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Completed</p>
          <p class="text-2xl font-bold text-green-600 mt-1">{stats.completed}</p>
        </div>
        <div class="bg-red-50/80 backdrop-blur-xl rounded-2xl border border-red-100 shadow-sm p-4">
          <p class="text-xs font-medium text-red-500 uppercase tracking-wider">Cancelled</p>
          <p class="text-2xl font-bold text-red-600 mt-1">{stats.cancelled}</p>
        </div>
      </div>

      <div class="flex items-center space-x-4">
        <div class="relative flex-1">
          <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search exams..."
            class="clay-input w-full pl-12 pr-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
            onInput={(e) => setSearchTerm(e.currentTarget.value)}
          />
        </div>
        <select
          class="clay-input px-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[160px]"
          onChange={(e) => setFilterStatus(e.currentTarget.value)}
        >
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div class="space-y-4">
        {filteredExams().length === 0 ? (
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg p-12 text-center">
            <BsBook class="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p class="text-gray-500 font-medium">No exams found</p>
          </div>
        ) : (
          filteredExams().map((exam) => {
            const config = statusConfig[exam.status];
            const StatusIcon = config.icon;
            return (
              <div class="group bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div class="flex items-stretch">
                  <div class={`w-1.5 bg-gradient-to-b ${config.gradient}`}></div>
                  <div class="flex-1 p-6">
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <div class="flex items-center space-x-3 mb-2">
                          <h3 class="text-lg font-bold text-gray-800">{exam.name}</h3>
                          <span class={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 ${config.bg} ${config.text} border ${config.border}`}>
                            <StatusIcon class="w-3 h-3" />
                            <span class="capitalize">{exam.status}</span>
                          </span>
                        </div>
                        <div class="flex items-center flex-wrap gap-4 text-sm text-gray-500">
                          <div class="flex items-center space-x-1.5">
                            <BsBook class="w-4 h-4 text-gray-400" />
                            <span>{exam.subject}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsPerson class="w-4 h-4 text-gray-400" />
                            <span>Grade {exam.grade}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsCalendar3 class="w-4 h-4 text-gray-400" />
                            <span>{new Date(exam.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                          <div class="flex items-center space-x-1.5">
                            <BsClock class="w-4 h-4 text-gray-400" />
                            <span>{exam.time} ({exam.duration})</span>
                          </div>
                          {exam.totalStudents && (
                            <div class="flex items-center space-x-1.5">
                              <BsPerson class="w-4 h-4 text-gray-400" />
                              <span>{exam.totalStudents} students</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div class="flex items-center space-x-1 ml-4">
                        <button class="p-2.5 hover:bg-blue-50 rounded-xl transition-colors text-blue-600">
                          <BsPencil class="w-4 h-4" />
                        </button>
                        <button class="p-2.5 hover:bg-red-50 rounded-xl transition-colors text-red-600">
                          <BsTrash class="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
