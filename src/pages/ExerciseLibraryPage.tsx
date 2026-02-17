import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition, {
  StaggerContainer,
  StaggerItem,
} from "../components/PageTransition";
import AnimatedCard from "../components/AnimatedCard";
import {
  Search,
  Filter,
  Dumbbell,
  ChevronRight,
  Star,
  Clock,
  Flame,
} from "lucide-react";

interface Exercise {
  name: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  muscles: string[];
  calories: number;
  duration: string;
  rating: number;
  description: string;
}

const exercises: Exercise[] = [
  {
    name: "Barbell Squat",
    category: "Legs",
    difficulty: "Intermediate",
    muscles: ["Quadriceps", "Glutes", "Hamstrings"],
    calories: 150,
    duration: "45s",
    rating: 4.9,
    description:
      "A compound movement targeting the entire lower body. Stand with feet shoulder-width apart, barbell on upper back.",
  },
  {
    name: "Push Up",
    category: "Chest",
    difficulty: "Beginner",
    muscles: ["Chest", "Triceps", "Shoulders"],
    calories: 80,
    duration: "30s",
    rating: 4.7,
    description:
      "Classic bodyweight exercise for upper body strength. Maintain a straight line from head to heels.",
  },
  {
    name: "Deadlift",
    category: "Back",
    difficulty: "Advanced",
    muscles: ["Back", "Glutes", "Hamstrings"],
    calories: 180,
    duration: "50s",
    rating: 4.8,
    description:
      "Full-body compound lift. Hinge at hips, keep back neutral, drive through heels to stand.",
  },
  {
    name: "Bicep Curl",
    category: "Arms",
    difficulty: "Beginner",
    muscles: ["Biceps", "Forearms"],
    calories: 60,
    duration: "25s",
    rating: 4.5,
    description:
      "Isolation exercise for bicep development. Keep elbows stationary at your sides.",
  },
  {
    name: "Plank",
    category: "Core",
    difficulty: "Beginner",
    muscles: ["Core", "Shoulders", "Back"],
    calories: 40,
    duration: "60s",
    rating: 4.6,
    description:
      "Isometric core exercise. Hold body in a straight line supported on forearms and toes.",
  },
  {
    name: "Lunges",
    category: "Legs",
    difficulty: "Beginner",
    muscles: ["Quadriceps", "Glutes"],
    calories: 100,
    duration: "35s",
    rating: 4.6,
    description:
      "Unilateral leg exercise. Step forward and lower until both knees form 90-degree angles.",
  },
  {
    name: "Pull Up",
    category: "Back",
    difficulty: "Advanced",
    muscles: ["Lats", "Biceps", "Back"],
    calories: 120,
    duration: "40s",
    rating: 4.9,
    description:
      "Upper body pulling movement. Hang from bar and pull chin above it using back muscles.",
  },
  {
    name: "Bench Press",
    category: "Chest",
    difficulty: "Intermediate",
    muscles: ["Chest", "Triceps", "Shoulders"],
    calories: 140,
    duration: "45s",
    rating: 4.8,
    description:
      "Primary chest pressing movement. Lie on bench, lower barbell to chest, press back up.",
  },
  {
    name: "Shoulder Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    muscles: ["Shoulders", "Triceps"],
    calories: 110,
    duration: "40s",
    rating: 4.7,
    description:
      "Overhead pressing for shoulder development. Press weight from shoulder level to overhead.",
  },
  {
    name: "Burpee",
    category: "Full Body",
    difficulty: "Advanced",
    muscles: ["Full Body"],
    calories: 200,
    duration: "30s",
    rating: 4.4,
    description:
      "High-intensity full-body exercise. Squat, jump feet back, push up, jump feet forward, jump up.",
  },
  {
    name: "Tricep Dip",
    category: "Arms",
    difficulty: "Intermediate",
    muscles: ["Triceps", "Chest"],
    calories: 90,
    duration: "35s",
    rating: 4.5,
    description:
      "Bodyweight tricep exercise. Lower body by bending elbows, then press back up.",
  },
  {
    name: "Mountain Climber",
    category: "Core",
    difficulty: "Beginner",
    muscles: ["Core", "Shoulders", "Legs"],
    calories: 130,
    duration: "30s",
    rating: 4.3,
    description:
      "Dynamic core exercise. In plank position, alternate driving knees toward chest.",
  },
];

