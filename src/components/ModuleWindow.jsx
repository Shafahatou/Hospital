import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, X } from 'lucide-react';

// Importer les composants de chaque module
import PatientsContent from './modules/PatientsContent';
import DashboardContent from './modules/DashboardContent';
import ArchivageContent from './modules/ArchivageContent';
import RapportsContent from './modules/RapportsContent';
import ParametresContent from './modules/ParametresContent';
import FaqsContent from './modules/FaqsContent';

const ModuleWindow = ({ module, isMaximized, onClose, onToggleMaximize }) => {
  // Rendu dynamique selon le module
  const renderContent = () => {
    switch (module.id) {
      case 'patients':
        return <PatientsContent />;
      case 'dashboard':
        return <DashboardContent />;
      case 'archivage':
        return <ArchivageContent />;
      case 'rapports':
        return <RapportsContent />;
      case 'parametres':
        return <ParametresContent />;
      case 'faqs':
        return <FaqsContent />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <module.icon className="w-24 h-24 mx-auto mb-4 text-gray-300" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                Module {module.name}
              </h3>
              <p className="text-gray-500">Contenu à venir...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`absolute bg-white rounded-3xl shadow-2xl overflow-hidden ${
        isMaximized ? 'inset-4' : 'top-8 left-8 right-8 bottom-8'
      }`}
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${module.gradient} px-6 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <module.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">{module.name}</h2>
              <p className="text-white/80 text-sm">
                Mardi 21 mars 2025 | Ouattara Salimata
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onToggleMaximize}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              {isMaximized ? (
                <Minimize2 className="w-5 h-5 text-white" />
              ) : (
                <Maximize2 className="w-5 h-5 text-white" />
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 h-[calc(100%-80px)] overflow-auto">{renderContent()}</div>
    </motion.div>
  );
};

export default ModuleWindow;
