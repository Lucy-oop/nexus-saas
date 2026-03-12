import { motion } from "framer-motion";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from "recharts";
import { Activity, CreditCard, Database, Users, Zap } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

// --- Mock Data ---
const revenueData = [
  { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Feb", total: Math.floor(Math.random() * 5000) + 2000 },
  { name: "Mar", total: Math.floor(Math.random() * 5000) + 2000 },
  { name: "Apr", total: Math.floor(Math.random() * 5000) + 3000 },
  { name: "May", total: Math.floor(Math.random() * 5000) + 4000 },
  { name: "Jun", total: Math.floor(Math.random() * 5000) + 5000 },
  { name: "Jul", total: Math.floor(Math.random() * 5000) + 6000 },
];

const aiUsageData = [
  { time: "00:00", requests: 120 }, { time: "04:00", requests: 300 },
  { time: "08:00", requests: 800 }, { time: "12:00", requests: 1500 },
  { time: "16:00", requests: 2100 }, { time: "20:00", requests: 1100 },
  { time: "24:00", requests: 400 },
];

export default function DashboardPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-[calc(100vh-4rem)] bg-slate-50/50 dark:bg-black/20 p-4 md:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8 mt-16 lg:mt-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-slate-500">Welcome back. Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" size="sm">
              <Database className="mr-2 h-4 w-4" /> Export Data
            </Button>
            <Button size="sm">
              <Zap className="mr-2 h-4 w-4" /> Upgrade Plan
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-l-4 border-l-indigo-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Total Revenue</p>
                <h3 className="text-2xl font-bold">$45,231.89</h3>
              </div>
              <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 rounded-lg">
                <CreditCard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 font-medium flex items-center">+20.1%</span>
              <span className="text-slate-500 ml-2">from last month</span>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Active Subscriptions</p>
                <h3 className="text-2xl font-bold">+2,350</h3>
              </div>
              <div className="p-2 bg-purple-100 dark:bg-purple-500/20 rounded-lg">
                <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 font-medium flex items-center">+15.2%</span>
              <span className="text-slate-500 ml-2">from last month</span>
            </div>
          </Card>
          
          <Card className="p-6 border-l-4 border-l-indigo-500"> {/* Added border to match layout intent */}
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">API Requests</p>
                <h3 className="text-2xl font-bold">1.2M</h3>
              </div>
              <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 font-medium flex items-center">+8.4%</span>
              <span className="text-slate-500 ml-2">from last month</span>
            </div>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="mb-6">
              <h3 className="font-semibold text-lg">Revenue Overview</h3>
              <p className="text-sm text-slate-500">Monthly recurring revenue (MRR)</p>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "none", borderRadius: "8px", color: "#fff" }}
                    itemStyle={{ color: "#fff" }}
                  />
                  <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-6">
              <h3 className="font-semibold text-lg">AI Compute Usage</h3>
              <p className="text-sm text-slate-500">Requests processed today</p>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={aiUsageData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#888888" }} />
                  <Tooltip 
                    cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
                    contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "none", borderRadius: "8px", color: "#fff" }}
                  />
                  <Bar dataKey="requests" fill="#a855f7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}