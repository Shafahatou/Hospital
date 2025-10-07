import { User, FileText, Archive, BarChart3, Settings, HelpCircle } from 'lucide-react';

export const MODULES = [
  { 
    id: 'dashboard', 
    name: 'Dashboard', 
    icon: BarChart3, 
    color: '#10B981' 
  },
  { 
    id: 'patients', 
    name: 'Patients', 
    icon: User, 
    color: '#10B981' 
  },
  { 
    id: 'archivage', 
    name: 'Archivage', 
    icon: Archive, 
    color: '#10B981' 
  },
  { 
    id: 'rapports', 
    name: 'Rapports', 
    icon: FileText, 
    color: '#10B981' 
  },
  { 
    id: 'parametres', 
    name: 'Paramètres', 
    icon: Settings, 
    color: '#10B981' 
  },
  { 
    id: 'faqs', 
    name: 'Faqs', 
    icon: HelpCircle, 
    color: '#10B981' 
  },
];