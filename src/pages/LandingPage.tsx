import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition, {
  StaggerContainer,
  StaggerItem,
} from "../components/PageTransition";
import AnimatedCard from "../components/AnimatedCard";
import LottieAnimation from "../components/LottieAnimation";
import {
  Upload,
  BarChart3,
  Dumbbell,
  Brain,
  Sparkles,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";

const stats = [
  { label: "Exercises Supported", value: "50+", icon: Dumbbell },
  { label: "Recognition Accuracy", value: "98.5%", icon: Brain },
  { label: "Processing Speed", value: "<2s", icon: Zap },
  { label: "Models Trained", value: "12", icon: TrendingUp },
];

const features = [
  {
    title: "Upload & Analyze",
    description:
      "Upload workout videos or images for instant AI-powered exercise recognition and classification.",
    icon: Upload,
    gradient: "from-warm-400 to-warm-600",
    link: "/upload",
  },
  {
    title: "Smart Results",
    description:
      "View detailed classification results with confidence scores, visual breakdowns, and exercise data.",
    icon: BarChart3,
    gradient: "from-sage-400 to-sage-500",
    link: "/results",
  },
  {
    title: "Exercise Library",
    description:
      "Browse our comprehensive library of 50+ supported exercises with form guides and tips.",
    icon: Dumbbell,
    gradient: "from-muted-400 to-muted-500",
    link: "/exercises",
  },
  {
    title: "Real-time Feedback",
    description:
      "Get instant corrections on your form as you exercise, ensuring maximum effectiveness and safety.",
    icon: Zap,
    gradient: "from-warm-400 to-warm-600",
    link: "/realtime",
  },
  {
    title: "Injury Prevention",
    description:
      "Identify dangerous movement patterns before they lead to long-term injuries with our AI system.",
    icon: Shield,
    gradient: "from-sage-400 to-sage-500",
    link: "/safety",
  },
  {
    title: "Progress Tracking",
    description:
      "Visualize your improvement over time with detailed analytics and muscle engagement radar charts.",
    icon: BarChart3,
    gradient: "from-muted-400 to-muted-500",
    link: "/progress",
  },
];

export default function LandingPage() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Subtle BG */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-warm-400/[0.04] rounded-full blur-[140px]" />
          <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-sage-400/[0.04] rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center relative">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-400/8 border border-warm-400/15 text-warm-400 text-xs font-medium mb-8"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Fitness Analysis
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] mb-7 tracking-tight"
            >
              <span className="text-white">Recognize </span>
              <span className="bg-gradient-to-r from-warm-300 via-warm-400 to-sage-400 bg-clip-text text-transparent">
                Every Workout
              </span>
              <br />
              <span className="text-white">With AI Precision</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg"
            >
              Our deep learning model identifies exercises from videos and
              images with near-perfect accuracy. Get instant classification,
              confidence scores, and detailed exercise breakdowns.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-warm-400 to-warm-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-warm-400/15 transition-all"
              >
                <Upload className="w-4 h-4" />
                Start Analyzing
              </Link>
            </motion.div>

            {/* Small CTA banner */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 max-w-md rounded-lg bg-white/[0.02] border border-white/[0.04] p-4"
            >
              <h4 className="text-white font-semibold">
                Ready to Analyze Your Workouts?
              </h4>
              <p className="text-gray-400 mt-1">
                Upload your first workout video and experience the power of
                AI-driven exercise recognition.
              </p>
              <div className="mt-3">
                <Link
                  to="/upload"
                  className="text-sm font-medium text-warm-400 hover:underline"
                >
                  Upload Now →
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right column: Lottie animation */}
          <div className="hidden lg:flex items-center justify-center">
            <LottieAnimation
              src={"/assets/Weightlifting_competition.lottie"}
              className="w-[340px] h-[340px]"
              loop
              autoplay
            />
          </div>

          {/* Right column intentionally left empty (no LaserFlow) */}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why Choose Our AI</h2>
            <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
              Real-time insights, injury prevention, and clear progress tracking
              to help you train smarter and safer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon as any;
              return (
                <AnimatedCard key={f.title} delay={0.06 * i} glow={i < 3}>
                  <div className="p-6 h-full flex flex-col">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} text-white mb-4 shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {f.title}
                    </h3>
                    <p className="text-gray-400 mb-6 flex-1">{f.description}</p>
                    <div className="mt-auto">
                      <Link
                        to={f.link}
                        className="text-sm font-medium text-warm-400 hover:underline"
                      >
                        Learn more →
                      </Link>
                    </div>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
