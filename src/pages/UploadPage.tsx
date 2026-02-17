import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../components/PageTransition";
import AnimatedCard from "../components/AnimatedCard";
import LottieAnimation from "../components/LottieAnimation";
import {
  Upload as UploadIcon,
  Video,
  Image as ImageIcon,
  X,
  CheckCircle2,
  Loader2,
  Sparkles,
  FileVideo,
  AlertCircle,
} from "lucide-react";

type UploadState = "idle" | "uploading" | "analyzing" | "done";

const MOCK_RESULT = {
  exercise: "Barbell Squat",
  confidence: 96.7,
  alternatives: [
    { name: "Front Squat", confidence: 82.3 },
    { name: "Goblet Squat", confidence: 67.1 },
  ],
};

export default function UploadPage() {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState(0);

  const simulateUpload = useCallback((name: string) => {
    setFileName(name);
    setUploadState("uploading");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploadState("analyzing");
          setTimeout(() => setUploadState("done"), 2000);
          return 100;
        }
        return p + 5;
      });
    }, 80);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) simulateUpload(file.name);
    },
    [simulateUpload],
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) simulateUpload(file.name);
    },
    [simulateUpload],
  );

  const reset = () => {
    setUploadState("idle");
    setFileName("");
    setProgress(0);
  };

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-400/8 border border-warm-400/15 text-warm-400 text-xs font-medium mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Recognition Engine
          </motion.div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Upload & Recognize
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Upload a workout video or image to get instant AI-powered exercise
            recognition
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Upload Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {uploadState === "idle" ? (
                <motion.div
                  key="dropzone"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className={`flex flex-col items-center justify-center p-16 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
                      dragOver
                        ? "border-warm-400 bg-warm-400/8"
                        : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                    }`}
                  >
                    <input
                      type="file"
                      accept="video/*,image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <motion.div
                      animate={
                        dragOver ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }
                      }
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-warm-400/15 to-sage-400/15 flex items-center justify-center mb-6"
                    >
                      <UploadIcon className="w-8 h-8 text-warm-400" />
                    </motion.div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      Drop your file here or click to browse
                    </h3>
                    <p className="text-gray-500 text-sm mb-6">
                      Supports MP4, AVI, MOV, JPG, PNG (max 100MB)
                    </p>
                    <div className="flex gap-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-400 text-xs">
                        <Video className="w-3.5 h-3.5" /> Video
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-400 text-xs">
                        <ImageIcon className="w-3.5 h-3.5" /> Image
                      </span>
                    </div>
                  </label>
                </motion.div>
              ) : (
                <motion.div
                  key="progress"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AnimatedCard hover={false} className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-warm-400/10 flex items-center justify-center">
                          <FileVideo className="w-5 h-5 text-warm-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">
                            {fileName}
                          </p>
                          <p className="text-gray-500 text-xs mt-0.5">
                            {uploadState === "uploading" && "Uploading..."}
                            {uploadState === "analyzing" &&
                              "AI is analyzing..."}
                            {uploadState === "done" && "Analysis complete!"}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={reset}
                        className="text-gray-500 hover:text-white p-1 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    {uploadState === "uploading" && (
                      <div className="mb-6">
                        <div className="flex justify-between text-xs text-gray-400 mb-2">
                          <span>Uploading</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-warm-400 to-sage-400 rounded-full"
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.1 }}
                          />
                        </div>
                      </div>
                    )}

                    {uploadState === "analyzing" && (
                      <div className="flex flex-col items-center py-8">
                        <LottieAnimation
                          src="https://lottie.host/cc480a09-5765-4a3e-a329-7bbd16416d6a/SqZ0RJwsIJ.lottie"
                          className="w-32 h-32"
                        />
                        <p className="text-gray-400 text-sm mt-4 flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          AI model processing your workout...
                        </p>
                      </div>
                    )}

                    {uploadState === "done" && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-sage-400/10 border border-sage-400/20">
                          <CheckCircle2 className="w-5 h-5 text-sage-400" />
                          <span className="text-sage-400 font-medium text-sm">
                            Recognition Complete
                          </span>
                        </div>

                        <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-400 text-xs uppercase tracking-wider">
                              Detected Exercise
                            </span>
                            <span className="text-xs px-2.5 py-1 rounded-full bg-warm-400/10 text-warm-400 font-medium">
                              {MOCK_RESULT.confidence}% Confidence
                            </span>
                          </div>
                          <h3 className="font-display text-2xl font-bold text-white mb-4">
                            {MOCK_RESULT.exercise}
                          </h3>
                          <div className="h-3 bg-white/[0.06] rounded-full overflow-hidden mb-6">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${MOCK_RESULT.confidence}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-warm-400 to-sage-400 rounded-full"
                            />
                          </div>
                          <div className="space-y-3">
                            <p className="text-gray-500 text-xs uppercase tracking-wider">
                              Other Possibilities
                            </p>
                            {MOCK_RESULT.alternatives.map((alt) => (
                              <div
                                key={alt.name}
                                className="flex items-center justify-between"
                              >
                                <span className="text-gray-300 text-sm">
                                  {alt.name}
                                </span>
                                <div className="flex items-center gap-3">
                                  <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${alt.confidence}%` }}
                                      transition={{ duration: 1, delay: 0.5 }}
                                      className="h-full bg-muted-400/50 rounded-full"
                                    />
                                  </div>
                                  <span className="text-gray-500 text-xs w-12 text-right">
                                    {alt.confidence}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={reset}
                          className="w-full py-3 rounded-xl bg-white/[0.04] border border-white/[0.07] text-gray-300 font-medium text-sm hover:bg-white/[0.07] transition-all"
                        >
                          Analyze Another Workout
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatedCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tips Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedCard hover={false} className="p-6" delay={0.2}>
              <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-warm-400" />
                Tips for Best Results
              </h3>
              <ul className="space-y-3">
                {[
                  "Ensure good lighting in your video",
                  "Keep the full body visible in frame",
                  "Record from a side angle for best accuracy",
                  "Use steady camera positioning",
                  "Perform one exercise per video",
                ].map((tip, i) => (
                  <motion.li
                    key={tip}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-2.5 text-sm text-gray-400"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sage-400/60 shrink-0 mt-0.5" />
                    {tip}
                  </motion.li>
                ))}
              </ul>
            </AnimatedCard>

            <AnimatedCard hover={false} className="p-6" delay={0.3}>
              <h3 className="font-display text-lg font-semibold text-white mb-3">
                Supported Formats
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {["MP4", "AVI", "MOV", "JPG", "PNG", "WEBM"].map((fmt) => (
                  <div
                    key={fmt}
                    className="text-center py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.04] text-gray-400 text-xs font-medium"
                  >
                    {fmt}
                  </div>
                ))}
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
