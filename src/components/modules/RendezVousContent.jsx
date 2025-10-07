import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  Search,
  Filter,
  Plus,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Video,
  Bell
} from "lucide-react";

export default function RendezVousContent() {
  const [view, setView] = useState("jour"); // jour, semaine, mois
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showNewRdv, setShowNewRdv] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // 🗓️ Données de démonstration
  const appointments = [
    {
      id: 1,
      patient: "Kouassi Adjoua",
      phone: "+225 07 12 34 56 78",
      time: "09:00",
      duration: 30,
      doctor: "Dr. Coulibaly",
      type: "Consultation",
      status: "confirmé",
      urgent: false
    },
    {
      id: 2,
      patient: "Traoré Mamadou",
      phone: "+225 05 98 76 54 32",
      time: "10:00",
      duration: 45,
      doctor: "Dr. Coulibaly",
      type: "Suivi",
      status: "en-attente",
      urgent: false
    },
    {
      id: 3,
      patient: "N'Guessan Marie",
      phone: "+225 01 23 45 67 89",
      time: "11:30",
      duration: 30,
      doctor: "Dr. Coulibaly",
      type: "Urgence",
      status: "confirmé",
      urgent: true
    },
    {
      id: 4,
      patient: "Koné Yao",
      phone: "+225 07 88 99 00 11",
      time: "14:00",
      duration: 60,
      doctor: "Dr. Coulibaly",
      type: "Bilan",
      status: "terminé",
      urgent: false
    },
    {
      id: 5,
      patient: "Bamba Fatou",
      phone: "+225 05 11 22 33 44",
      time: "15:30",
      duration: 30,
      doctor: "Dr. Coulibaly",
      type: "Consultation",
      status: "annulé",
      urgent: false
    }
  ];

  const stats = [
    { label: "Aujourd'hui", value: 12, icon: Calendar, color: "emerald" },
    { label: "En attente", value: 5, icon: Clock, color: "orange" },
    { label: "Confirmés", value: 7, icon: CheckCircle, color: "green" },
    { label: "Annulés", value: 2, icon: XCircle, color: "red" }
  ];

  const getStatusColor = (status) => {
    const colors = {
      "confirmé": "emerald",
      "en-attente": "orange",
      "terminé": "blue",
      "annulé": "red"
    };
    return colors[status] || "gray";
  };

  const getStatusIcon = (status) => {
    const icons = {
      "confirmé": CheckCircle,
      "en-attente": Clock,
      "terminé": CheckCircle,
      "annulé": XCircle
    };
    return icons[status] || AlertCircle;
  };

  const changeDate = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* 🎯 Header avec titre et actions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-white to-emerald-300 bg-clip-text text-transparent mb-2">
            Rendez-vous
          </h1>
          <p className="text-gray-400">Gérez vos consultations et plannings</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowNewRdv(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
        >
          <Plus className="w-5 h-5" />
          Nouveau RDV
        </motion.button>
      </motion.div>

      {/* 📊 Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative overflow-hidden bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl border border-${stat.color}-500/20 rounded-2xl p-6 group hover:border-${stat.color}-500/40 transition-all`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${stat.color}-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-${stat.color}-500/20 transition-all`} />
            
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
              <div className={`p-3 bg-${stat.color}-500/20 rounded-xl`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🔍 Barre de recherche et filtres */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4"
      >
        {/* Recherche */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un patient, médecin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-gray-700 rounded-xl text-white placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
          />
        </div>

        {/* Sélecteur de vue */}
        <div className="flex gap-2 bg-slate-900/50 border border-gray-700 rounded-xl p-1">
          {["jour", "semaine", "mois"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                view === v
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>

        {/* Bouton filtre */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-3 bg-slate-900/50 border border-gray-700 rounded-xl text-gray-400 hover:text-white hover:border-emerald-500/50 transition-all"
        >
          <Filter className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* 📅 Navigation de date */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-between bg-gradient-to-r from-slate-900/90 to-emerald-950/30 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4"
      >
        <motion.button
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => changeDate(-1)}
          className="p-2 rounded-lg hover:bg-emerald-500/20 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-emerald-400" />
        </motion.button>

        <div className="text-center">
          <p className="text-2xl font-bold text-white capitalize">{formatDate(selectedDate)}</p>
          <p className="text-sm text-gray-400 mt-1">
            {appointments.length} rendez-vous programmés
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => changeDate(1)}
          className="p-2 rounded-lg hover:bg-emerald-500/20 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-emerald-400" />
        </motion.button>
      </motion.div>

      {/* 📋 Liste des rendez-vous */}
      <div className="space-y-3">
        <AnimatePresence>
          {appointments.map((apt, index) => {
            const StatusIcon = getStatusIcon(apt.status);
            const statusColor = getStatusColor(apt.status);

            return (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01, x: 5 }}
                className={`relative overflow-hidden bg-gradient-to-r from-slate-900/90 to-slate-800/50 backdrop-blur-xl border rounded-2xl p-5 group cursor-pointer
                  ${apt.urgent ? 'border-red-500/50 shadow-lg shadow-red-500/20' : `border-${statusColor}-500/20 hover:border-${statusColor}-500/40`}
                  transition-all`}
              >
                {/* Barre de statut */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-${statusColor}-400 to-${statusColor}-600`} />

                {/* Badge urgence */}
                {apt.urgent && (
                  <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-1 px-3 py-1 bg-red-500/20 border border-red-500/50 rounded-full text-xs font-bold text-red-400 animate-pulse">
                      <AlertCircle className="w-3 h-3" />
                      URGENT
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  {/* Infos principales */}
                  <div className="flex items-center gap-6">
                    {/* Heure */}
                    <div className="flex flex-col items-center">
                      <Clock className="w-6 h-6 text-emerald-400 mb-1" />
                      <span className="text-xl font-bold text-white">{apt.time}</span>
                      <span className="text-xs text-gray-400">{apt.duration} min</span>
                    </div>

                    {/* Divider */}
                    <div className="w-px h-16 bg-gradient-to-b from-transparent via-gray-700 to-transparent" />

                    {/* Patient */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="font-bold text-white text-lg">{apt.patient}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Phone className="w-3 h-3" />
                        {apt.phone}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 bg-${statusColor}-500/20 text-${statusColor}-400 text-xs font-semibold rounded-lg`}>
                          {apt.type}
                        </span>
                        <span className="text-xs text-gray-500">avec {apt.doctor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions et statut */}
                  <div className="flex items-center gap-4">
                    {/* Statut */}
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`w-5 h-5 text-${statusColor}-400`} />
                      <span className={`text-sm font-medium text-${statusColor}-400 capitalize`}>
                        {apt.status}
                      </span>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-emerald-500/20 rounded-lg hover:bg-emerald-500/30 transition-all"
                        title="Appel vidéo"
                      >
                        <Video className="w-4 h-4 text-emerald-400" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-cyan-500/20 rounded-lg hover:bg-cyan-500/30 transition-all"
                        title="Rappel"
                      >
                        <Bell className="w-4 h-4 text-cyan-400" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 🆕 Modal nouveau rendez-vous */}
      <AnimatePresence>
        {showNewRdv && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewRdv(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-emerald-500/30 rounded-3xl p-8 z-50 shadow-2xl"
            >
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-emerald-400" />
                Nouveau Rendez-vous
              </h2>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nom du patient"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-gray-700 rounded-xl text-white placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="px-4 py-3 bg-slate-800/50 border border-gray-700 rounded-xl text-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  <input
                    type="time"
                    className="px-4 py-3 bg-slate-800/50 border border-gray-700 rounded-xl text-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <textarea
                  placeholder="Motif de consultation"
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-gray-700 rounded-xl text-white placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                />

                <div className="flex gap-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowNewRdv(false)}
                    className="flex-1 px-6 py-3 bg-slate-700 rounded-xl font-semibold hover:bg-slate-600 transition-all"
                  >
                    Annuler
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-semibold shadow-lg shadow-emerald-500/30"
                  >
                    Créer le RDV
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}