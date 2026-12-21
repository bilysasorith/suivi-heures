/* ============================================================
   FICHIER À MODIFIER — Suivi des heures Infogreffe
   ------------------------------------------------------------
   1) Adapte la config si besoin (date de début, objectif, tarif).
   2) Ajoute une ligne dans `heures` à chaque séance de travail.
      Format : { date: "AAAA-MM-JJ", heures: 2.5, note: "Ce que j'ai fait" }
      - date   : le jour où tu as travaillé (ex "2026-09-03")
      - heures : nombre d'heures (décimales OK : 1.5 = 1h30)
      - min    : alternative à `heures`, en minutes exactes (ex : min: 20).
                 À préférer pour les durées < 1h (évite les arrondis).
      - note   : courte description (facultatif)
   3) Enregistre, puis "commit + push" sur GitHub (voir README).
   ============================================================ */

window.SUIVI = {
  config: {
    prestataire: "",               // ton nom (vide = masqué, page publique)
    client: "",                    // le client (vide = masqué, page publique)
    debut: "2026-09-01",           // 1er jour de la mission (un LUNDI de préférence)
    objectifMensuel: 40,           // OBJECTIF RÉEL : 40 h par mois (fixe, quel que soit le mois)
    heuresParSemaine: 10,          // simple repère de rythme (~10 h/semaine)
    tarifHoraire: 30,              // € par heure
    devise: "€",

    // Surcharge ponctuelle de l'objectif d'un mois précis (en heures), si besoin.
    // Clé = numéro du mois (1 = janvier … 12 = décembre). Ex : { 8: 20 } pour août.
    objectifsMois: {},
  },

  // Ajoute tes séances ici (les plus récentes en haut ou en bas, peu importe) :
  heures: [
    { date: "2026-08-31", heures: 0.5, note: "Échanges avec Anne pour l'article Coaching + recherches codes NAF à utiliser" },
    { date: "2026-09-01", heures: 1.5, note: "PPT Août 2026 pour l'équipe communication" },
    { date: "2026-09-04", heures: 1,   note: "Réunion CNGTC avec Jean-Baptiste" },
    { date: "2026-09-06", heures: 2,   note: "PPT coaching et salle de sport pour l'équipe communication" },
    { date: "2026-09-07", heures: 0.5, note: "Échanges avec Nicolas François et Philippe LOPEZ + test requête SQL" },
    { date: "2026-09-07", min: 20, note: "Légère correction PPT + check fichier prévention (présence SIREN ou secteur ?)" },
    { date: "2026-09-08", heures: 2,   note: "Accès et analyse fichier Marketplace PCL à la demande de Katrin TILLMANS" },
    { date: "2026-09-08", heures: 1,   note: "Extraction, requête SQL WS EE + call avec Philippe LOPEZ + début tutoriel DBeaver" },
    { date: "2026-09-09", heures: 1.5, note: "Requête SQL Ventilation par type d'inscription pour Philippe LOPEZ" },
    { date: "2026-09-09", min: 20, note: "Vérification chiffre Gard pour Philippe DAO" },
    { date: "2026-09-11", min: 20, note: "Vérification chiffre article coaching salle pour Delphine" },
    { date: "2026-09-12", heures: 4,    note: "Script Baromètre S1 2026 des principaux territoires économiques français — partie 1 (pour Katrin TILLMANS)" },
    { date: "2026-09-13", heures: 3,    note: "Finalisation Baromètre S1 2026 des principaux territoires économiques français — partie 2 (pour Katrin TILLMANS)" },
    { date: "2026-09-14", heures: 0.75, note: "Requête SQL EE par client pour Philippe LOPEZ" },
    { date: "2026-09-16", min: 30, note: "Extraction hors RCS pour Philippe LOPEZ" },
    { date: "2026-09-16", heures: 1, note: "Requête SQL pour Philippe DAO" },
    { date: "2026-09-22", heures: 2, note: "Analyse PPT de Philippe LOPEZ + ticket pour François NICOLAS" },
    { date: "2026-09-22", min: 20, note: "Point réunion stats CNGTC avec Jean-Baptiste" },
    { date: "2026-09-22", heures: 2.5, note: "Compréhension et analyse de l'écart d'extraction avec Borhane" },
    { date: "2026-09-23", min: 30, note: "Correction infographie chiffres Objectif GARD" },
    { date: "2026-09-24", heures: 1.5, note: "Essai d'extraction avec Borhane (pour Philippe DAO)" },
    { date: "2026-09-27", heures: 1, note: "Reformulation du problème WS EE" },
    { date: "2026-09-28", min: 30, note: "Extraction WS EE CA" },
    { date: "2026-09-28", heures: 1, note: "Voir requête SQL avec Nicolas François" },
    { date: "2026-09-28", min: 30, note: "Extraction Dirigeants" },
    { date: "2026-09-28", min: 30, note: "Extraction WS EE CA" },
    { date: "2026-09-29", heures: 1, note: "Organisation et cadrage des prochains articles, avec Delphine et Anne" },
    { date: "2026-09-29", min: 30, note: "Extraction dirigeant étranger pour Philippe DAO" },
    { date: "2026-09-30", min: 20, note: "Extraction pour Philippe DAO" },
    { date: "2026-09-30", min: 30, note: "Retour aux interrogations de Jérôme" },
    { date: "2026-09-30", min: 50, note: "Rattrapage réunion CNGTC lot 3" },
    { date: "2026-09-30", heures: 1.5, note: "Préparation du script T3" },
    { date: "2026-10-01", heures: 6.5, note: "PPT T3 National, Mensuel Septembre, Gard, Manche + Modification du script + Vérification et identification des anomalies/écarts" },
    { date: "2026-10-02", heures: 1, note: "Extraction SQL dirigeant étranger, Vérification CP et Carrousel" },
    { date: "2026-10-02", heures: 1, note: "Script trimestriel : ajout des mois" },
    { date: "2026-10-03", heures: 6, note: "Script forme juridique (trimestriel, semestriel, mensuel) Commerçant + PPT Services à la personne" },
    { date: "2026-10-04", heures: 4, note: "PPT T3 Régions" },
    { date: "2026-10-05", heures: 0.75, note: "Vérification article + Requête SQL dirigeant" },
    { date: "2026-10-06", min: 30, note: "Lot 3 avec Jean-Baptiste" },
    { date: "2026-10-06", heures: 2.5, note: "Création des XSD du Lot 3" },
    { date: "2026-10-06", min: 30, note: "Requête + de 100M entreprises + mail à François car anomalie" },
    { date: "2026-10-08", min: 30, note: "Suite requête 100M CA entreprises" },
    { date: "2026-10-09", heures: 1, note: "Mise à jour de l'Excel Les Échos T3" },
    { date: "2026-10-09", heures: 3, note: "Interface graphique script" },
    { date: "2026-10-10", heures: 4, note: "Interface graphique script" },
    { date: "2026-10-11", min: 30, note: "Vérification des chiffres articles Services à la personne" },
    { date: "2026-10-11", min: 30, note: "Requête SQL pour Philippe LOPEZ" },
    { date: "2026-10-12", min: 30, note: "Requête SQL pour Philippe LOPEZ" },
    { date: "2026-10-12", heures: 1, note: "Call avec Jean-Baptiste + Correction XSD et fichier Excel" },
    { date: "2026-10-12", heures: 1, note: "Investigation cellule vide + correction dans le script + correction fichier Les Échos T3" },
    { date: "2026-10-15", heures: 1, note: "PPT Gard Services à la personne" },
    { date: "2026-10-16", min: 10, note: "Renvoi des PPT Régions à Anne" },
    { date: "2026-10-19", heures: 1, note: "Vérification des chiffres et PPT pour Sébastien SAILLARD" },
    { date: "2026-10-20", min: 10, note: "PPT T3 transmis à Anne" },
    { date: "2026-10-20", min: 30, note: "Vérification chiffres article Gard Services à la personne" },
    { date: "2026-10-20", min: 20, note: "Appel avec Philippe" },
    { date: "2026-10-21", min: 30, note: "PCL Année 2024/2025" },
    { date: "2026-10-22", min: 30, note: "Appel avec Jean-Baptiste" },
    { date: "2026-10-23", heures: 2, note: "PPT Greffe de Gap + Gap, Briançon, Embrun, Tallard, Veynes, Laragne" },
    { date: "2026-10-25", heures: 2, note: "Correction stats Lot 3 pour Jean-Baptiste" },
    { date: "2026-10-27", min: 45, note: "PPT T3 Greffe de Chambéry et ville de Chambéry" },
    { date: "2026-10-29", heures: 1, note: "PPT féminin Var" },
    { date: "2026-10-30", heures: 1, note: "PPT S1 T3 Greffe de Chambéry, Savoie, Nîmes et ville de Nîmes" },
    { date: "2026-11-02", heures: 1.5, note: "PPT féminin PACA et national" },
    { date: "2026-11-02", heures: 1, note: "PPT Mensuel Octobre + Anomalie Martinique + Vérification" },
    { date: "2026-11-02", min: 30, note: "Réponse mail Statistiques T3 2026 à Philippe DAO" },
    { date: "2026-11-02", min: 45, note: "Requête SQL pour Jérôme" },
    { date: "2026-11-06", heures: 4.5, note: "Passage sur site" },
    { date: "2026-11-08", min: 30, note: "Requête SQL" },
    { date: "2026-11-09", heures: 1.5, note: "Requête SQL" },
    { date: "2026-11-10", min: 30, note: "Extraction BE, INSSTR et requête SQL" },
    { date: "2026-11-12", heures: 2.5, note: "Stats santé" },
    { date: "2026-11-13", heures: 1.25, note: "Réunion Lot 3 + Modification XSD" },
    { date: "2026-11-13", heures: 2, note: "Extraction StockESS, croisement avec le fichier PCL/Radiation + Analyse national et PACA" },
    { date: "2026-11-25", heures: 1.5, note: "Requête SQL Philippe DAO Stock RCS 1M" },
    { date: "2026-11-26", heures: 2.5, note: "Vérification extraction Stock RCS 1M CA" },
    { date: "2026-11-04", heures: 1, note: "Correction Stats Octobre + Retirer martinique" },
    { date: "2026-11-17", heures: 2, note: "Requête SQL Comptes confidentiels" },
    { date: "2026-11-18", heures: 1.5, note: "Requête SQL comptes confidentiels" },
    { date: "2026-11-19", heures: 1, note: "Requête SQL comptes confidentiels aves les champs habituels" },
    { date: "2026-11-20", heures: 1.75, note: "Étude de la faisabilité suite au mail d'Anne sur le taux de procédure + demande à François" },
    { date: "2026-11-27", heures: 2, note: "Stats Santé Gard pour Anne  + Vérification" },
    { date: "2026-11-19", heures: 1, note: "Discussion du prochain article avec Delphine et Anne + voir si c'est faisable" },
    { date: "2026-11-20", min: 30, note: "Vérification secteur santé chiffres de l'article Santé" },
    { date: "2026-11-27", heures: 2, note: "PPT secteur jouet pour Delphine" },
    { date: "2026-11-28", heures: 4, note: "Changement code et template en Arial" },
    { date: "2026-11-29", heures: 2.5, note: "Regroupement de toutes les requêtes SQL" },
    { date: "2026-12-01", heures: 3, note: "Stats Novembre 2026" },
    { date: "2026-12-02", min: 20, note: "Vérification des chiffres" },
    { date: "2026-12-03", heures: 1.5, note: "Requête SQL SteMission modifié" },
    { date: "2026-12-03", min: 30, note: "Requête SQL Jérôme + Mail" },
    { date: "2026-12-03", heures: 2, note: "Début correction radiations rapportées" },
    { date: "2026-12-07", min: 45, note: "Requête SQL pour Jérôme" },
    { date: "2026-12-06", heures: 1, note: "Connexion/Setup à la base de données judiciaire" },
    { date: "2026-12-04", heures: 4, note: "PPT régions + départements + vérification" },
    { date: "2026-12-08", heures: 1.5, note: "Réponse à Anne pour les PCL + Extraction" },
    { date: "2026-12-08", heures: 1.5, note: "Amélioration du script (rangement dossier outputs)" },
    { date: "2026-12-09", heures: 1, note: "Inscriptions privilèges sécurité sociale pour Philippe de Janvier 2026 à Nov 2026" },
    { date: "2026-12-09", heures: 1, note: "Note méthodologique pour Anne" },
    { date: "2026-12-09", heures: 1, note: "Secteur jouet Gard" },
    { date: "2026-12-10", heures: 1.5, note: "Note méthodologique" },
    { date: "2026-12-11", heures: 1.5, note: "Note méthodologique suite au retour de Philippe" },
    { date: "2026-12-11", heures: 1.5, note: "Visio CNGTC rattrapage + Appel avec JB + Modification excel" },
    { date: "2026-12-16", min: 30, note: "Réponse mail + préparation atelier" },
    { date: "2026-12-17", heures: 6, note: "Script + préparation atelier" },
    { date: "2026-12-18", heures: 1, note: "Transport" },
    { date: "2026-12-18", heures: 3, note: "Site présentiel" },
    { date: "2026-12-19", heures: 3, note: "Zoom NAF" },
    { date: "2026-12-18", heures: 3, note: "Script" },
    { date: "2026-12-19", heures: 3, note: "Dossier à trier + Divergences" },
    { date: "2026-12-20", heures: 6, note: "Préparation atelier 2 + ZIP + PPT + Test pour avoir un dossier commun" },
    { date: "2026-12-15", heures: 5, note: "Refonte Interface" },
    { date: "2026-12-14", heures: 1.5, note: "Jean Baptiste Correction Excel" },
  ],
};
