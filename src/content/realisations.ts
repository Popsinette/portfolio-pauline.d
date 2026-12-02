import type { UniversKey } from './univers';

export interface Realisation {
  id: string;
  univers: UniversKey[];
  titre: string;
  cadre: string;
  annee: string;
  contexte: string;
  problematique: string;
  intervention: string;
  demarche: string[];
  resultats: string[];
}

export const realisations: Realisation[] = [
  {
    id: 'pssi-nis2',
    univers: ['gouvernance'],
    titre: 'PSSI et trajectoire NIS2',
    cadre: 'Groupe industriel multi-sites',
    annee: '2026',
    contexte: 'Un groupe industriel réparti sur plusieurs sites, qui entre dans le périmètre de la directive NIS2.',
    problematique:
      'Harmoniser les règles de sécurité entre les sites et mesurer l’écart avec les exigences NIS2 avant de bâtir une trajectoire.',
    intervention: 'Consultante principale sur la PSSI, l’animation des ateliers, l’audit documentaire et la restitution à la direction.',
    demarche: [
      'Une série d’ateliers PSSI avec les responsables du groupe.',
      'Adaptation des règles au fonctionnement multi-sites.',
      'Audit de la couverture documentaire et analyse des écarts NIS2 et ReCyF.',
      'Priorisation des chantiers et préparation d’un support de décision.',
    ],
    resultats: [
      'PSSI et annexes.',
      'Matrice de conformité sur vingt objectifs, avec leur niveau de couverture.',
      'Plan d’action en trois axes prioritaires : gestion de crise, continuité, analyse de risques.',
    ],
  },
  {
    id: 'rssi-externalise',
    univers: ['gouvernance', 'risques'],
    titre: 'Accompagnement RSSI externalisé et CISO Assistant',
    cadre: 'Groupe agroalimentaire soumis à NIS2',
    annee: '2025 – 2026',
    contexte:
      'Un groupe de plusieurs sociétés avec un système d’information mutualisé et des sites de production, soumis à NIS2.',
    problematique:
      'Le suivi des bonnes pratiques était dispersé dans des tableurs et l’outil de gestion de la sécurité était devenu difficile à utiliser.',
    intervention: 'Référente opérationnelle de l’accompagnement, une demi-journée par semaine, aux côtés du responsable SI.',
    demarche: [
      'Reprise et simplification de la configuration de CISO Assistant.',
      'Deux référentiels distincts, informatique et industriel, avec un audit par site.',
      'Tableau de bord de suivi et évaluation des fournisseurs par questionnaires.',
      'Charte informatique et annexe IA, plan de sensibilisation, procédure d’arrivée et de départ.',
    ],
    resultats: [
      'Audits informatique et industriel centralisés pour l’ensemble des sites.',
      'Tableau de bord partagé avec le responsable SI.',
      'Accompagnement prolongé sur une nouvelle période.',
    ],
  },
  {
    id: 'crise-interne',
    univers: ['risques', 'resilience'],
    titre: 'Analyse de risques EBIOS RM et gestion de crise',
    cadre: 'Projet interne',
    annee: '2024 – 2025',
    contexte: 'Une organisation sans plan de continuité ni plan de crise formalisés, avec des responsabilités peu définies.',
    problematique: 'Identifier les services critiques, leurs dépendances et organiser la réponse en cas de crise.',
    intervention: 'Pilote du projet, du cadrage à la préparation des tests.',
    demarche: [
      'Identification de six services critiques et ateliers avec les responsables métiers.',
      'Valeurs métier, actifs, dépendances, événements redoutés, modes dégradés, RTO et RPO.',
      'RACI, planification et cadre de gestion de crise.',
      'Formalisation des analyses dans CISO Assistant.',
    ],
    resultats: [
      'Ateliers menés sur les six services, une analyse complète restituée.',
      'Fiches de services critiques, matrices d’actifs, RACI.',
      'Cadre de gestion de crise et trames de communication.',
    ],
  },
  {
    id: 'pcra-sante',
    univers: ['resilience', 'technique'],
    titre: 'PCRA et cloisonnement de l’administration',
    cadre: 'Établissement public de santé',
    annee: '2026',
    contexte: 'Un établissement de santé dont l’activité dépend fortement de la disponibilité de son système d’information.',
    problematique:
      'Garantir la reprise du système d’information après un incident majeur et limiter les risques liés aux comptes d’administration.',
    intervention: 'Consultante GRC et SSI, en coordination des volets cloisonnement, continuité et reprise.',
    demarche: [
      'Diagnostic de l’administration de l’Active Directory.',
      'Proposition de niveaux d’administration cloisonnés selon les recommandations de l’ANSSI.',
      'Construction du plan de continuité et de reprise informatique.',
      'Réunions de validation et préparation du test de reprise.',
    ],
    resultats: [
      'Rapport et feuille de route de cloisonnement, mis en œuvre jusqu’à finalisation.',
      'PCRA en cours de validation avec l’établissement.',
    ],
  },
  {
    id: 'pra-teste',
    univers: ['resilience'],
    titre: 'Actualisation et test d’un PRA',
    cadre: 'Industriel du bois',
    annee: '2026',
    contexte: 'Une entreprise industrielle dépendante de son ERP, de son réseau et de plusieurs prestataires.',
    problematique: 'Un plan de reprise existant à remettre à jour et à éprouver en conditions réelles.',
    intervention: 'Actualisation du document, préparation du test, analyse des résultats et restitution.',
    demarche: [
      'Reprise du PRA existant et évaluation de la criticité.',
      'Actualisation des scénarios et des procédures.',
      'Organisation d’un test de reprise.',
    ],
    resultats: ['PRA versionné.', 'Rapport de test.', 'Plan d’amélioration présenté au client.'],
  },
  {
    id: 'exercice-crise',
    univers: ['resilience'],
    titre: 'Exercice de crise et réponse à incident',
    cadre: 'Organisation professionnelle réglementée',
    annee: '2026',
    contexte: 'Une organisation qui traite des données sensibles et qui est soumise au RGPD.',
    problematique: 'Structurer la réponse à incident et entraîner l’organisation à gérer une crise.',
    intervention: 'Appui GRC et réponse à incident, préparation et animation de l’exercice.',
    demarche: [
      'Appui à la gestion d’un incident et aux démarches réglementaires associées.',
      'Inventaire des données.',
      'Conception et conduite d’un exercice de crise d’une journée.',
    ],
    resultats: ['Rapport d’exercice.', 'Retour d’expérience animé avec les participants.', 'Plan d’amélioration.'],
  },
  {
    id: 'diagnostic-public',
    univers: ['risques', 'technique'],
    titre: 'Diagnostic de maturité puis cloisonnement',
    cadre: 'Collectivité territoriale',
    annee: '2026',
    contexte: 'Une collectivité souhaitant évaluer sa sécurité et sécuriser l’administration de son système d’information.',
    problematique: 'Obtenir une vision d’ensemble de la maturité et prioriser les actions.',
    intervention: 'Conduite du diagnostic, rédaction, restitution, puis étude du cloisonnement.',
    demarche: [
      'Entretiens et analyse documentaire sur six domaines : gouvernance, risques, conformité, sécurité, continuité, tiers.',
      'Synthèse pour la direction et plan d’action.',
      'Étude des comptes d’administration.',
    ],
    resultats: [
      'Maturité évaluée comme intermédiaire, avec une sécurité opérationnelle plus avancée que la gestion des risques.',
      'Rapport de cloisonnement de l’administration.',
    ],
  },
  {
    id: 'bastion',
    univers: ['technique'],
    titre: 'Bastion et accès privilégiés',
    cadre: 'Projet interne',
    annee: '2025 – 2026',
    contexte: 'Un besoin de sécuriser et de tracer les accès aux ressources sensibles, en environnement Windows et Linux.',
    problematique: 'Choisir une solution et définir un modèle d’accès adapté aux équipes.',
    intervention: 'Cadrage, preuve de concept, tests, comparaison de solutions et contribution au déploiement.',
    demarche: [
      'Définition des besoins et des cas d’usage.',
      'Preuve de concept sur des ressources Windows et Linux.',
      'Droits structurés par groupes et profils, tests de traçabilité.',
      'Présentation des résultats aux équipes.',
    ],
    resultats: ['Démonstration fonctionnelle.', 'Matrice d’accès et feuille de route de déploiement.'],
  },
];
