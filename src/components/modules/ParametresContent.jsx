import React from 'react';

const ParametresContent = () => {
  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-800">Paramètres</h3>

      <div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nom d'utilisateur
          </label>
          <input
            type="text"
            value="dr.diomande"
            disabled
            className="w-full px-4 py-2 rounded-lg border bg-gray-100 text-gray-500 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="ex: docteur@soinsuite.ci"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring focus:ring-indigo-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Changer le mot de passe
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring focus:ring-indigo-200"
          />
        </div>

        <button className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium">
          Enregistrer les modifications
        </button>
      </div>
    </div>
  );
};

export default ParametresContent;
