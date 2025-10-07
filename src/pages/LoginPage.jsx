import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartPulse } from "lucide-react";
import StepIndicator from "../components/StepIndicator";

const LoginPage = ({ onLogin }) => {
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) nextStep();
    else onLogin();
  };

  const letters = "SoinSuite".split("");

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden font-sfpro bg-gradient-to-br from-emerald-950 via-gray-900 to-black">
      {/* --- Background Image + Overlay --- */}
      <div className="absolute inset-0">
        <img
          src="/bg-clinic.jpg"
          alt="Hôpital moderne"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-emerald-900/50 backdrop-blur-sm" />
      </div>

      {/* --- Particules abstraites --- */}
      <div className="absolute -top-24 -left-16 w-72 h-72 bg-emerald-500/20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/10 blur-3xl rounded-full animate-pulse-slow"></div>

      {/* --- Carte principale --- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md bg-white/15 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 shadow-[0_0_50px_rgba(16,185,129,0.25)]"
      >
        {/* --- Logo flottant + halo tournant --- */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center ring-4 ring-emerald-400/30 shadow-lg overflow-visible">
          <motion.div
            className="absolute w-36 h-36 rounded-full border-2 border-emerald-400/20"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          />
          <HeartPulse className="text-white w-12 h-12 animate-pulse" />
        </div>

        {/* --- Titre SoinSuite animé 3D néon --- */}
        <div className="text-center mt-20">
          <motion.h1
            className="text-5xl font-extrabold flex justify-center items-center gap-1 relative z-10"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {letters.map((char, i) => (
              <motion.span
                key={i}
                className={i < 4
                  ? "bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400"
                  : "text-white"}
                variants={{
                  hidden: { opacity: 0, y: 50, rotateY: 90, scale: 0.5 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateY: 0,
                    scale: 1,
                    transition: { type: "spring", stiffness: 500, damping: 30 }
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              className="text-emerald-400 ml-1"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            >
              |
            </motion.span>
          </motion.h1>

          {/* --- Reflet miroir subtil --- */}
          <motion.div
            className="text-5xl font-extrabold text-white opacity-10 mt-1 transform scale-y-[-1] pointer-events-none select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
          >
            SoinSuite
          </motion.div>

          <motion.p
            className="text-gray-300 text-sm mt-2 tracking-wide"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            Votre santé. Votre espace. Connecté.
          </motion.p>
        </div>

        {/* --- Step Indicator --- */}
        <div className="mt-6">
          <StepIndicator step={step} totalSteps={2} />
        </div>

        {/* --- Formulaire --- */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -80, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold text-white mb-2">Bienvenue</h2>
                <p className="text-gray-300 mb-4">Entrez votre identifiant</p>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Identifiant"
                  className="w-full px-4 py-3 bg-white/25 text-white border-0 rounded-xl placeholder-gray-200 focus:ring-2 focus:ring-emerald-400 outline-none backdrop-blur-md shadow-md"
                  required
                />
                <button
                  type="submit"
                  className="mt-5 w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold py-3 rounded-xl shadow-lg transition-all"
                >
                  Suivant
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -80, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold text-white mb-2">
                  Bonjour,{" "}
                  <span className="text-emerald-400">{identifier || "Utilisateur"}</span>
                </h2>
                <p className="text-gray-300 mb-4">Entrez votre mot de passe</p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  className="w-full px-4 py-3 bg-white/25 text-white border-0 rounded-xl placeholder-gray-200 focus:ring-2 focus:ring-emerald-400 outline-none backdrop-blur-md shadow-md"
                  required
                />
                <div className="flex items-center justify-between mt-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="text-gray-300 hover:text-white text-sm"
                  >
                    Retour
                  </button>
                  <label className="flex items-center gap-2 text-gray-300 text-sm">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 text-emerald-400 rounded focus:ring-emerald-400"
                    />
                    Se souvenir de moi
                  </label>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold py-3 rounded-xl shadow-lg transition-all"
                >
                  Se connecter
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
