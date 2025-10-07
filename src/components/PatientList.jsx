import React, { useState } from 'react';

const mockPatients = [
  {
    id: "DP0001",
    nom: "Kouame Sidoine",
    naissance: "12 Mars 1993",
    tel: "(+225) 07 87 23 45 67",
    archiveDate: "19 mars 2024 - 10H15",
    sexe: "M",
    archive: "Oui",
  },
  {
    id: "DP0002",
    nom: "Traoré Aïcha",
    naissance: "05 Janvier 1989",
    tel: "(+225) 01 23 45 67 89",
    archiveDate: "20 mars 2024 - 09H00",
    sexe: "F",
    archive: "Non",
  },
  {
    id: "DP0003",
    nom: "Bamba Karim",
    naissance: "23 Août 1975",
    tel: "(+225) 05 11 22 33 44",
    archiveDate: "10 mars 2024 - 15H45",
    sexe: "M",
    archive: "Oui",
  },
  {
    id: "DP0004",
    nom: "Koné Mariam",
    naissance: "14 Février 1990",
    tel: "(+225) 07 99 88 77 66",
    archiveDate: "22 mars 2024 - 11H30",
    sexe: "F",
    archive: "Non",
  },
];

const PatientList = ({ activeTab = "liste-des-patients" }) => {
  const [search, setSearch] = useState("");

  // Filtrage par onglet
  const tabFilteredPatients = mockPatients.filter((patient) => {
    if (activeTab === "historiques") return patient.archive === "Oui";
    if (activeTab === "demande-en-cours") return patient.archive === "Non";
    return true; // liste-des-patients
  });

  // Filtrage par recherche
  const filteredPatients = tabFilteredPatients.filter((p) =>
    p.nom.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.tel.includes(search)
  );

  return (
    <div className="space-y-3">
      {/* Champ de recherche */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Rechercher un patient (id, Téléphone ...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
        />
      </div>

      {/* Liste des patients */}
      {filteredPatients.length > 0 ? (
        filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow border border-gray-100"
          >
            {/* Infos principales */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                {patient.nom.split(' ').map((n) => n[0]).join('').toUpperCase()}
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">
                  {patient.nom}{' '}
                  <span className="text-emerald-500 text-xs font-mono">
                    ({patient.id})
                  </span>
                </h4>
                <p className="text-sm text-gray-500">
                  {patient.naissance} • {patient.tel}
                </p>
              </div>
            </div>

            {/* Infos secondaires */}
            <div className="flex items-center gap-4 flex-wrap justify-end">
              <span className="text-sm text-gray-600">{patient.archiveDate}</span>

              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                {patient.sexe}
              </span>

              <span
                className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  patient.archive === 'Oui'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                {patient.archive === 'Oui' ? 'Archivé' : 'Actif'}
              </span>

              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Dossier Patient
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center text-gray-400 italic py-10">
          Aucun patient trouvé pour cette recherche ou cet onglet.
        </div>
      )}

      {/* Pagination statique (exemple) */}
      <div className="mt-6 flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`w-10 h-10 rounded-lg font-medium transition-all ${
              page === 1
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PatientList;
