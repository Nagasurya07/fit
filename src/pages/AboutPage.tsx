import { motion } from "framer-motion";
import PageTransition, {
  StaggerContainer,
  StaggerItem,
} from "../components/PageTransition";
import AnimatedCard from "../components/AnimatedCard";
import LottieAnimation from "../components/LottieAnimation";
import {
  Brain,
  Github,
  Linkedin,
  Mail,
  Trophy,
  Target,
  Cpu,
  Database,
  Layers,
  Sparkles,
} from "lucide-react";

const teamMembers = [
  {
    name: "Alex Chen",
    role: "ML Engineer",
    expertise: "Deep Learning & Computer Vision",
    avatar: "AC",
  },
  {
    name: "Sarah Kim",
    role: "Backend Developer",
    expertise: "Python & API Architecture",
    avatar: "SK",
  },
  {
    name: "Marcus Rivera",
    role: "Frontend Developer",
    expertise: "React & Motion Design",
    avatar: "MR",
  },
  {
    name: "Priya Patel",
    role: "Data Scientist",
    expertise: "Data Pipeline & Analytics",
    avatar: "PP",
  },
];

const techStack = [
  { name: "TensorFlow", category: "ML Framework", icon: Brain },
  { name: "React", category: "Frontend", icon: Layers },
  { name: "FastAPI", category: "Backend", icon: Cpu },
  { name: "PostgreSQL", category: "Database", icon: Database },
];

const milestones = [
  {
    title: "Research Phase",
    description: "Dataset collection & model architecture design",
    status: "complete",
  },
  {
    title: "Model Training",
    description: "Training on 50K+ workout video samples",
    status: "complete",
  },
  {
    title: "API Development",
    description: "RESTful API with real-time inference",
    status: "complete",
  },
  {
    title: "Frontend Launch",
    description: "Interactive dashboard with live recognition",
    status: "current",
  },
  {
    title: "Mobile App",
    description: "iOS & Android with on-device inference",
    status: "upcoming",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <section className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted-400/8 border border-muted-400/15 text-muted-400 text-xs font-medium mb-7"
          >
            <Sparkles className="w-3.5 h-3.5" />
            About the Project
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight"
          >
            Building the Future of{" "}
            <span className="bg-gradient-to-r from-warm-300 to-sage-400 bg-clip-text text-transparent">
              Fitness AI
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            FitVision AI uses state-of-the-art deep learning to automatically
            identify and classify exercises from video footage, helping
            trainers, athletes, and fitness enthusiasts track their workouts
            with precision.
          </motion.p>
        </section>

        {/* Mission + Lottie */}
        <section className="grid lg:grid-cols-2 gap-16 items-center mb-28">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-white mb-6">
              Our Mission
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              We believe everyone deserves access to intelligent workout
              analysis. Our AI model has been trained on thousands of workout
              videos to recognize exercise form, count repetitions, and provide
              actionable feedback.
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: Trophy,
                  text: "98.5% recognition accuracy across 50+ exercises",
                },
                {
                  icon: Target,
                  text: "Real-time processing in under 2 seconds",
                },
                {
                  icon: Brain,
                  text: "Continuous learning from new workout data",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className="w-10 h-10 rounded-xl bg-warm-400/8 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-warm-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <LottieAnimation
              src="https://lottie.host/f0c64e5f-dd5b-4e04-be81-3f4fbb8c2201/G1kkgEPNxN.lottie"
              className="w-full max-w-sm"
            />
          </motion.div>
        </section>

        {/* Team */}
        <section className="mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Meet the Team
            </h2>
            <p className="text-gray-400">The minds behind FitVision AI</p>
          </motion.div>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <StaggerItem key={member.name}>
                <AnimatedCard glow className="p-7 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-warm-400 to-sage-400 flex items-center justify-center mx-auto mb-5 text-2xl font-bold text-white shadow-lg shadow-warm-400/10">
                    {member.avatar}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-warm-400 text-xs font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-xs mb-5">
                    {member.expertise}
                  </p>
                  <div className="flex justify-center gap-2">
                    {[Github, Linkedin, Mail].map((Icon, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-gray-500 hover:text-warm-400 hover:border-warm-400/25 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </motion.button>
                    ))}
                  </div>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Tech Stack */}
        <section className="mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Tech Stack
            </h2>
            <p className="text-gray-400">
              Built with industry-leading technologies
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techStack.map((tech, i) => (
              <AnimatedCard key={tech.name} delay={i * 0.1} className="p-6">
                <tech.icon className="w-6 h-6 text-warm-400 mb-4" />
                <h3 className="text-white font-semibold text-sm mb-0.5">
                  {tech.name}
                </h3>
                <p className="text-gray-500 text-xs">{tech.category}</p>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Project Timeline
            </h2>
            <p className="text-gray-400">Our journey from concept to reality</p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-0">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                      milestone.status === "complete"
                        ? "bg-warm-400 border-warm-400"
                        : milestone.status === "current"
                          ? "bg-sage-400 border-sage-400 animate-pulse"
                          : "bg-transparent border-gray-600"
                    }`}
                  />
                  {i < milestones.length - 1 && (
                    <div
                      className={`w-0.5 h-full min-h-[60px] ${
                        milestone.status === "complete"
                          ? "bg-warm-400/25"
                          : "bg-gray-700/25"
                      }`}
                    />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-500 text-xs">
                    {milestone.description}
                  </p>
                  {milestone.status === "current" && (
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-sage-400/10 text-sage-400 border border-sage-400/20">
                      In Progress
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
