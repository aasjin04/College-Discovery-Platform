"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  ChevronRight,
  History,
  Library,
  Search,
  GraduationCap,
  Building2,
  MapPin,
  Star,
  Bell,
  TrendingUp,
  Bookmark,
  Sparkles,
} from "lucide-react";

// TYPES
type QuickAction = {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
};

type Activity = {
  title: string;
  time: string;
};

type Service = {
  icon: React.ElementType;
  title: string;
  description: string;
};

const quickActions: QuickAction[] = [
  {
    icon: GraduationCap,
    title: "Top Colleges",
    description: "Explore rankings & reviews",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Building2,
    title: "Compare Colleges",
    description: "Compare fees & placements",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: MapPin,
    title: "Find By City",
    description: "Search nearby campuses",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: Star,
    title: "Student Reviews",
    description: "Real student experiences",
    gradient: "from-orange-500 to-yellow-500",
  },
];

const recentActivity: Activity[] = [
  {
    title: "Compared IIT Delhi & IIT Bombay",
    time: "2 hours ago",
  },
  {
    title: "Saved Graphic Era University",
    time: "Yesterday",
  },
  {
    title: "Viewed CSE placement statistics",
    time: "2 days ago",
  },
];

const services: Service[] = [
  {
    icon: GraduationCap,
    title: "College Predictor",
    description: "Find best colleges based on rank",
  },
  {
    icon: Building2,
    title: "Admission Guidance",
    description: "Get counselling & admission support",
  },
  {
    icon: TrendingUp,
    title: "Placement Insights",
    description: "Explore packages & recruiters",
  },
];

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-6 md:p-8 text-white shadow-2xl"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 right-0 h-72 w-72 bg-violet-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 h-72 w-72 bg-cyan-500/10 blur-3xl rounded-full" />

      {/* HEADER */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-violet-400" />

            <span className="text-sm text-violet-300 font-medium">
              AI Powered Dashboard
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Discover Your
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Dream College
            </span>
          </h1>

          <p className="text-zinc-400 mt-3 max-w-2xl">
            Search colleges, compare placements, explore student reviews &
            find the best career path.
          </p>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">
          <button className="relative bg-zinc-900/80 border border-zinc-800 hover:border-violet-500/50 transition p-3 rounded-2xl">
            <Bell className="w-5 h-5" />

            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3 bg-zinc-900/80 border border-zinc-800 rounded-2xl px-4 py-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <p className="font-semibold">Aastha</p>
              <p className="text-xs text-zinc-400">
                BTech CSE Student
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="relative z-10 mb-10">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />

        <input
          type="text"
          placeholder="Search colleges, exams, courses..."
          className="w-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl py-4 pl-14 pr-5 text-white placeholder:text-zinc-500 outline-none focus:border-violet-500 transition-all"
        />
      </div>

      {/* STATS */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Colleges", value: "500+" },
          { label: "Students", value: "50K+" },
          { label: "Reviews", value: "12K+" },
          { label: "Placements", value: "95%" },
        ].map((item, i) => (
          <motion.div
            whileHover={{ y: -4 }}
            key={i}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
          >
            <h3 className="text-2xl font-bold">{item.value}</h3>

            <p className="text-sm text-zinc-400 mt-1">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* QUICK ACTIONS */}
      <div className="relative z-10 mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold">
            Quick Actions
          </h2>

          <button className="text-sm text-violet-400 hover:text-violet-300">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickActions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 cursor-pointer"
              >
                <div
                  className={`absolute inset-0 opacity-10 bg-gradient-to-br ${item.gradient}`}
                />

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-semibold text-lg">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 mt-2">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-6">
        {/* RECENT ACTIVITY */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
          <div className="flex items-center gap-2 mb-5">
            <History className="w-5 h-5 text-violet-400" />

            <h2 className="text-lg font-semibold">
              Recent Activity
            </h2>
          </div>

          <div className="space-y-4">
            {recentActivity.map((item, index) => (
              <motion.div
                whileHover={{ x: 4 }}
                key={index}
                className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/40 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-violet-500/20 p-2 rounded-xl">
                    <Bookmark className="w-4 h-4 text-violet-400" />
                  </div>

                  <div>
                    <p className="font-medium">
                      {item.title}
                    </p>

                    <span className="text-sm text-zinc-500">
                      {item.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Library className="w-5 h-5 text-cyan-400" />

            <h2 className="text-lg font-semibold">
              Student Services
            </h2>
          </div>

          <div className="space-y-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  key={index}
                  className="group flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/40 p-4 cursor-pointer transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-zinc-800 group-hover:bg-violet-500/20 transition p-3 rounded-2xl">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="font-medium">
                        {service.title}
                      </h3>

                      <p className="text-sm text-zinc-400 mt-1">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;