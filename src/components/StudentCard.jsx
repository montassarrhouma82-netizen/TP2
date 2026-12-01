import { Link } from "react-router-dom";

function StudentCard({ etudiant, onModifier, onSupprimer }) {
  return (
    <div className="card">
      {etudiant.image && <img src={etudiant.image} alt="Photo étudiant" />}

      <h2>Fiche étudiant</h2>

      <p>Nom et Prénom : {etudiant.prenom} {etudiant.nom}</p>
      <p>Email : {etudiant.email}</p>
      <p>Téléphone : {etudiant.telephone}</p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année d'étude : {etudiant.anneeEtude}</p>
      <p>Groupe : {etudiant.groupe}</p>
      <p>Ville : {etudiant.ville}</p>

      <Link className="btn-link" to={`/etudiants/${etudiant.id}`}>
        Voir les détails
      </Link>
      <button type="button" onClick={() => onModifier(etudiant)}>
        Modifier
      </button>
      <button type="button" onClick={() => onSupprimer(etudiant.id)}>
        Supprimer
      </button>
    </div>
  );
}

export default StudentCard;
