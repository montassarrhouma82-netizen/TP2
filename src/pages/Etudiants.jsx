import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
    setAfficherFormulaire(false);
  }
  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }
  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );

    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }
  function basculerFormulaire() {
    if (afficherFormulaire) {
      setEtudiantAModifier(null);
    }
    setAfficherFormulaire(!afficherFormulaire);
  }
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    (etudiant.filiere || "").toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button className="btn-toggle" onClick={basculerFormulaire}>
          {afficherFormulaire ? "×" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <input
        type="text"
        className="search"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="students">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onModifier={modifierEtudiant}
            onSupprimer={supprimerEtudiant}
          />
        ))}
      </div>

      {etudiantsFiltres.length === 0 && (
        <p className="vide">Aucun étudiant trouvé.</p>
      )}
    </section>
  );
}

export default Etudiants;
