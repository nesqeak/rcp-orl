import { LocalisationENT } from '../types';

/**
 * Classifications TNM et regroupements en stades des cancers ORL (carcinomes), UICC 9e édition (2025), d'après
 * Mondal J et al., « Decoding the UICC 9th Edition TNM Staging in Head and Neck Cancer: Key Updates for Clinical
 * Practice », Asian Pac J Cancer Biol 2026;11(1):251-257 (doi:10.31557/APJCB.2026.11.1.251).
 * Modifications majeures : nasopharynx, oropharynx HPV+, glandes salivaires ; mineures : cavité buccale, larynx
 * sous-glottique. Oropharynx HPV−, hypopharynx, cavité nasale et sinus : inchangés par rapport à la 8e édition.
 */

export interface TnmRow {
  /** Ligne de sous-titre (ex. sous-localisation du larynx) : pas de code. */
  section?: string;
  code?: string;
  definition?: string;
}

export interface StageRow {
  stage: string;
  /** Combinaisons [T, N, M] donnant ce stade. */
  combos: [string, string, string][];
}

export interface TnmClassification {
  edition: string;
  title: string;
  T: TnmRow[];
  N: TnmRow[];
  M: TnmRow[];
  stages: StageRow[];
  notes: string[];
}

export interface TnmQuery {
  localisation: LocalisationENT;
  /** Classification pathologique (pTNM) après chirurgie, clinique (cTNM) sinon. */
  pathologic: boolean;
  /** Oropharynx uniquement : tumeur p16+ (HPV). */
  p16Positif: boolean;
}

const UICC9 = 'UICC 9e édition';

const TX: TnmRow = { code: 'TX', definition: 'Tumeur primitive non évaluable' };
const TIS: TnmRow = { code: 'Tis', definition: 'Carcinome in situ' };
const NX: TnmRow = { code: 'NX', definition: 'Ganglions régionaux non évaluables' };
const N0: TnmRow = { code: 'N0', definition: 'Pas de métastase ganglionnaire régionale' };
const M_STANDARD: TnmRow[] = [
  { code: 'M0', definition: 'Pas de métastase à distance' },
  { code: 'M1', definition: 'Métastase(s) à distance' },
];

// ---------------------------------------------------------------------------
// N : carcinomes hors nasopharynx et hors oropharynx p16+
// ---------------------------------------------------------------------------

const N_CLINIQUE: TnmRow[] = [
  NX,
  N0,
  { code: 'N1', definition: 'Un seul ganglion homolatéral ≤ 3 cm, sans extension extraganglionnaire (ENE−)' },
  { code: 'N2a', definition: 'Un seul ganglion homolatéral > 3 cm et ≤ 6 cm, ENE−' },
  { code: 'N2b', definition: 'Plusieurs ganglions homolatéraux ≤ 6 cm, ENE−' },
  { code: 'N2c', definition: 'Ganglions bilatéraux ou controlatéraux ≤ 6 cm, ENE−' },
  { code: 'N3a', definition: 'Ganglion > 6 cm, ENE−' },
  { code: 'N3b', definition: 'Ganglion(s) avec extension extraganglionnaire cliniquement manifeste (ENEc+)' },
];

const N_PATHOLOGIQUE: TnmRow[] = [
  NX,
  N0,
  { code: 'N1', definition: 'Un seul ganglion homolatéral ≤ 3 cm, ENE−' },
  {
    code: 'N2a',
    definition: 'Un seul ganglion homolatéral ≤ 3 cm ENE+, ou un seul ganglion homolatéral > 3 cm et ≤ 6 cm ENE−',
  },
  { code: 'N2b', definition: 'Plusieurs ganglions homolatéraux ≤ 6 cm, ENE−' },
  { code: 'N2c', definition: 'Ganglions bilatéraux ou controlatéraux ≤ 6 cm, ENE−' },
  { code: 'N3a', definition: 'Ganglion > 6 cm, ENE−' },
  {
    code: 'N3b',
    definition:
      'Un seul ganglion homolatéral > 3 cm ENE+, ou plusieurs ganglions homolatéraux, controlatéraux ou bilatéraux dont au moins un ENE+, ou un seul ganglion controlatéral de toute taille ENE+',
  },
];

