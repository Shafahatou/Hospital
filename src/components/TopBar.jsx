import React from "react";
import { Plus } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg px-8 py-4 flex justify-between items-center border border-emerald-100/40">
      {/* Titre */}
      <div>
        <h1 className="text-emerald-700 font-bold text-2xl">Dossier Patient</h1>
        <p className="text-gray-500 text-sm">
          Mardi 21 mars 2025 | <span className="text-emerald-600 font-medium">Ouattara Salimata</span>
        </p>
      </div>

      {/* Bouton */}
      <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full px-6 py-2 flex items-center gap-2 shadow-md hover:shadow-lg transition-all">
        <Plus size={18} /> Nouveau patient
      </button>
    </div>
  );
}
