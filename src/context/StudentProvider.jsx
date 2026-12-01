import { useState, useEffect } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem("etudiants");
      return sauvegarde ? JSON.parse(sauvegarde) : initialEtudiants;
    } catch {
      return initialEtudiants;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("etudiants", JSON.stringify(etudiants));
    } catch {
    }
  }, [etudiants]);

  return (
    <StudentContext.Provider value={{ etudiants, setEtudiants }}>
      {children}
    </StudentContext.Provider>
  );
}