const STADES_STANDARD: StageRow[] = [
  { stage: '0', combos: [['Tis', 'N0', 'M0']] },
  { stage: 'I', combos: [['T1', 'N0', 'M0']] },
  { stage: 'II', combos: [['T2', 'N0', 'M0']] },
  {
    stage: 'III',
    combos: [
      ['T3', 'N0', 'M0'],
      ['T1, T2, T3', 'N1', 'M0'],
    ],
  },
  {
    stage: 'IVA',
    combos: [
      ['T4a', 'N0, N1', 'M0'],
      ['T1, T2, T3, T4a', 'N2', 'M0'],
    ],
  },
  {
    stage: 'IVB',
    combos: [
      ['Tout T', 'N3', 'M0'],
      ['T4b', 'Tout N', 'M0'],
    ],
  },
  { stage: 'IVC', combos: [['Tout T', 'Tout N', 'M1']] },
];

const NOTE_ENE =
  'ENE : extension extraganglionnaire. Les ganglions médians sont considérés comme homolatéraux. N3b clinique : ENE cliniquement manifeste (envahissement cutané, des tissus mous avec fixité, ou des nerfs).';

// ---------------------------------------------------------------------------
// T par localisation
// ---------------------------------------------------------------------------

const T4B_TETE_COU =
  'Maladie locale très avancée : envahissement de l’espace prévertébral, engainement de l’artère carotide, ou envahissement des structures médiastinales';

const T_CAVITE_BUCCALE: TnmRow[] = [
  TX,
  TIS,
  { code: 'T1', definition: 'Tumeur ≤ 2 cm, profondeur d’invasion (DOI) ≤ 5 mm' },
  { code: 'T2', definition: 'Tumeur ≤ 2 cm et DOI > 5 mm, ou tumeur > 2 cm et ≤ 4 cm et DOI ≤ 10 mm' },
  { code: 'T3', definition: 'Tumeur > 2 cm et ≤ 4 cm et DOI > 10 mm, ou tumeur > 4 cm et DOI ≤ 10 mm' },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : tumeur > 4 cm et DOI > 10 mm, ou envahissement des structures adjacentes (corticale de la mandibule ou du maxillaire, sinus maxillaire, peau du visage). Lèvre : envahissement de la corticale osseuse, du nerf alvéolaire inférieur, du plancher buccal ou de la peau du visage (menton ou nez)',
  },
  {
    code: 'T4b',
    definition:
      'Maladie locale très avancée : envahissement de l’espace masticateur, des apophyses ptérygoïdes ou de la base du crâne, et/ou engainement de l’artère carotide interne',
  },
];

const T_OROPHARYNX_P16_NEG: TnmRow[] = [
  TX,
  TIS,
  { code: 'T1', definition: 'Tumeur ≤ 2 cm' },
  { code: 'T2', definition: 'Tumeur > 2 cm et ≤ 4 cm' },
  { code: 'T3', definition: 'Tumeur > 4 cm, ou extension à la face linguale de l’épiglotte' },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : envahissement du larynx, des muscles extrinsèques de la langue, du muscle ptérygoïdien médial, du palais dur ou de la mandibule',
  },
  {
    code: 'T4b',
    definition:
      'Maladie locale très avancée : envahissement du muscle ptérygoïdien latéral, des apophyses ptérygoïdes, de la paroi latérale du nasopharynx ou de la base du crâne, ou engainement de l’artère carotide',
  },
];

const T_HYPOPHARYNX: TnmRow[] = [
  TX,
  TIS,
  { code: 'T1', definition: 'Tumeur limitée à une sous-localisation de l’hypopharynx et/ou ≤ 2 cm' },
  {
    code: 'T2',
    definition:
      'Tumeur envahissant plus d’une sous-localisation de l’hypopharynx ou une localisation adjacente, ou > 2 cm et ≤ 4 cm, sans fixation de l’hémilarynx',
  },
  { code: 'T3', definition: 'Tumeur > 4 cm, ou fixation de l’hémilarynx, ou extension à la muqueuse œsophagienne' },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : envahissement des cartilages thyroïde ou cricoïde, de l’os hyoïde, de la glande thyroïde, de la musculeuse œsophagienne ou des tissus mous du compartiment central (muscles sous-hyoïdiens, graisse sous-cutanée)',
  },
  {
    code: 'T4b',
    definition:
      'Maladie locale très avancée : envahissement du fascia prévertébral, engainement de l’artère carotide, ou envahissement des structures médiastinales',
  },
];

const T4A_LARYNX =
  'Maladie locale modérément avancée : envahissement de la corticale externe du cartilage thyroïde et/ou des tissus au-delà du larynx (trachée, tissus mous du cou dont muscles extrinsèques profonds de la langue, muscles sous-hyoïdiens, thyroïde, œsophage)';

