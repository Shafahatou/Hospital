import React from "react";
import { motion } from "framer-motion";
import {
  HeartPulse,
  Users,
  FileText,
  Activity,
  Stethoscope,
  CalendarCheck,
  BarChart3,
} from "lucide-react";

const DashboardContent = () => {
  const stats = [
    {
      icon: <Users className="text-emerald-400 w-7 h-7" />,
      label: "Patients actifs",
      value: "1 264",
      change: "+12%",
    },
    {
      icon: <FileText className="text-teal-400 w-7 h-7" />,
      label: "Dossiers traités",
      value: "482",
      change: "+8%",
    },
    {
      icon: <Stethoscope className="text-cyan-400 w-7 h-7" />,
      label: "Médecins connectés",
      value: "57",
      change: "+3%",
    },
    {
      icon: <Activity className="text-lime-400 w-7 h-7" />,
      label: "Alertes santé",
      value: "24",
      change: "-5%",
    },
  ];

  return (
    <div className="p-8 space-y-10 relative">
      {/* --- En-tête --- */}
      <div className="relative z-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            Tableau de bord
          </h1>
          <p className="text-gray-300 mt-1">
            Vue d’ensemble des activités du centre médical 🩺
          </p>
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="p-3 bg-emerald-600/20 border border-emerald-400/30 rounded-2xl shadow-lg"
        >
          <HeartPulse className="text-emerald-400 w-8 h-8 animate-pulse" />
        </motion.div>
      </div>

      {/* --- Statistiques principales --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md shadow-md hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/5 rounded-xl">{stat.icon}</div>
              <span
                className={`text-sm font-medium ${
                  stat.change.startsWith("+")
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <h3 className="mt-4 text-gray-300 text-sm">{stat.label}</h3>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* --- Graphique simplifié (fictif) --- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/10 border border-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <BarChart3 className="text-emerald-400" /> Activité hebdomadaire
          </h2>
          <CalendarCheck className="text-gray-400" />
        </div>

        <div className="flex items-end gap-4 h-40">
          {[50, 75, 100, 80, 65, 90, 120].map((val, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: val }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="w-8 bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-lg"
            />
          ))}
        </div>

        <div className="flex justify-between mt-3 text-gray-400 text-sm">
          <span>Lun</span>
          <span>Mar</span>
          <span>Mer</span>
          <span>Jeu</span>
          <span>Ven</span>
          <span>Sam</span>
          <span>Dim</span>
        </div>
      </motion.div>

      {/* --- Fond décoratif animé --- */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-40 w-96 h-96 bg-emerald-600/20 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/10 blur-3xl rounded-full animate-pulse-slow" />
      </div>
    </div>
  );
};

export default DashboardContent;
