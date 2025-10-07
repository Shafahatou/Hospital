import React from "react";
import DashboardModule from "./modules/DashboardModule";
import PatientsModule from "./modules/PatientsModule";
import DossiersModule from "./modules/DossiersModule";
import StatistiquesModule from "./modules/StatistiquesModule";
import ParametresModule from "./modules/ParametresModule";

export default function ModuleContainer({ activeModule }) {
  return (
    <div className="flex-1 bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-950 text-white p-8 relative overflow-hidden">
      {activeModule === "dashboard" && <DashboardModule />}
      {activeModule === "patients" && <PatientsModule />}
      {activeModule === "dossiers" && <DossiersModule />}
      {activeModule === "stats" && <StatistiquesModule />}
      {activeModule === "settings" && <ParametresModule />}

      {!activeModule && (
        <div className="text-center text-white/50 mt-40 text-lg">
          🧊 Sélectionnez un module à gauche pour commencer
        </div>
      )}
    </div>
  );
}
