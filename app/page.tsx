
import Sidebar from "@/src/components/Layout/Sidebar";
import StatsCard from "@/src/components/shared/StatsCard";


import {
  FolderKanban,
  ListTodo,
  CheckCircle,
  Users,
  Settings,
} from "lucide-react";


const stats = [
  {
    title: "Total Projects",
    value: 24,
    change: "+12% this month",
    icon: FolderKanban,
  },
  {
    title: "Total Tasks",
    value: 128,
    change: "+8% this month",
    icon: ListTodo,
  },
  {
    title: "Completed Tasks",
    value: 86,
    change: "+18% this month",
    icon: CheckCircle,
  },
  {
    title: "Team Members",
    value: 12,
    change: "Active members",
    icon: Users,
  },
    {
    title: "Team ss",
    value: 29,
    change: "Deactive members",
    icon: Settings,
  },
];



export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h2>

          <p className="text-gray-500 mt-2">
            Welcome back! Here is your project overview.
          </p>
        </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
          />
        ))}

        </div>
      </section>
    </main>
  );
}
