import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flower2, Leaf, Sparkles, Brain, Sun, Moon } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const inputFields = [
  { id: "sepalLength", label: "Sepal Length", placeholder: "5.1", icon: "leaf" },
  { id: "sepalWidth", label: "Sepal Width", placeholder: "3.5", icon: "leaf" },
  { id: "petalLength", label: "Petal Length", placeholder: "1.4", icon: "flower" },
  { id: "petalWidth", label: "Petal Width", placeholder: "0.2", icon: "flower" },
] as const;

const InputIcon = ({ type }: { type: "leaf" | "flower" }) =>
  type === "leaf" ? (
    <Leaf className="w-4 h-4 text-secondary" />
  ) : (
    <Flower2 className="w-4 h-4 text-primary" />
  );

const Index = () => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [prediction, setPrediction] = useState<string>("");
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handlePredict = async () => {
    // Basic validation
    if (!values.sepalLength || !values.sepalWidth || !values.petalLength || !values.petalWidth) {
      // Using a simple alert for now, could be improved with toast
      alert("Please fill in all fields");
      return;
    }

    setShowResult(false);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sepalLength: parseFloat(values.sepalLength),
          sepalWidth: parseFloat(values.sepalWidth),
          petalLength: parseFloat(values.petalLength),
          petalWidth: parseFloat(values.petalWidth),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction");
      }

      const data = await response.json();
      setPrediction(data.species);
      setShowResult(true);
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to backend. Make sure server.py is running!");
    }
  };

  return (
    <div className="relative min-h-screen gradient-bg overflow-hidden">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background/80" />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 animate-float opacity-20">
        <Flower2 className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute top-40 right-16 animate-float opacity-15" style={{ animationDelay: "1s" }}>
        <Leaf className="w-12 h-12 text-secondary" />
      </div>
      <div className="absolute bottom-32 left-1/4 animate-float opacity-10" style={{ animationDelay: "2s" }}>
        <Flower2 className="w-10 h-10 text-accent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card border-b border-border/30"
        >
          <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
                <Flower2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-lg sm:text-xl font-semibold text-foreground">
                Iris Flower Predictor
              </h1>
            </div>
            <button
              onClick={() => setIsDark((d) => !d)}
              className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-muted-foreground" /> : <Moon className="w-4 h-4 text-muted-foreground" />}
            </button>
          </div>
        </motion.header>

        {/* Main */}
        <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
          <div className="w-full max-w-lg">
            {/* Main Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-card-elevated rounded-2xl p-6 sm:p-8"
            >
              {/* Title */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
                  className="w-14 h-14 rounded-2xl gradient-primary mx-auto mb-4 flex items-center justify-center animate-pulse-glow"
                >
                  <Brain className="w-7 h-7 text-primary-foreground" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  Predict Iris <span className="text-gradient">Flower Species</span>
                </h2>
                <p className="text-muted-foreground text-sm">
                  Enter flower measurements to get prediction
                </p>
              </div>

              {/* Input Fields */}
              <div className="space-y-4 mb-6">
                {inputFields.map((field, i) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  >
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 ml-1">
                      {field.label}
                    </label>
                    <div className="input-glass rounded-xl flex items-center gap-3 px-4 py-3">
                      <InputIcon type={field.icon} />
                      <input
                        type="number"
                        step="0.1"
                        placeholder={field.placeholder}
                        value={values[field.id] || ""}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, [field.id]: e.target.value }))
                        }
                        className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground/50 text-sm font-medium"
                      />
                      <span className="text-xs text-muted-foreground/40">cm</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Predict Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px hsl(265 60% 55% / 0.35)" }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePredict}
                className="w-full gradient-primary text-primary-foreground font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 glow-primary cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                Predict Flower
              </motion.button>

              {/* Result Card */}
              <motion.div
                initial={false}
                animate={showResult ? { opacity: 1, height: "auto", marginTop: 24 } : { opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="glass-card rounded-xl p-5 text-center border border-primary/10">
                  <div className="w-12 h-12 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center">
                    <Flower2 className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">Prediction Result</p>
                  <p className="text-lg font-semibold text-foreground">
                    {prediction || "Prediction will appear here"}
                  </p>

                </div>
              </motion.div>
            </motion.div>
          </div>
        </main>

      </div >
    </div >
  );
};

export default Index;
