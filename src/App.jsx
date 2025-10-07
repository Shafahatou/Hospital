import React, { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import DashboardContent from "./components/modules/DashboardContent";
import PatientsContent from "./components/modules/PatientsContent";
import ArchivageContent from "./components/modules/ArchivageContent";
import RapportsContent from "./components/modules/RapportsContent";
import ParametresContent from "./components/modules/ParametresContent";
import FaqsContent from "./components/modules/FaqsContent";
import RendezVousContent from "./components/modules/RendezVousContent";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false); // 👈 ajout

  const renderModuleContent = () => {
    switch (activeModule) {
      case "dashboard":
        return <DashboardContent />;
      case "patients":
        return <PatientsContent />;
      case "archivage":
        return <ArchivageContent />;
      case "rapports":
        return <RapportsContent />;
      case "parametres":
        return <ParametresContent />;
      case "faqs":
        return <FaqsContent />;
      case "rendezvous":
        return <RendezVousContent />;
      default:
        return <DashboardContent />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }


  return (
    <div
  className="flex h-screen bg-cover bg-center text-white relative"
  style={{
    backgroundImage: "url('/background.jpg')", 
  }}
>
  {/* couche de dégradé semi-transparente au-dessus */}
  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-emerald-950/70 to-black/90 backdrop-blur-sm"></div>
  
  {/* Bouton pour ouvrir la sidebar quand elle est fermée */}
    {!sidebarOpen && (
      <button
        onClick={() => setSidebarOpen(true)}
        className="absolute top-4 left-4 z-50 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-lg transition"
      >
        ☰
      </button>
    )}

  {/* contenu principal */}
  <div className="relative flex flex-1">
    <Sidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      activeModule={activeModule}
      openModule={setActiveModule}
    />
    <main className="flex-1 p-8 overflow-y-auto">{renderModuleContent()}</main>
  </div>
</div>

  );
}