const T_LARYNX: TnmRow[] = [
  TX,
  TIS,
  { section: 'Étage sus-glottique' },
  { code: 'T1', definition: 'Tumeur limitée à une sous-localisation de l’étage sus-glottique, mobilité cordale normale' },
  {
    code: 'T2',
    definition:
      'Tumeur envahissant la muqueuse de plus d’une sous-localisation adjacente de l’étage sus-glottique ou de la glotte, ou d’une région extérieure (base de langue, vallécule, paroi médiale du sinus piriforme), sans fixation du larynx',
  },
  {
    code: 'T3',
    definition:
      'Tumeur limitée au larynx avec fixation cordale et/ou envahissement de la région rétrocricoïdienne, de l’espace pré-épiglottique, de l’espace paraglottique et/ou de la corticale interne du cartilage thyroïde',
  },
  { code: 'T4a', definition: T4A_LARYNX },
  { code: 'T4b', definition: T4B_TETE_COU },
  { section: 'Étage glottique' },
  {
    code: 'T1',
    definition:
      'Tumeur limitée à la (aux) corde(s) vocale(s), pouvant envahir la commissure antérieure ou postérieure, mobilité normale. T1a : une corde vocale ; T1b : les deux cordes vocales',
  },
  { code: 'T2', definition: 'Extension à l’étage sus-glottique et/ou sous-glottique, et/ou diminution de la mobilité cordale' },
  {
    code: 'T3',
    definition:
      'Tumeur limitée au larynx avec fixation cordale et/ou envahissement de l’espace paraglottique et/ou de la corticale interne du cartilage thyroïde',
  },
  { code: 'T4a', definition: T4A_LARYNX },
  { code: 'T4b', definition: T4B_TETE_COU },
  { section: 'Étage sous-glottique' },
  { code: 'T1', definition: 'Tumeur limitée à l’étage sous-glottique' },
  { code: 'T2', definition: 'Extension à la (aux) corde(s) vocale(s), mobilité normale ou diminuée' },
  { code: 'T3', definition: 'Tumeur limitée au larynx avec fixation cordale' },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : envahissement du cartilage cricoïde ou thyroïde et/ou des tissus au-delà du larynx (trachée, tissus mous du cou dont muscles extrinsèques profonds de la langue, muscles sous-hyoïdiens, thyroïde, œsophage)',
  },
  { code: 'T4b', definition: T4B_TETE_COU },
];

const T4B_SINUS =
  'Maladie locale très avancée : envahissement de l’apex orbitaire, de la dure-mère, du cerveau, de la fosse cérébrale moyenne, des nerfs crâniens autres que V2, du nasopharynx ou du clivus';

const T_SINUS_MAXILLAIRE: TnmRow[] = [
  TX,
  TIS,
  { code: 'T1', definition: 'Tumeur limitée à la muqueuse du sinus maxillaire, sans érosion ni destruction osseuse' },
  {
    code: 'T2',
    definition:
      'Érosion ou destruction osseuse, dont extension au palais dur et/ou au méat moyen, sauf extension à la paroi postérieure du sinus maxillaire et aux apophyses ptérygoïdes',
  },
  {
    code: 'T3',
    definition:
      'Envahissement de l’un des éléments suivants : paroi osseuse postérieure du sinus maxillaire, tissus sous-cutanés, plancher ou paroi médiale de l’orbite, fosse ptérygoïdienne, sinus ethmoïdaux',
  },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : envahissement du contenu orbitaire antérieur, de la peau de la joue, des apophyses ptérygoïdes, de la fosse infratemporale, de la lame criblée, des sinus sphénoïdal ou frontal',
  },
  { code: 'T4b', definition: T4B_SINUS },
];

const T_FOSSES_NASALES_ETHMOIDE: TnmRow[] = [
  TX,
  TIS,
  { code: 'T1', definition: 'Tumeur limitée à une seule sous-localisation, avec ou sans envahissement osseux' },
  {
    code: 'T2',
    definition:
      'Tumeur envahissant deux sous-localisations d’une même région, ou s’étendant à une région adjacente du complexe naso-ethmoïdal, avec ou sans envahissement osseux',
  },
  {
    code: 'T3',
    definition: 'Envahissement de la paroi médiale ou du plancher de l’orbite, du sinus maxillaire, du palais ou de la lame criblée',
  },
  {
    code: 'T4a',
    definition:
      'Maladie locale modérément avancée : envahissement du contenu orbitaire antérieur, de la peau du nez ou de la joue, extension minime à la fosse cérébrale antérieure, aux apophyses ptérygoïdes, aux sinus sphénoïdal ou frontal',
  },
  { code: 'T4b', definition: T4B_SINUS },
];

