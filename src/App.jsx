import './style.css';
import { useState } from 'react';

import StudentCard from './components/StudentCard.jsx';
import StudentForm from './StudentForm.jsx';

import pro from './assets/pro.webp';
import bro from './assets/bro.avif';
import woman from './assets/woman.webp';
import gra from './assets/gra.avif';

function App() {
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nom: "Rhouma",
      prenom: "Montassar",
      email: "montassarrhouma82@gmail.com",
      telephone: "95884692",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Mahdia",
      image: pro,
    },
    {
      id: 2,
      nom: "Marzouk",
      prenom: "Mariem",
      email: "mariemmarouk@gmail.com",
      telephone: "98765432",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Nabeul",
      image: woman,
    },
    {
      id: 3,
      nom: "Guesmi",
      prenom: "Amine",
      email: "ahmedbenschalah@gmail.com",
      telephone: "98765431",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Mahdia",
      image: bro,
    },
    {
      id: 4,
      nom: "Benali",
      prenom: "Maram",
      email: "marambenali@gmail.com",
      telephone: "98765430",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Sfax",
      image: gra,
    },
  ]);

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiant.id } // on conserve l'id
          : etudiant
      )
    );

    setEtudiantAModifier(null);
  }

  return (
    <div className="container">
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
      />

      {etudiants.map((etudiant) => (
        <StudentCard
          key={etudiant.id}
          etudiant={etudiant}
          onModifier={modifierEtudiant}
          onSupprimer={supprimerEtudiant}
        />
      ))}
    </div>
  );
}

export default App;