const categories = ["All", ...new Set(exercises.map((e) => e.category))];

const difficultyColors = {
  Beginner: "bg-sage-400/10 text-sage-400 border-sage-400/20",
  Intermediate: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Advanced: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

export default function ExerciseLibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = exercises.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || e.category === category;
    return matchSearch && matchCat;
  });

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
              Exercise Library
            </h1>
            <p className="text-gray-400">
              Browse {exercises.length} supported exercises our AI can recognize
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exercises..."
              className="pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] text-white placeholder-gray-500 focus:border-warm-400/40 focus:ring-2 focus:ring-warm-400/15 outline-none transition-all text-sm w-full sm:w-64"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-gray-500 shrink-0" />
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                category === cat
                  ? "bg-warm-400/12 text-warm-400 border border-warm-400/20"
                  : "bg-white/[0.03] text-gray-400 border border-white/[0.05] hover:bg-white/[0.06]"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((exercise) => (
            <StaggerItem key={exercise.name}>
              <AnimatedCard glow className="p-6 cursor-pointer">
                <div onClick={() => setSelected(exercise)}>
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warm-400/15 to-sage-400/15 flex items-center justify-center">
                      <Dumbbell className="w-5 h-5 text-warm-400" />
                    </div>
                    <span
                      className={`text-[10px] px-2.5 py-1 rounded-full border font-medium ${
                        difficultyColors[exercise.difficulty]
                      }`}
                    >
                      {exercise.difficulty}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {exercise.name}
                  </h3>
                  <p className="text-gray-500 text-xs mb-4">
                    {exercise.category}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {exercise.muscles.map((m) => (
                      <span
                        key={m}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.05] text-gray-400"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.04]">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Flame className="w-3 h-3 text-orange-400" />{" "}
                        {exercise.calories} cal
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-warm-400" />{" "}
                        {exercise.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-gray-400">{exercise.rating}</span>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Dumbbell className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No exercises found</p>
            <p className="text-gray-600 text-sm mt-1">
              Try a different search or category
            </p>
          </motion.div>
        )}

        {/* Detail Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-dark-50 border border-white/[0.06] rounded-2xl p-8 max-w-lg w-full shadow-2xl"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white mb-1">
                      {selected.name}
                    </h2>
                    <p className="text-gray-500 text-sm">{selected.category}</p>
                  </div>
                  <span
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
                      difficultyColors[selected.difficulty]
                    }`}
                  >
                    {selected.difficulty}
                  </span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {selected.description}
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                    <Flame className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                    <div className="text-white font-bold text-sm">
                      {selected.calories}
                    </div>
                    <div className="text-gray-500 text-[10px]">Calories</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                    <Clock className="w-4 h-4 text-warm-400 mx-auto mb-1" />
                    <div className="text-white font-bold text-sm">
                      {selected.duration}
                    </div>
                    <div className="text-gray-500 text-[10px]">Per Set</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400 mx-auto mb-1" />
                    <div className="text-white font-bold text-sm">
                      {selected.rating}
                    </div>
                    <div className="text-gray-500 text-[10px]">Rating</div>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Target Muscles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.muscles.map((m) => (
                      <span
                        key={m}
                        className="text-xs px-3 py-1.5 rounded-lg bg-warm-400/10 border border-warm-400/15 text-warm-400"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelected(null)}
                  className="w-full py-3 rounded-xl bg-white/[0.04] border border-white/[0.07] text-gray-300 font-medium text-sm hover:bg-white/[0.07] transition-all flex items-center justify-center gap-2"
                >
                  Close <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
