import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, FileText, Archive, BarChart3, Settings, HelpCircle, Maximize2, Minimize2, X, Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react';


const DashboardPage = () => {
  const [openModules, setOpenModules] = useState([]);
  const [activeModule, setActiveModule] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const MODULES = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3, color: '#10B981' },
    { id: 'patients', name: 'Patients', icon: User, color: '#10B981' },
    { id: 'archivage', name: 'Archivage', icon: Archive, color: '#10B981' },
    { id: 'rapports', name: 'Rapports', icon: FileText, color: '#10B981' },
    { id: 'parametres', name: 'Paramètres', icon: Settings, color: '#10B981' },
    { id: 'faqs', name: 'Faqs', icon: HelpCircle, color: '#10B981' },
  ];

  const openModule = (moduleId) => {
    setActiveModule(moduleId);
    if (!openModules.includes(moduleId)) {
      setOpenModules([...openModules, moduleId]);
    }
  };

  const closeModule = () => {
    setActiveModule(null);
    setIsMaximized(false);
  };

  const activeModuleData = MODULES.find(m => m.id === activeModule);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-emerald-500 to-emerald-600 flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <div>
                <h3 className="text-emerald-600 font-bold">Dr. Diomande</h3>
                <p className="text-gray-600 text-sm">Médecin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="flex-1 px-4">
          <div className="mb-6">
            <p className="text-white/70 text-xs font-semibold uppercase px-4 mb-3">PRINCIPAL</p>
            <button
              onClick={() => openModule('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white transition-all ${
                activeModule === 'dashboard' ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </button>
            <button
              onClick={() => openModule('patients')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white transition-all ${
                activeModule === 'patients' ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="font-medium">Patients</span>
            </button>
            <button
              onClick={() => openModule('archivage')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white transition-all ${
                activeModule === 'archivage' ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <Archive className="w-5 h-5" />
              <span className="font-medium">Archivage</span>
            </button>
          </div>

          <div>
            <p className="text-white/70 text-xs font-semibold uppercase px-4 mb-3">VOIR PLUS</p>
            <button
              onClick={() => openModule('rapports')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10 transition-all"
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">Rapports</span>
            </button>
            <button
              onClick={() => openModule('parametres')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10 transition-all"
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Paramètres</span>
            </button>
            <button
              onClick={() => openModule('faqs')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10 transition-all"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="font-medium">Faqs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        <AnimatePresence>
          {activeModule && activeModuleData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`absolute bg-white rounded-3xl shadow-2xl overflow-hidden ${
                isMaximized 
                  ? 'inset-4' 
                  : 'top-8 left-8 right-8 bottom-8'
              }`}
            >
              {/* Window Header */}
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-xl">
                      <activeModuleData.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-xl">Dossier Patient / Patients</h2>
                      <p className="text-white/80 text-sm">Mardi 21 mars 2025 | Ouattara Salimata</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsMaximized(!isMaximized)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      {isMaximized ? <Minimize2 className="w-5 h-5 text-white" /> : <Maximize2 className="w-5 h-5 text-white" />}
                    </button>
                    <button
                      onClick={closeModule}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              {activeModule === 'patients' && (
                <div className="p-6 h-[calc(100%-80px)] overflow-auto">
                  <div className="bg-white rounded-2xl">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-gray-800">Liste des patients</h3>
                      <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-medium transition-colors">
                        <Plus className="w-5 h-5" />
                        Nouveau patient
                      </button>
                    </div>

                    <div className="flex gap-3 mb-6">
                      <button className="px-6 py-2.5 bg-emerald-500 text-white rounded-lg font-medium">
                        Liste des patients
                      </button>
                      <button className="px-6 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-lg font-medium hover:bg-gray-50">
                        Historiques
                      </button>
                      <button className="px-6 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-lg font-medium hover:bg-gray-50">
                        Demande en cours
                      </button>
                    </div>

                    <div className="mb-6">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Rechercher un patient (id, Téléphone ...)"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Patient</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date de naissance</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Téléphone</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date dernier archivage</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Sexe</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Une fois Archivé ?</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {[...Array(8)].map((_, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                              <td className="px-6 py-4">
                                <div>
                                  <p className="font-semibold text-gray-800">Kouame Sidoine</p>
                                  <p className="text-sm text-emerald-600">(#0123141hxB1k)</p>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-600">12 Mars 1993</td>
                              <td className="px-6 py-4 text-gray-600">(+225) 07 8XX XXX XX</td>
                              <td className="px-6 py-4 text-gray-600">19 mars 2024 - 10H15</td>
                              <td className="px-6 py-4">
                                <span className="text-gray-800 font-medium">{i % 3 === 0 ? 'M' : 'F'}</span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="text-gray-800 font-medium">{i % 2 === 0 ? 'Oui' : 'Non'}</span>
                              </td>
                              <td className="px-6 py-4">
                                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                                  <User className="w-4 h-4" />
                                  Dossier Patient
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-6">
                      <p className="text-sm text-gray-600">Affichage des données 1 à 8 sur 256 000 entrées</p>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <ChevronLeft className="w-5 h-5 text-gray-600" />
                        </button>
                        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium">1</button>
                        <button className="px-4 py-2 hover:bg-gray-100 text-gray-600 rounded-lg font-medium">2</button>
                        <button className="px-4 py-2 hover:bg-gray-100 text-gray-600 rounded-lg font-medium">3</button>
                        <button className="px-4 py-2 hover:bg-gray-100 text-gray-600 rounded-lg font-medium">4</button>
                        <span className="px-2 text-gray-600">...</span>
                        <button className="px-4 py-2 hover:bg-gray-100 text-gray-600 rounded-lg font-medium">40</button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <ChevronRight className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeModule !== 'patients' && (
                <div className="flex items-center justify-center h-[calc(100%-80px)]">
                  <div className="text-center">
                    <activeModuleData.icon className="w-24 h-24 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-2xl font-bold text-gray-700 mb-2">Module {activeModuleData.name}</h3>
                    <p className="text-gray-500">Contenu à venir...</p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
};