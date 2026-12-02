import gouvernanceImg from '../assets/univers/gouvernance.webp';
import risquesImg from '../assets/univers/risques.webp';
import resilienceImg from '../assets/univers/resilience.webp';
import techniqueImg from '../assets/univers/technique.webp';
import presente from '../assets/poses/presente.webp';
import brasCroises from '../assets/poses/bras-croises.webp';
import tablette from '../assets/poses/tablette.webp';
import ordinateur from '../assets/poses/ordinateur.webp';

export type UniversKey = 'gouvernance' | 'risques' | 'resilience' | 'technique';

export interface Univers {
  key: UniversKey;
  name: string;
  color: string;
  short: string;
  description: string;
  subjects: string[];
  image: string;
  imagePosition: string;
  pose: { src: string; w: number; h: number; alt: string };
  tagline: string;
  tags: string;
}

export const univers: Univers[] = [
  {
    key: 'gouvernance',
    tagline: 'Structurer et décider en confiance.',
    tags: 'PSSI · RGPD',
    name: 'Gouvernance',
    color: 'var(--lavande)',
    short: 'PSSI, NIS2, RGPD',
    description:
      "Poser le cadre : qui décide, quelles règles s'appliquent et comment vérifier qu'elles sont suivies.",
    subjects: [
      'Gouvernance SSI',
      'PSSI',
      'Politique de sécurité',
      'Charte informatique',
      'Conformité',
      'NIS2',
      'RGPD',
      'Sensibilisation',
    ],
    image: gouvernanceImg,
    imagePosition: '70% 30%',
    pose: { src: presente, w: 300, h: 498, alt: 'Pauline présente, la main tendue' },
  },
  {
    key: 'risques',
    tagline: 'Anticiper et maîtriser les risques.',
    tags: 'EBIOS RM',
    name: 'Risques',
    color: 'var(--peche)',
    short: 'EBIOS RM, audits',
    description:
      "Anticiper les scénarios, mesurer les écarts et arbitrer ce qui doit être traité en premier.",
    subjects: [
      'Analyse de risques',
      'EBIOS Risk Manager',
      'Cartographie des risques',
      'Audits',
      'Diagnostics',
      'Plans de traitement',
    ],
    image: risquesImg,
    imagePosition: 'right center',
    pose: { src: brasCroises, w: 156, h: 486, alt: 'Pauline, bras croisés, réfléchit' },
  },
  {
    key: 'resilience',
    tagline: 'Se préparer et rebondir.',
    tags: 'PCA · PRA',
    name: 'Résilience',
    color: 'var(--bleugris)',
    short: 'PCA, PRA, crise',
    description:
      "Préparer l'organisation à fonctionner en mode dégradé, à gérer une crise puis à reprendre son activité.",
    subjects: ['PCA', 'PRA', "Continuité d'activité", 'Gestion de crise', 'Réponse à incident'],
    image: resilienceImg,
    imagePosition: 'right center',
    pose: { src: tablette, w: 236, h: 496, alt: 'Pauline tient une tablette et présente' },
  },
  {
    key: 'technique',
    tagline: 'Sécuriser et innover.',
    tags: 'Supervision · AD',
    name: 'Technique',
    color: 'var(--sauge)',
    short: 'Active Directory, bastion',
    description:
      'Appliquer les mesures au plus près des systèmes : annuaire, accès privilégiés, réseau et supervision.',
    subjects: [
      'Active Directory',
      'Bastion',
      'Sécurité des infrastructures',
      'Réseau',
      'Supervision',
      'Sécurisation des environnements',
    ],
    image: techniqueImg,
    imagePosition: 'right center',
    pose: { src: ordinateur, w: 215, h: 488, alt: 'Pauline travaille sur un ordinateur portable' },
  },
];
