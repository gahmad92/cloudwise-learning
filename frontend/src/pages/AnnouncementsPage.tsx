import { BsPlus, BsTrash, BsPencil, BsSearch, BsPeople, BsPerson, BsBook, BsMegaphone, BsEye, BsSend, BsX } from "solid-icons/bs";
import { createSignal } from "solid-js";

type Announcement = {
  id: number;
  title: string;
  content: string;
  target: "all" | "students" | "teachers" | "employees";
  date: string;
  author: string;
  status: "published" | "draft";
  priority?: "low" | "medium" | "high";
};

const mockAnnouncements: Announcement[] = [
  { id: 1, title: "School Closure Notice", content: "Due to severe weather conditions, the school will be closed on April 5th. All classes and activities will resume on April 6th. Please stay safe and check the school portal for updates.", target: "all", date: "2026-04-01", author: "Admin Office", status: "published", priority: "high" },
  { id: 2, title: "Staff Meeting Reminder", content: "Reminder: Monthly staff meeting scheduled for April 8th at 3:00 PM in the main conference room. Agenda includes curriculum review and event planning.", target: "teachers", date: "2026-04-02", author: "Principal Office", status: "published", priority: "medium" },
  { id: 3, title: "Exam Schedule Update", content: "The mid-term examination schedule has been updated. Please check the new dates on the calendar page. Contact the exam committee for any conflicts.", target: "students", date: "2026-04-03", author: "Exam Committee", status: "published", priority: "high" },
  { id: 4, title: "New Library Books", content: "We have received new books in the library including latest editions of textbooks and reference materials. Students and teachers are encouraged to visit and explore the collection.", target: "students", date: "2026-04-04", author: "Librarian", status: "draft", priority: "low" },
  { id: 5, title: "IT System Maintenance", content: "The school management system will undergo maintenance on April 6th from 12:00 AM to 4:00 AM. Please save your work before this time.", target: "employees", date: "2026-04-05", author: "IT Department", status: "published", priority: "medium" },
];

