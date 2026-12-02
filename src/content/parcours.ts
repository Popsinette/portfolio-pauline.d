export interface Etape {
  periode: string;
  titre: string;
  lieu: string;
  type: 'formation' | 'experience';
  points: string[];
  majeur?: boolean;
}

export const parcours: Etape[] = [
  {
    periode: "Jusqu'en 2023",
    titre: 'Licence informatique',
    lieu: 'UFR des Sciences, Université de Picardie Jules Verne',
    type: 'formation',
    points: [
      'Architecture des ordinateurs, réseau, algorithmique, bases de données.',
      'Programmation en C, Java, Bash et PHP, modélisation objet.',
      'Projet : développement d’un VPN et fondamentaux de la cryptographie.',
    ],
  },
  {
    periode: '2023',
    titre: 'Stage RSSI',
    lieu: 'Collectivité territoriale',
    type: 'experience',
    points: [
      'Mise en place d’outils de surveillance pour analyser les vulnérabilités.',
      'Durcissement de l’Active Directory.',
      'Mise en œuvre des mesures de sécurité du plan d’action.',
    ],
  },
  {
    periode: '2023 – 2025',
    titre: 'Master 2 Cybersécurité, parcours RSSI',
    lieu: 'ISTIC, Université de Rennes, Cyberschool',
    type: 'formation',
    majeur: true,
    points: [
      'Audit, gestion des risques, sécurité des architectures, du cloud et des bases de données, cryptographie, droit du numérique, tests d’intrusion, gestion de projet.',
      'Projets : intégration d’un SIEM, analyse de risques EBIOS RM et plan de gestion de crise.',
      'Formation suivie en alternance, comme RSSI.',
    ],
  },
  {
    periode: '2023 – 2025',
    titre: 'Alternance RSSI',
    lieu: 'Entreprise de services numériques',
    type: 'experience',
    points: [
      'Audit interne selon le guide d’hygiène de l’ANSSI et plan d’amélioration continue.',
      'PSSI, charte informatique, politiques et procédures, PCA et PRA.',
      'Pilotage d’un projet de gestion de crise sur six services critiques.',
      'Sécurité réseau, scans de vulnérabilités, preuve de concept d’un bastion.',
    ],
  },
  {
    periode: 'Depuis septembre 2025',
    titre: 'Ingénieure cybersécurité',
    lieu: 'Entreprise de services numériques, SSI interne et conseil GRC',
    type: 'experience',
    points: [
      'Sécurité du système d’information interne : gouvernance, accès privilégiés, supervision.',
      'Conception et lancement d’une offre de conseil en gouvernance, risques et conformité.',
      'Plus de vingt missions d’accompagnement auprès d’organisations de secteurs variés.',
    ],
  },
];
