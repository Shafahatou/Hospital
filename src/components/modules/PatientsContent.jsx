import React, { useState } from 'react';
import { Plus, Search, User, ChevronLeft, ChevronRight } from 'lucide-react';

const PatientsContent = () => {
  const [activeTab, setActiveTab] = useState('liste');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const allPatients = [
    { id: 1, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'M', archived: 'Oui' },
    { id: 2, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Oui' },
    { id: 3, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Oui' },
    { id: 4, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'M', archived: 'Oui' },
    { id: 5, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Non' },
    { id: 6, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Oui' },
    { id: 7, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Oui' },
    { id: 8, name: 'Kouame Sidoine', code: '#0123141hxB1k', birth: '12 Mars 1993', phone: '(+225) 07 8XX XXX XX', lastArchive: '19 mars 2024 - 10H15', sex: 'F', archived: 'Non' },
  ];

  const totalPages = Math.ceil(allPatients.length / itemsPerPage);
  const currentPatients = allPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white rounded-2xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-gray-800">Liste des patients</h3>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-medium transition-colors">
          <Plus className="w-5 h-5" />
          Nouveau patient
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-3">
        {[
          { id: 'liste', label: 'Liste des patients' },
          { id: 'historiques', label: 'Historiques' },
          { id: 'demande', label: 'Demande en cours' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-lg font-medium ${
              activeTab === tab.id
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un patient (id, téléphone...)"
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {[
                'Patient',
                'Date de naissance',
                'Téléphone',
                'Date dernier archivage',
                'Sexe',
                'Une fois Archivé ?',
                'Actions',
              ].map((header, idx) => (
                <th
                  key={idx}
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-600"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-gray-800">{patient.name}</p>
                    <p className="text-sm text-emerald-600">{patient.code}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{patient.birth}</td>
                <td className="px-6 py-4 text-gray-600">{patient.phone}</td>
                <td className="px-6 py-4 text-gray-600">{patient.lastArchive}</td>
                <td className="px-6 py-4 text-gray-800 font-medium">{patient.sex}</td>
                <td className="px-6 py-4 text-gray-800 font-medium">{patient.archived}</td>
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
      <div className="flex items-center gap-2 justify-end">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded-lg font-medium ${
              currentPage === i + 1
                ? 'bg-emerald-500 text-white'
                : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            {i + 1}
          </button>
        ))}
        {currentPage < totalPages && (
          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        )}
      </div>
    </div>
  );
};

export default PatientsContent;
