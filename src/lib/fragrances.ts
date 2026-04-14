export interface Note {
  category: 'top' | 'heart' | 'base';
  name: string;
}

export interface Fragrance {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  year: string;
  notes: Note[];
  concentration: string;
  volume: string;
}

export const fragrances: Fragrance[] = [
  {
    id: 'vesper',
    number: 'I',
    name: 'VESPER',
    subtitle: 'le crépuscule',
    description:
      'The hour when daylight surrenders. A warm collapse of resin and skin, caught between the last breath of sun and the first whisper of night.',
    year: '2019',
    notes: [
      { category: 'top', name: 'Bergamot' },
      { category: 'top', name: 'Pink Pepper' },
      { category: 'heart', name: 'Iris' },
      { category: 'heart', name: 'Violet' },
      { category: 'base', name: 'Sandalwood' },
      { category: 'base', name: 'Amber' },
    ],
    concentration: 'Extrait',
    volume: '50ml',
  },
  {
    id: 'encre',
    number: 'II',
    name: 'ENCRE',
    subtitle: "l'écriture noire",
    description:
      'Ink before it dries. The sharp clarity of a first line drawn in solitude — deliberate, permanent, unapologetic.',
    year: '2020',
    notes: [
      { category: 'top', name: 'Black Pepper' },
      { category: 'top', name: 'Cardamom' },
      { category: 'heart', name: 'Violet Leaf' },
      { category: 'heart', name: 'Orris' },
      { category: 'base', name: 'Vetiver' },
      { category: 'base', name: 'Dark Musk' },
    ],
    concentration: 'Extrait',
    volume: '50ml',
  },
  {
    id: 'cendre',
    number: 'III',
    name: 'CENDRE',
    subtitle: 'la mémoire du feu',
    description:
      'What remains when the flame is gone. Smoke-stained wood, temple stone, and the quiet gravity of things that have burned.',
    year: '2021',
    notes: [
      { category: 'top', name: 'Frankincense' },
      { category: 'top', name: 'Saffron' },
      { category: 'heart', name: 'Cedar' },
      { category: 'heart', name: 'Tobacco' },
      { category: 'base', name: 'Oud' },
      { category: 'base', name: 'Benzoin' },
    ],
    concentration: 'Extrait',
    volume: '50ml',
  },
  {
    id: 'brume',
    number: 'IV',
    name: 'BRUME',
    subtitle: 'le voile blanc',
    description:
      'Morning fog over still water. Softness without weakness — a quiet presence that lingers at the edge of perception.',
    year: '2023',
    notes: [
      { category: 'top', name: 'Lavender' },
      { category: 'top', name: 'Bergamot' },
      { category: 'heart', name: 'Peony' },
      { category: 'heart', name: 'White Tea' },
      { category: 'base', name: 'Cashmere Wood' },
      { category: 'base', name: 'Ambrette' },
    ],
    concentration: 'Eau de Parfum',
    volume: '75ml',
  },
  {
    id: 'terre',
    number: 'V',
    name: 'TERRE',
    subtitle: 'le sol vivant',
    description:
      'Wet earth after the first rain. Root, moss, and the ancient patience of things that grow in silence.',
    year: '2024',
    notes: [
      { category: 'top', name: 'Fig Leaf' },
      { category: 'top', name: 'Galbanum' },
      { category: 'heart', name: 'Patchouli' },
      { category: 'heart', name: 'Geranium' },
      { category: 'base', name: 'Oak Moss' },
      { category: 'base', name: 'Vetiver' },
    ],
    concentration: 'Eau de Parfum',
    volume: '75ml',
  },
];
