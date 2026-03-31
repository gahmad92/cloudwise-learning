import { BsPeople, BsPersonBadge, BsPersonCheck, BsPersonX } from "solid-icons/bs";

interface StatsWidgetProps {
  title: string;
  value: string | number;
  icon: "students" | "employees" | "teachers" | "absent";
  gradient?: string;
  shadowColor?: string;
  trend?: { value: string; positive: boolean };
}

const iconMap = {
  students: BsPeople,
  employees: BsPersonBadge,
  teachers: BsPersonCheck,
  absent: BsPersonX,
};

const defaults = {
  students: { gradient: "bg-gradient-to-br from-blue-500 to-indigo-500", shadow: "shadow-blue-500/25" },
  employees: { gradient: "bg-gradient-to-br from-emerald-500 to-teal-500", shadow: "shadow-emerald-500/25" },
  teachers: { gradient: "bg-gradient-to-br from-violet-500 to-purple-500", shadow: "shadow-violet-500/25" },
  absent: { gradient: "bg-gradient-to-br from-red-500 to-rose-500", shadow: "shadow-red-500/25" },
};

export const StatsWidget = ({ title, value, icon, gradient, shadowColor, trend }: StatsWidgetProps) => {
  const Icon = iconMap[icon];
  const d = defaults[icon];
  const g = gradient || d.gradient;
  const s = shadowColor || d.shadow;

  return (
    <div class="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group">
      <div class={`absolute -top-8 -right-8 w-24 h-24 ${g} rounded-full opacity-10 group-hover:scale-150 transition-transform duration-300`}></div>
      <div class={`absolute -bottom-4 -left-4 w-16 h-16 ${g} rounded-full opacity-5 group-hover:scale-150 transition-transform duration-300 delay-75`}></div>

      <div class="relative">
        <div class="flex items-start justify-between mb-4">
          <div class={`w-12 h-12 ${g} rounded-2xl flex items-center justify-center shadow-lg ${s}`}>
            <Icon class="w-6 h-6 text-white" />
          </div>
          {trend && (
            <div class={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold ${trend.positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              <span>{trend.positive ? '↑' : '↓'}</span>
              <span>{trend.value}</span>
            </div>
          )}
        </div>

        <p class="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p class="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{value}</p>

        <div class="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div class={`h-full ${g} rounded-full transition-all duration-1000`} style={`width: ${typeof value === 'number' ? Math.min(value, 100) : 75}%`}></div>
        </div>
      </div>
    </div>
  );
};
