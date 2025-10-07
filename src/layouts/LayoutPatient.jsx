import React from "react";

export default function LayoutPatient() {
  const patients = Array(8).fill({
    nom: "Kouame Sidonie",
    dateNaissance: "12 Mars 1993",
    tel: "(+225) 07 8XX XXX XX",
    dateArchive: "19 mars 2024 - 10H15",
    sexe: "F",
    archive: "Oui",
  });

  return (
    <div className="bg-white/80 backdrop-blur-2xl rounded-3xl shadow-xl p-8 border border-emerald-100/30">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Liste des patients</h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Rechercher un patient (id, Téléphone...)"
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring focus:ring-emerald-100 outline-none"
        />
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-gray-500 text-sm border-b border-gray-100">
            <th className="text-left py-2">Patient</th>
            <th className="text-left py-2">Date de naissance</th>
            <th className="text-left py-2">Téléphone</th>
            <th className="text-left py-2">Date dernier archivage</th>
            <th className="text-left py-2">Sexe</th>
            <th className="text-left py-2">Archivé</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p, i) => (
            <tr
              key={i}
              className="border-b border-gray-50 hover:bg-emerald-50/50 transition-all"
            >
              <td className="py-3 font-medium text-emerald-700">{p.nom}</td>
              <td className="py-3">{p.dateNaissance}</td>
              <td className="py-3">{p.tel}</td>
              <td className="py-3">{p.dateArchive}</td>
              <td className="py-3">{p.sexe}</td>
              <td className="py-3">{p.archive}</td>
              <td className="py-3">
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-md transition-all">
                  Dossier Patient
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between items-center text-sm text-gray-500 mt-4">
        <p>Affichage des données 1 à 8 sur 256 000 entrées</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={`px-3 py-1 rounded-full ${
                n === 1 ? "bg-emerald-500 text-white" : "hover:bg-emerald-100"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
