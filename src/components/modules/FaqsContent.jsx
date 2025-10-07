import React from 'react';

const FaqsContent = () => {
  const faqs = [
    {
      question: 'Comment ajouter un nouveau patient ?',
      answer:
        'Cliquez sur le bouton "Nouveau patient" dans le module Patients puis remplissez le formulaire.',
    },
    {
      question: 'Comment restaurer un dossier archivé ?',
      answer:
        'Accédez au module Archivage, recherchez le patient et cliquez sur "Restaurer".',
    },
    {
      question: 'Comment changer mon mot de passe ?',
      answer:
        'Allez dans Paramètres et modifiez votre mot de passe dans le formulaire.',
    },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-800">FAQs</h3>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white p-4 rounded-xl border">
            <h4 className="font-semibold text-gray-700">{faq.question}</h4>
            <p className="text-sm text-gray-500 mt-2">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FaqsContent;
