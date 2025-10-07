import React from "react";
import { motion } from "framer-motion";
import { FolderOpen, Download, Trash2, Search, CloudUpload, FileText } from "lucide-react";

const ArchivageContent = () => {
  const dossiers = [
    { nom: "Dossier_001", date: "05 Oct 2025", taille: "3.2 Mo" },
    { nom: "Dossier_002", date: "01 Oct 2025", taille: "1.8 Mo" },
    { nom: "Dossier_003", date: "28 Sept 2025", taille: "4.5 Mo" },
  ];

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-white via-gray-50 to-emerald-50">
      {/* Titre principal animé */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-semibold text-emerald-700 mb-6 flex items-center gap-3"
      >
        <FolderOpen className="text-emerald-500 w-10 h-10" /> Archivage 
      </motion.h1>

      {/* Barre de recherche et upload */}
      <div className="flex items-center justify-between mb-8">
        <div className="relative w-1/2">
          <Search className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un dossier..."
            className="pl-10 pr-4 py-2 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-400 outline-none transition"
          />
        </div>

        <button className="flex items-center gap-2 bg-emerald-500 text-white px-5 py-2 rounded-xl shadow hover:bg-emerald-600 transition">
          <CloudUpload /> Importer
        </button>
      </div>

      {/* Table des dossiers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
      >
        <table className="w-full text-left border-separate border-spacing-y-3">
          <thead>
            <tr className="text-gray-600 text-sm uppercase">
              <th className="pb-3">Nom du dossier</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Taille</th>
              <th className="pb-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {dossiers.map((dossier, index) => (
              <motion.tr
                key={index}
                whileHover={{ scale: 1.01 }}
                className="bg-gray-50 hover:bg-emerald-50 rounded-xl transition-all duration-200"
              >
                <td className="py-3 px-2 font-medium flex items-center gap-2">
                  <FileText className="text-emerald-400" /> {dossier.nom}
                </td>
                <td className="px-2 text-gray-600">{dossier.date}</td>
                <td className="px-2 text-gray-600">{dossier.taille}</td>
                <td className="px-2 text-center">
                  <div className="flex justify-center gap-4">
                    <Download className="text-blue-500 hover:text-blue-700 cursor-pointer" />
                    <Trash2 className="text-red-500 hover:text-red-700 cursor-pointer" />
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default ArchivageContent;