const targetConfig = {
  all: { icon: BsPeople, gradient: "from-blue-500 to-indigo-500", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", label: "All" },
  students: { icon: BsPerson, gradient: "from-green-500 to-emerald-500", bg: "bg-green-50", text: "text-green-600", border: "border-green-200", label: "Students" },
  teachers: { icon: BsBook, gradient: "from-purple-500 to-violet-500", bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200", label: "Teachers" },
  employees: { icon: BsPeople, gradient: "from-orange-500 to-amber-500", bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200", label: "Employees" },
};

const priorityConfig = {
  low: { color: "text-gray-500", bg: "bg-gray-50", border: "border-gray-200", label: "Low" },
  medium: { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "Medium" },
  high: { color: "text-red-600", bg: "bg-red-50", border: "border-red-200", label: "High" },
};

export const AnnouncementsPage = () => {
  const [announcements, setAnnouncements] = createSignal(mockAnnouncements);
  const [searchTerm, setSearchTerm] = createSignal("");
  const [filterTarget, setFilterTarget] = createSignal<string>("all");
  const [showCreateModal, setShowCreateModal] = createSignal(false);

  const filteredAnnouncements = () =>
    announcements().filter((ann) => {
      const matchesSearch =
        ann.title.toLowerCase().includes(searchTerm().toLowerCase()) ||
        ann.content.toLowerCase().includes(searchTerm().toLowerCase());
      const matchesTarget = filterTarget() === "all" || ann.target === filterTarget();
      return matchesSearch && matchesTarget;
    });

  const stats = {
    total: announcements().length,
    published: announcements().filter(a => a.status === "published").length,
    draft: announcements().filter(a => a.status === "draft").length,
  };

  return (
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Announcements</h1>
          <p class="text-gray-500 mt-1">Create and manage announcements for all users</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          class="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium"
        >
          <BsPlus class="w-5 h-5" />
          <span>Create Announcement</span>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm p-4">
          <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p class="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div class="bg-green-50/80 backdrop-blur-xl rounded-2xl border border-green-100 shadow-sm p-4">
          <p class="text-xs font-medium text-green-500 uppercase tracking-wider">Published</p>
          <p class="text-2xl font-bold text-green-600 mt-1">{stats.published}</p>
        </div>
        <div class="bg-amber-50/80 backdrop-blur-xl rounded-2xl border border-amber-100 shadow-sm p-4">
          <p class="text-xs font-medium text-amber-500 uppercase tracking-wider">Drafts</p>
          <p class="text-2xl font-bold text-amber-600 mt-1">{stats.draft}</p>
        </div>
      </div>

      <div class="flex items-center space-x-4">
        <div class="relative flex-1">
          <BsSearch class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search announcements..."
            class="clay-input w-full pl-12 pr-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl"
            onInput={(e) => setSearchTerm(e.currentTarget.value)}
          />
        </div>
        <select
          class="clay-input px-4 py-3 text-sm focus:outline-none bg-white/80 backdrop-blur-xl min-w-[160px]"
          onChange={(e) => setFilterTarget(e.currentTarget.value)}
        >
          <option value="all">All Targets</option>
          <option value="students">Students Only</option>
          <option value="teachers">Teachers Only</option>
          <option value="employees">Employees Only</option>
        </select>
      </div>

      <div class="space-y-4">
        {filteredAnnouncements().length === 0 ? (
          <div class="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg p-12 text-center">
            <BsMegaphone class="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p class="text-gray-500 font-medium">No announcements found</p>
          </div>
        ) : (
          filteredAnnouncements().map((ann) => {
            const config = targetConfig[ann.target];
            const Icon = config.icon;
            const priority = priorityConfig[ann.priority || "low"];

            return (
              <div class="group bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div class="flex items-stretch">
                  <div class={`w-1.5 bg-gradient-to-b ${config.gradient}`}></div>
                  <div class="flex-1 p-6">
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex items-center space-x-4">
                        <div class={`w-12 h-12 bg-gradient-to-br ${config.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                          <Icon class="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div class="flex items-center space-x-2">
                            <h3 class="font-bold text-gray-800">{ann.title}</h3>
                            {ann.priority === "high" && (
                              <span class="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold uppercase rounded-full">Urgent</span>
                            )}
                          </div>
                          <p class="text-sm text-gray-500 mt-0.5">
                            {new Date(ann.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })} • By {ann.author}
                          </p>
                        </div>
                      </div>
                      <div class="flex items-center space-x-2">
                        <span class={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${priority.bg} ${priority.color} border ${priority.border}`}>
                          {priority.label}
                        </span>
                        <span class={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${ann.status === "published" ? "bg-green-50 text-green-600 border border-green-200" : "bg-amber-50 text-amber-600 border border-amber-200"}`}>
                          {ann.status === "published" ? "Published" : "Draft"}
                        </span>
                        <span class={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${config.bg} ${config.text} border ${config.border}`}>
                          {config.label}
                        </span>
                      </div>
                    </div>
                    <p class="text-gray-600 mb-4 ml-16 leading-relaxed">{ann.content}</p>
                    <div class="flex justify-end space-x-2 ml-16 pt-4 border-t border-gray-100">
                      <button class="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
                        <BsEye class="w-4 h-4" />
                        <span>Preview</span>
                      </button>
                      <button class="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                        <BsPencil class="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      {ann.status === "draft" && (
                        <button class="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 rounded-xl transition-colors">
                          <BsSend class="w-4 h-4" />
                          <span>Publish</span>
                        </button>
                      )}
                      <button class="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                        <BsTrash class="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showCreateModal() && (
        <div class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowCreateModal(false)}>
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl animate-scale-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div class="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white rounded-t-3xl z-10">
              <div>
                <h3 class="text-lg font-bold text-gray-800">Create Announcement</h3>
                <p class="text-sm text-gray-500 mt-0.5">Send announcement to students, teachers, or employees</p>
              </div>
              <button onClick={() => setShowCreateModal(false)} class="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <BsX class="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div class="p-6 space-y-5">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
                <input type="text" placeholder="Enter announcement title" class="clay-input w-full px-4 py-3 text-sm focus:outline-none" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Target Audience</label>
                  <select class="clay-input w-full px-4 py-3 text-sm focus:outline-none bg-white">
                    <option value="all">All Users</option>
                    <option value="students">Students Only</option>
                    <option value="teachers">Teachers Only</option>
                    <option value="employees">Employees Only</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Priority</label>
                  <select class="clay-input w-full px-4 py-3 text-sm focus:outline-none bg-white">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-1.5">Content</label>
                <textarea placeholder="Write your announcement here..." rows="5" class="clay-input w-full px-4 py-3 text-sm focus:outline-none resize-none"></textarea>
              </div>
              <div class="flex items-center space-x-3">
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" class="w-4 h-4 rounded text-blue-500 focus:ring-blue-500" />
                  <span class="text-sm text-gray-600">Save as draft</span>
                </label>
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" class="w-4 h-4 rounded text-blue-500 focus:ring-blue-500" />
                  <span class="text-sm text-gray-600">Send notification</span>
                </label>
              </div>
            </div>
            <div class="p-6 border-t border-gray-100 flex items-center justify-end space-x-3 sticky bottom-0 bg-white rounded-b-3xl">
              <button onClick={() => setShowCreateModal(false)} class="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                Cancel
              </button>
              <button class="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-lg shadow-blue-500/25 text-sm font-medium hover:shadow-xl transition-all duration-300">
                Publish Announcement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
