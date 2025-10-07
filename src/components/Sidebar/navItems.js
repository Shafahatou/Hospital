import {
  LayoutDashboard,
  Users,
  Calendar,
  Pill,
  TestTube,
  CreditCard,
  Hospital,
  Siren,
  UserCog,
  BarChart3,
  MessageSquare,
  Package,
  Bell,
  Archive,
  FileBarChart,
  Settings,
  HelpCircle
} from "lucide-react";

export const navItems = [
  // 🎯 SECTION PRINCIPALE
  { 
    id: "dashboard", 
    name: "Tableau de bord", 
    icon: LayoutDashboard,
    section: "principal"
  },
  { 
    id: "rendez-vous", 
    name: "Rendez-vous", 
    icon: Calendar,
    section: "principal",
    badge: true // Affiche un badge de notification
  },
  { 
    id: "patients", 
    name: "Patients", 
    icon: Users,
    section: "principal"
  },
  
  // 🏥 SECTION MÉDICALE
  { 
    id: "ordonnances", 
    name: "Ordonnances", 
    icon: Pill,
    section: "medical"
  },
  { 
    id: "laboratoire", 
    name: "Laboratoire", 
    icon: TestTube,
    section: "medical"
  },
  { 
    id: "urgences", 
    name: "Urgences", 
    icon: Siren,
    section: "medical",
    urgent: true // Style spécial pour urgences
  },
  { 
    id: "hospitalisation", 
    name: "Hospitalisation", 
    icon: Hospital,
    section: "medical"
  },
  
  // 💼 SECTION GESTION
  { 
    id: "facturation", 
    name: "Facturation", 
    icon: CreditCard,
    section: "gestion"
  },
  { 
    id: "pharmacie", 
    name: "Pharmacie", 
    icon: Package,
    section: "gestion"
  },
  { 
    id: "personnel", 
    name: "Personnel", 
    icon: UserCog,
    section: "gestion"
  },
  
  // 💬 SECTION COMMUNICATION
  { 
    id: "messagerie", 
    name: "Messagerie", 
    icon: MessageSquare,
    section: "communication",
    badge: true
  },
  { 
    id: "notifications", 
    name: "Notifications", 
    icon: Bell,
    section: "communication",
    badge: true
  },
  
  // 📊 SECTION ANALYSE
  { 
    id: "statistiques", 
    name: "Statistiques", 
    icon: BarChart3,
    section: "analyse"
  },
  { 
    id: "rapports", 
    name: "Rapports", 
    icon: FileBarChart,
    section: "analyse"
  },
  
  // ⚙️ SECTION UTILITAIRES
  { 
    id: "archivage", 
    name: "Archivage", 
    icon: Archive,
    section: "utilitaires"
  },
  { 
    id: "parametres", 
    name: "Paramètres", 
    icon: Settings,
    section: "utilitaires"
  },
  { 
    id: "faqs", 
    name: "Aide", 
    icon: HelpCircle,
    section: "utilitaires"
  },
];

// Export des sections pour organiser la sidebar
export const navSections = {
  principal: { label: "Principal", color: "emerald" },
  medical: { label: "Médical", color: "blue" },
  gestion: { label: "Gestion", color: "purple" },
  communication: { label: "Communication", color: "cyan" },
  analyse: { label: "Analyse", color: "orange" },
  utilitaires: { label: "Utilitaires", color: "gray" }
};