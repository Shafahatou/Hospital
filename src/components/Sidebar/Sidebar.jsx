import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "./navItems";
import { Power } from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen, openModule, activeModule }) {
  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed left-0 top-0 h-full w-80
                     bg-gradient-to-br from-slate-950 via-emerald-950/30 to-slate-950
                     backdrop-blur-2xl
                     shadow-[0_0_100px_rgba(16,185,129,0.3),inset_0_0_100px_rgba(16,185,129,0.1)]
                     z-50 flex flex-col overflow-hidden
                     border-r border-emerald-400/20"
          style={{
            background:
              "linear-gradient(135deg, rgba(2,6,23,0.97) 0%, rgba(6,78,59,0.95) 50%, rgba(2,6,23,0.97) 100%)",
          }}
        >
          {/* 🔹 Barre supérieure avec bouton de fermeture */}
          <div className="flex justify-between items-center p-4 border-b border-emerald-700/40">
            <h2 className="text-xl font-bold text-emerald-300">Menu</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-300 hover:text-white text-2xl transition-transform hover:rotate-90"
              title="Fermer le menu"
            >
              ✕
            </button>
          </div>

          {/* 🌌 Effets lumineux animés */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-1/4 -left-20 w-64 h-64 bg-emerald-500/40 rounded-full blur-[100px]"
            />

            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, 30, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-500/30 rounded-full blur-[120px]"
            />
          </div>

          {/* 🌟 Contenu du Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative z-10 p-6 pb-8"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl blur-xl opacity-60 animate-pulse" />
                <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-400 via-emerald-500 to-cyan-400 rounded-2xl flex items-center justify-center border border-emerald-300/30 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                  <span className="text-white font-black text-xl">SS</span>
                </div>
              </div>
              <div>
                <h1 className="text-white font-bold text-2xl">SoinSuite</h1>
                <p className="text-emerald-300/70 text-sm">Dossier Patient Connecté</p>
              </div>
            </div>
          </motion.div>

          {/* 🧭 Menu principal */}
          <div className="flex-1 overflow-y-auto px-4 space-y-2 relative z-10 scrollbar-none">
            <p className="text-emerald-400/60 text-xs uppercase tracking-[0.2em] mb-4 font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Modules
            </p>

            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ x: 8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openModule(item.id)}
                className={`w-full group relative overflow-hidden 
                  ${
                    activeModule === item.id
                      ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 border-emerald-400/50"
                      : "bg-white/5 hover:bg-white/10 border-white/10"
                  }
                  backdrop-blur-xl border rounded-xl transition-all duration-300`}
              >
                <div className="relative flex items-center gap-4 px-5 py-4">
                  <item.icon
                    className={`w-6 h-6 ${
                      activeModule === item.id
                        ? "text-emerald-300"
                        : "text-emerald-400/70 group-hover:text-emerald-300"
                    }`}
                  />
                  <span
                    className={`font-semibold ${
                      activeModule === item.id
                        ? "text-white"
                        : "text-white/70 group-hover:text-white"
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* 🔻 Profil en bas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="relative z-10 mx-4 mb-6"
          >
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/images/doctor.png"
                  alt="Profil"
                  className="w-12 h-12 rounded-full border-2 border-emerald-400/70"
                />
                <div>
                  <p className="font-bold text-white text-sm">Dr. Coulibaly</p>
                  <p className="text-xs text-emerald-400/70">En service</p>
                </div>
              </div>
              <Power className="w-5 h-5 text-red-400" />
            </div>
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