const T_GLANDE_SALIVAIRE: TnmRow[] = [
  TX,
  { code: 'T0', definition: 'Pas de tumeur primitive décelable' },
  TIS,
  { code: 'T1', definition: 'Tumeur ≤ 2 cm, sans extension extraparenchymateuse' },
  { code: 'T2', definition: 'Tumeur > 2 cm et ≤ 4 cm, sans extension extraparenchymateuse' },
  {
    code: 'T3',
    definition:
      'Tumeur > 4 cm, ou extension extraparenchymateuse macroscopique ou extension muqueuse / aux tissus mous d’un site adjacent, sans atteinte structurelle',
  },
  {
    code: 'T4a',
    definition:
      'Envahissement des structures immédiatement adjacentes : peau, os, cartilage, parenchyme d’un organe plein, œsophage, trachée et/ou nerf nommé',
  },
  {
    code: 'T4b',
    definition:
      'Envahissement au-delà des structures adjacentes : engainement de l’artère carotide, base du crâne (hors nasopharynx), rachis, extension intracrânienne, apex orbitaire, espace prévertébral, structures médiastinales, espace masticateur…',
  },
];

// ---------------------------------------------------------------------------
// Classifications complètes
// ---------------------------------------------------------------------------

const standard = (title: string, T: TnmRow[], pathologic: boolean, extraNotes: string[] = []): TnmClassification => ({
  edition: UICC9,
  title,
  T,
  N: pathologic ? N_PATHOLOGIQUE : N_CLINIQUE,
  M: M_STANDARD,
  stages: STADES_STANDARD,
  notes: [...extraNotes, NOTE_ENE],
});

function nasopharynx(): TnmClassification {
  return {
    edition: UICC9,
    title: 'Nasopharynx',
    T: [
      TX,
      { code: 'T0', definition: 'Pas de tumeur primitive identifiée, avec atteinte ganglionnaire cervicale EBV positive' },
      TIS,
      {
        code: 'T1',
        definition:
          'Tumeur limitée au nasopharynx, ou extension à l’oropharynx et/ou à la cavité nasale sans atteinte de l’espace parapharyngé',
      },
      {
        code: 'T2',
        definition:
          'Extension à l’espace parapharyngé, ou envahissement des muscles ptérygoïdien médial, ptérygoïdien latéral et/ou prévertébraux',
      },
      {
        code: 'T3',
        definition:
          'Envahissement des structures osseuses de la base du crâne, des vertèbres cervicales, des structures ptérygoïdiennes et/ou des sinus de la face',
      },
      {
        code: 'T4',
        definition:
          'Tumeur avec l’un des éléments suivants : extension intracrânienne, atteinte clinique et/ou radiologique certaine des nerfs crâniens, atteinte de l’hypopharynx, envahissement de l’orbite, atteinte de la glande parotide, infiltration au-delà de la face antérolatérale du muscle ptérygoïdien latéral',
      },
    ],
    N: [
      NX,
      N0,
      {
        code: 'N1',
        definition:
          'Atteinte ganglionnaire cervicale unilatérale et/ou rétropharyngée uni- ou bilatérale, ≤ 6 cm, au-dessus du bord inférieur du cartilage cricoïde, sans ENE radiologique avancée',
      },
      {
        code: 'N2',
        definition:
          'Atteinte ganglionnaire cervicale bilatérale ≤ 6 cm, au-dessus du bord inférieur du cartilage cricoïde, sans ENE radiologique avancée',
      },
      {
        code: 'N3',
        definition:
          'Ganglion(s) > 6 cm, et/ou extension sous le bord inférieur du cartilage cricoïde, et/ou ENE radiologique avancée (envahissement de la peau, des muscles, des glandes salivaires et/ou du paquet vasculo-nerveux)',
      },
    ],
    M: [
      { code: 'M0', definition: 'Pas de métastase à distance' },
      { code: 'M1a', definition: '≤ 3 lésions métastatiques, dans un ou plusieurs organes' },
      { code: 'M1b', definition: '> 3 lésions métastatiques' },
    ],
    stages: [
      { stage: '0', combos: [['Tis', 'N0', 'M0']] },
      { stage: 'IA', combos: [['T1, T2', 'N0', 'M0']] },
      { stage: 'IB', combos: [['T0, T1, T2', 'N1', 'M0']] },
      {
        stage: 'II',
        combos: [
          ['T0, T1, T2', 'N2', 'M0'],
          ['T3', 'N0, N1, N2', 'M0'],
        ],
      },
      {
        stage: 'III',
        combos: [
          ['T4', 'Tout N', 'M0'],
          ['Tout T', 'N3', 'M0'],
        ],
      },
      { stage: 'IVA', combos: [['Tout T', 'Tout N', 'M1a']] },
      { stage: 'IVB', combos: [['Tout T', 'Tout N', 'M1b']] },
    ],
    notes: [
      'S’applique à tous les carcinomes du nasopharynx. Les critères pathologiques (pTNM) sont les mêmes que les critères cliniques.',
      'ENE radiologique avancée : extension extraganglionnaire envahissant la peau, les muscles, les glandes salivaires et/ou le paquet vasculo-nerveux ; elle classe N3.',
      'Les M1 sont désormais tous en stade IV : IVA (M1a, ≤ 3 lésions) et IVB (M1b, > 3 lésions).',
    ],
  };
}

