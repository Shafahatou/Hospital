import React from "react";
import { FileText, Calendar, BarChart } from "lucide-react";

const RapportsContent = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">Rapports Médicaux</h1>

      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar /> <span>Période : Octobre 2025</span>
          </div>
          <button className="bg-emerald-500 text-white px-4 py-2 rounded-xl hover:bg-emerald-600 flex items-center gap-2">
            <FileText size={18} /> Générer un rapport
          </button>
        </div>

        <div className="border-2 border-dashed rounded-xl h-64 flex items-center justify-center text-gray-400">
          <BarChart size={40} className="mr-2 text-emerald-400" />
          <p>Graphiques des performances à venir...</p>
        </div>
      </div>
    </div>
  );
};

export default RapportsContent;
