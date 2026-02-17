import { useState } from "react";
import { motion } from "framer-motion";
import PageTransition, {
  StaggerContainer,
  StaggerItem,
} from "../components/PageTransition";
import AnimatedCard from "../components/AnimatedCard";
import {
  BarChart3,
  TrendingUp,
  Clock,
  Activity,
  ChevronDown,
  ChevronUp,
  Award,
  Target,
} from "lucide-react";

const mockResults = [
  {
    exercise: "Barbell Squat",
    confidence: 96.7,
    timestamp: "2 min ago",
    category: "Legs",
    reps: 12,
  },
  {
    exercise: "Push Up",
    confidence: 94.2,
    timestamp: "5 min ago",
    category: "Chest",
    reps: 20,
  },
  {
    exercise: "Deadlift",
    confidence: 91.8,
    timestamp: "8 min ago",
    category: "Back",
    reps: 8,
  },
  {
    exercise: "Bicep Curl",
    confidence: 89.5,
    timestamp: "12 min ago",
    category: "Arms",
    reps: 15,
  },
  {
    exercise: "Plank",
    confidence: 87.3,
    timestamp: "15 min ago",
    category: "Core",
    reps: 1,
  },
  {
    exercise: "Lunges",
    confidence: 93.1,
    timestamp: "18 min ago",
    category: "Legs",
    reps: 10,
  },
];

const summaryStats = [
  {
    label: "Total Analyses",
    value: "156",
    icon: BarChart3,
    change: "+12%",
    color: "text-warm-400",
  },
  {
    label: "Avg Confidence",
    value: "93.4%",
    icon: Target,
    change: "+2.1%",
    color: "text-sage-400",
  },
  {
    label: "Processing Time",
    value: "1.8s",
    icon: Clock,
    change: "-0.3s",
    color: "text-muted-400",
  },
  {
    label: "Exercises Found",
    value: "24",
    icon: Activity,
    change: "+5",
    color: "text-amber-400",
  },
];

const categoryBreakdown = [
  { name: "Legs", count: 45, pct: 35, color: "from-warm-400 to-warm-500" },
  { name: "Chest", count: 32, pct: 25, color: "from-sage-400 to-sage-500" },
  { name: "Back", count: 28, pct: 22, color: "from-muted-400 to-muted-500" },
  { name: "Arms", count: 15, pct: 12, color: "from-amber-500 to-amber-600" },
  { name: "Core", count: 8, pct: 6, color: "from-rose-400 to-rose-500" },
];

function ConfidenceBar({
  value,
  delay = 0,
}: {
  value: number;
  delay?: number;
}) {
  const color =
    value >= 90
      ? "from-sage-400 to-warm-400"
      : value >= 80
        ? "from-amber-500 to-amber-400"
        : "from-rose-400 to-red-400";
  return (
    <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className={`h-full bg-gradient-to-r ${color} rounded-full`}
      />
    </div>
  );
}

export default function ResultsPage() {
  const [sortAsc, setSortAsc] = useState(false);
  const sorted = [...mockResults].sort((a, b) =>
    sortAsc ? a.confidence - b.confidence : b.confidence - a.confidence,
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
            Results Dashboard
          </h1>
          <p className="text-gray-400">
            View detailed classification results and performance metrics
          </p>
        </div>

        {/* Summary Cards */}
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {summaryStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <AnimatedCard hover className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <span className="text-xs text-sage-400 font-medium flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </span>
                </div>
                <div className="font-display text-2xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results Table */}
          <div className="lg:col-span-2">
            <AnimatedCard hover={false} className="overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-white/[0.05]">
                <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-warm-400" />
                  Recent Classifications
                </h2>
                <button
                  onClick={() => setSortAsc(!sortAsc)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-400 text-xs hover:bg-white/[0.07] transition-colors"
                >
                  Confidence
                  {sortAsc ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </button>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {sorted.map((r, i) => (
                  <motion.div
                    key={r.exercise + r.timestamp}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-5 hover:bg-white/[0.02] transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                        r.confidence >= 90
                          ? "bg-sage-400/10 text-sage-400"
                          : r.confidence >= 80
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-rose-500/10 text-rose-400"
                      }`}
                    >
                      #{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-white font-medium text-sm">
                          {r.exercise}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-gray-400">
                          {r.category}
                        </span>
                      </div>
                      <ConfidenceBar value={r.confidence} delay={i * 0.1} />
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-white font-bold text-sm">
                        {r.confidence}%
                      </div>
                      <div className="text-gray-500 text-xs">{r.timestamp}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>
          </div>

          {/* Category Breakdown */}
          <div className="space-y-6">
            <AnimatedCard hover={false} className="p-6" delay={0.2}>
              <h3 className="font-display text-lg font-semibold text-white mb-5 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-muted-400" />
                Category Breakdown
              </h3>
              <div className="space-y-4">
                {categoryBreakdown.map((cat, i) => (
                  <motion.div
                    key={cat.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="text-gray-300 font-medium">
                        {cat.name}
                      </span>
                      <span className="text-gray-500">
                        {cat.count} ({cat.pct}%)
                      </span>
                    </div>
                    <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cat.pct}%` }}
                        transition={{ duration: 1, delay: 0.4 + i * 0.15 }}
                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>

            <AnimatedCard hover={false} className="p-6" delay={0.3}>
              <h3 className="font-display text-lg font-semibold text-white mb-3">
                Performance Score
              </h3>
              <div className="relative flex items-center justify-center py-6">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={314}
                    initial={{ strokeDashoffset: 314 }}
                    animate={{ strokeDashoffset: 314 * (1 - 0.934) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient
                      id="scoreGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#b49c78" />
                      <stop offset="100%" stopColor="#7d9f85" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <div className="font-display text-3xl font-bold text-white">
                    93.4
                  </div>
                  <div className="text-xs text-gray-500">/ 100</div>
                </div>
              </div>
              <p className="text-center text-gray-500 text-xs">
                Overall accuracy score
              </p>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