function oropharynxP16Positif(pathologic: boolean): TnmClassification {
  return {
    edition: UICC9,
    title: 'Oropharynx HPV positif (p16+)',
    T: [
      { code: 'T0', definition: 'Pas de tumeur primitive décelable, mais métastase ganglionnaire cervicale p16 positive (HPV)' },
      { code: 'T1', definition: 'Tumeur ≤ 2 cm' },
      { code: 'T2', definition: 'Tumeur > 2 cm et ≤ 4 cm' },
      { code: 'T3', definition: 'Tumeur > 4 cm, ou extension à la face linguale de l’épiglotte' },
      {
        code: 'T4',
        definition:
          'Envahissement de l’un des éléments suivants : larynx, muscles profonds / extrinsèques de la langue (génioglosse, hyoglosse, palatoglosse, styloglosse), muscle ptérygoïdien médial ou latéral, palais dur, mandibule, apophyses ptérygoïdes, nasopharynx, base du crâne, ou engainement de l’artère carotide',
      },
    ],
    N: pathologic
      ? [
          NX,
          N0,
          { code: 'N1', definition: '1 à 4 ganglions envahis sans ENE pathologique certaine' },
          { code: 'N1a', definition: '1 ganglion envahi sans ENE pathologique certaine' },
          { code: 'N1b', definition: '2 à 4 ganglions envahis sans ENE pathologique certaine' },
          {
            code: 'N2',
            definition: '1 à 4 ganglions envahis avec ENE pathologique certaine, ou plus de 4 ganglions envahis sans ENE pathologique certaine',
          },
          { code: 'N3', definition: 'Plus de 4 ganglions envahis avec ENE pathologique certaine' },
        ]
      : [
          NX,
          N0,
          {
            code: 'N1',
            definition: 'Ganglion(s) homolatéral(aux), tous ≤ 6 cm, sans ENE certaine à l’imagerie et/ou cliniquement',
          },
          {
            code: 'N2',
            definition:
              'Ganglion(s) homolatéral(aux), tous ≤ 6 cm, avec ENE certaine à l’imagerie et/ou cliniquement ; ou ganglions controlatéraux ou bilatéraux, tous ≤ 6 cm, sans ENE certaine',
          },
          {
            code: 'N3',
            definition: 'Ganglion(s) > 6 cm, ou ganglions controlatéraux ou bilatéraux avec ENE certaine à l’imagerie et/ou cliniquement',
          },
        ],
    M: M_STANDARD,
    stages: [
      { stage: 'I', combos: [['T0, T1, T2', 'N0, N1', 'M0']] },
      {
        stage: 'II',
        combos: [
          ['T0, T1, T2', 'N2', 'M0'],
          ['T3', 'N0, N1, N2', 'M0'],
        ],
      },
      {
        stage: 'III',
        combos: [
          ['Tout T', 'N3', 'M0'],
          ['T4', 'Tout N', 'M0'],
        ],
      },
      { stage: 'IV', combos: [['Tout T', 'Tout N', 'M1']] },
    ],
    notes: [
      'Tumeurs p16 positives (HPV). Pas de catégorie Tis.',
      pathologic
        ? 'ENE pathologique : la tumeur, présente dans un ganglion, franchit toute l’épaisseur de sa capsule vers le tissu conjonctif adjacent. Un dépôt tumoral dans les tissus mous, là où un ganglion est attendu, compte comme au moins un ganglion avec ENE.'
        : 'ENE clinique : envahissement de la peau, ou des tissus mous avec fixation profonde aux muscles ou structures adjacentes, ou signes cliniques d’atteinte nerveuse. L’ENE certaine à l’imagerie devient la méthode de référence.',
      'Le regroupement en stades est celui de la source (un seul tableau, appliqué au cTNM et au pTNM).',
    ],
  };
}

