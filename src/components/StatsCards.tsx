import { Users, GraduationCap, BookOpen, DollarSign } from 'lucide-react';

const stats = [
  {
    name: 'Total Students',
    value: '1,234',
    change: '+12%',
    changeType: 'positive',
    icon: Users,
    color: 'bg-blue-500',
  },
  {
    name: 'Total Teachers',
    value: '45',
    change: '+8%',
    changeType: 'positive',
    icon: GraduationCap,
    color: 'bg-green-500',
  },
  {
    name: 'Total Courses',
    value: '28',
    change: '+3%',
    changeType: 'positive',
    icon: BookOpen,
    color: 'bg-purple-500',
  },
  {
    name: 'Revenue',
    value: '$45,678',
    change: '+15%',
    changeType: 'positive',
    icon: DollarSign,
    color: 'bg-orange-500',
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.name} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              <p className={`text-sm mt-2 ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change} from last month
              </p>
            </div>
            <div className={`p-3 rounded-full ${stat.color}`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