export function getTnmClassification({ localisation, pathologic, p16Positif }: TnmQuery): TnmClassification {
  switch (localisation) {
    case 'Nasopharynx':
      return nasopharynx();
    case 'Oropharynx':
      return p16Positif
        ? oropharynxP16Positif(pathologic)
        : standard('Oropharynx HPV négatif (p16−)', T_OROPHARYNX_P16_NEG, pathologic);
    case 'Cavité buccale':
      return standard('Cavité buccale et lèvre', T_CAVITE_BUCCALE, pathologic, [
        'DOI : profondeur d’invasion (et non épaisseur tumorale). Une érosion superficielle de l’os ou d’une alvéole dentaire par une tumeur gingivale ne suffit pas à classer T4.',
        'Depuis la 9e édition, l’envahissement superficiel de la peau adjacente (vermillon sec ou bord du vermillon) ne suffit pas à classer T4a.',
      ]);
    case 'Hypopharynx':
      return standard('Hypopharynx', T_HYPOPHARYNX, pathologic);
    case 'Larynx':
      return standard('Larynx', T_LARYNX, pathologic);
    case 'Sinus de la face (hors ethmoïde)':
      return standard('Sinus maxillaire', T_SINUS_MAXILLAIRE, pathologic);
    case 'Sinus ethmoïde':
      return standard('Sinus ethmoïde (cavité nasale et ethmoïde)', T_FOSSES_NASALES_ETHMOIDE, pathologic);
    case 'Fosses nasales':
      return standard('Fosses nasales (cavité nasale et ethmoïde)', T_FOSSES_NASALES_ETHMOIDE, pathologic);
    case 'Glande salivaire':
      return {
        edition: UICC9,
        title: 'Glandes salivaires',
        T: T_GLANDE_SALIVAIRE,
        N: pathologic
          ? [
              NX,
              N0,
              { code: 'N1', definition: '1 à 3 ganglions envahis sans ENE pathologique certaine' },
              { code: 'N2', definition: 'Plus de 3 ganglions envahis, ou tout ganglion avec ENE pathologique certaine' },
            ]
          : [
              NX,
              N0,
              { code: 'N1', definition: '1 à 3 ganglions homolatéraux sans ENE certaine à l’imagerie ou cliniquement' },
              {
                code: 'N2',
                definition: 'Plus de 3 ganglions, ou tout ganglion avec ENE certaine à l’imagerie et/ou cliniquement',
              },
            ],
        M: M_STANDARD,
        stages: [
          { stage: '0', combos: [['Tis', 'N0', 'M0']] },
          { stage: 'I', combos: [['T1', 'N0', 'M0']] },
          { stage: 'II', combos: [['T2', 'N0', 'M0']] },
          {
            stage: 'IIIA',
            combos: [
              ['T3, T4', 'N0', 'M0'],
              ['T1, T2', 'N1', 'M0'],
            ],
          },
          {
            stage: 'IIIB',
            combos: [
              ['T1, T2', 'N2', 'M0'],
              ['T3, T4', 'N1, N2', 'M0'],
            ],
          },
          { stage: 'IV', combos: [['Tout T', 'Tout N', 'M1']] },
        ],
        notes: [
          'S’applique aux carcinomes des glandes salivaires principales et des glandes salivaires accessoires des voies aérodigestives supérieures.',
          'Os : la destruction des os intrinsèques d’un sinus n’est pas un envahissement osseux pour les tumeurs de la base du crâne ; l’érosion de la corticale non plus ; une tumeur salivaire accessoire née dans l’os n’est pas considérée comme un envahissement osseux.',
          'ENE à l’imagerie : signes radiologiques certains de franchissement de la capsule ganglionnaire vers la graisse périganglionnaire ou les tissus adjacents (peau, muscle, paquet vasculo-nerveux), ou masse ganglionnaire coalescente.',
        ],
      };
  }
}
