import type { SNP, GeneticProfile } from '../types';

// Base de dados de SNPs e suas interpretações
export const snpDatabase: Omit<SNP, 'genotype' | 'score'>[] = [
  // FORÇA E POTÊNCIA
  {
    rsid: 'rs1815739',
    gene: 'ACTN3',
    category: 'strength_power',
    interpretation: 'Gene da alfa-actinina-3, presente nas fibras musculares tipo II (rápidas). RR = alta capacidade de força/potência, XX = maior resistência.',
  },
  {
    rsid: 'rs4340',
    gene: 'ACE',
    category: 'strength_power',
    interpretation: 'Enzima conversora de angiotensina. DD = maior capacidade para força/potência, II = maior resistência aeróbia.',
  },
  {
    rsid: 'rs8192678',
    gene: 'PPARGC1A',
    category: 'strength_power',
    interpretation: 'Coativador do receptor gama ativado por proliferador de peroxissoma. GG = melhor biogênese mitocondrial.',
  },
  {
    rsid: 'rs699',
    gene: 'AGT',
    category: 'strength_power',
    interpretation: 'Angiotensinogênio. TT = melhor resposta hipertrófica ao treino de força.',
  },

  // RESISTÊNCIA AERÓBIA
  {
    rsid: 'rs4340',
    gene: 'ACE',
    category: 'endurance',
    interpretation: 'II = melhor eficiência cardíaca e VO₂max, DD = maior força.',
  },
  {
    rsid: 'rs8192678',
    gene: 'PPARGC1A',
    category: 'endurance',
    interpretation: 'Regulador da biogênese mitocondrial. GG = mais mitocôndrias funcionais.',
  },
  {
    rsid: 'rs2010963',
    gene: 'VEGF',
    category: 'endurance',
    interpretation: 'Fator de crescimento endotelial vascular. GG = melhor angiogênese e oxigenação tecidual.',
  },
  {
    rsid: 'rs11549465',
    gene: 'HIF1A',
    category: 'endurance',
    interpretation: 'Fator induzido por hipóxia. CC = melhor adaptação a altitude e baixo oxigênio.',
  },

  // COMPOSIÇÃO CORPORAL
  {
    rsid: 'rs9939609',
    gene: 'FTO',
    category: 'body_composition',
    interpretation: 'Gene associado à massa gorda e obesidade. AA = maior predisposição ao ganho de peso, TT = menor risco.',
  },
  {
    rsid: 'rs17782313',
    gene: 'MC4R',
    category: 'body_composition',
    interpretation: 'Receptor de melanocortina 4. CC = maior saciedade, TT = menor controle de apetite.',
  },
  {
    rsid: 'rs1042714',
    gene: 'ADRB2',
    category: 'body_composition',
    interpretation: 'Receptor beta-2 adrenérgico. GG = melhor lipólise durante exercício.',
  },
  {
    rsid: 'rs4994',
    gene: 'ADRB3',
    category: 'body_composition',
    interpretation: 'Receptor beta-3 adrenérgico. AA = melhor termogênese e gasto energético.',
  },

  // RECUPERAÇÃO MUSCULAR
  {
    rsid: 'rs1800795',
    gene: 'IL6',
    category: 'recovery',
    interpretation: 'Interleucina-6. GG = maior resposta inflamatória, CC = recuperação mais rápida.',
  },
  {
    rsid: 'rs1800629',
    gene: 'TNF-α',
    category: 'recovery',
    interpretation: 'Fator de necrose tumoral alfa. GG = maior inflamação sistêmica.',
  },
  {
    rsid: 'rs1205',
    gene: 'CRP',
    category: 'recovery',
    interpretation: 'Proteína C reativa. TT = maior resposta inflamatória.',
  },
  {
    rsid: 'rs17602729',
    gene: 'AMPD1',
    category: 'recovery',
    interpretation: 'Adenosina monofosfato deaminase. CC = maior fadiga muscular.',
  },

  // PROPENSÃO A LESÕES
  {
    rsid: 'rs1800012',
    gene: 'COL1A1',
    category: 'injury_risk',
    interpretation: 'Colágeno tipo I. TT = maior risco de lesões tendinosas.',
  },
  {
    rsid: 'rs12722',
    gene: 'COL5A1',
    category: 'injury_risk',
    interpretation: 'Colágeno tipo V. CC = maior risco de lesões de ligamentos.',
  },
  {
    rsid: 'rs679620',
    gene: 'MMP3',
    category: 'injury_risk',
    interpretation: 'Metaloproteinase de matriz 3. AA = maior degradação de colágeno.',
  },
  {
    rsid: 'rs143383',
    gene: 'GDF5',
    category: 'injury_risk',
    interpretation: 'Fator de crescimento e diferenciação 5. CC = melhor saúde articular.',
  },
  {
    rsid: 'rs1346268',
    gene: 'TNMD',
    category: 'injury_risk',
    interpretation: 'Tenomodulina. AA = maior risco de tendinopatias.',
  },

  // CAPACIDADE ANTIOXIDANTE
  {
    rsid: 'rs4880',
    gene: 'SOD2',
    category: 'antioxidant',
    interpretation: 'Superóxido dismutase 2. TT = menor capacidade antioxidante.',
  },
  {
    rsid: 'rs1050450',
    gene: 'GPX1',
    category: 'antioxidant',
    interpretation: 'Glutationa peroxidase 1. TT = menor proteção contra estresse oxidativo.',
  },
  {
    rsid: 'rs1001179',
    gene: 'CAT',
    category: 'antioxidant',
    interpretation: 'Catalase. TT = menor capacidade de neutralizar radicais livres.',
  },

  // METABOLISMO ENERGÉTICO
  {
    rsid: 'rs2853826',
    gene: 'CPT1A',
    category: 'metabolism',
    interpretation: 'Carnitina palmitoiltransferase 1A. GG = melhor oxidação de gorduras.',
  },
  {
    rsid: 'rs1801282',
    gene: 'PPARG',
    category: 'metabolism',
    interpretation: 'Receptor gama ativado por proliferador de peroxissoma. CC = melhor sensibilidade à insulina.',
  },
  {
    rsid: 'rs5415',
    gene: 'GLUT4',
    category: 'metabolism',
    interpretation: 'Transportador de glicose 4. AA = melhor captação de glicose muscular.',
  },

  // SONO E CRONOTIPO
  {
    rsid: 'rs934945',
    gene: 'PER2',
    category: 'sleep',
    interpretation: 'Período circadiano 2. GG = tendência matutina, CC = tendência vespertina.',
  },
  {
    rsid: 'rs1801260',
    gene: 'CLOCK',
    category: 'sleep',
    interpretation: 'Relógio circadiano. TT = ciclo sono-vigília mais curto.',
  },
  {
    rsid: 'rs5751876',
    gene: 'ADORA2A',
    category: 'sleep',
    interpretation: 'Receptor de adenosina 2A. TT = maior sensibilidade à cafeína e pior sono.',
  },

  // SENSIBILIDADE A CARGAS
  {
    rsid: 'rs1042713',
    gene: 'ADRB2',
    category: 'training_sensitivity',
    interpretation: 'Receptor beta-2 adrenérgico. AA = melhor resposta a estímulos de alta intensidade.',
  },
  {
    rsid: 'rs1799722',
    gene: 'BDKRB2',
    category: 'training_sensitivity',
    interpretation: 'Receptor de bradicinina B2. CC = melhor vasodilatação durante exercício.',
  },
  {
    rsid: 'rs2070744',
    gene: 'NOS3',
    category: 'training_sensitivity',
    interpretation: 'Óxido nítrico sintase 3. TT = melhor produção de óxido nítrico e fluxo sanguíneo.',
  },
];

// Função para gerar perfil genético mockado
export const generateMockGeneticProfile = (userId: string): GeneticProfile => {
  const genotypes: GenotypeValue[] = ['AA', 'AB', 'BB', 'CC', 'TT', 'GG', 'CT', 'AG', 'II', 'ID', 'DD', 'RR', 'RX', 'XX'];

  const snps: SNP[] = snpDatabase.map((snpBase) => {
    // Selecionar genótipo aleatório apropriado para o gene
    let genotype: GenotypeValue;
    if (snpBase.gene === 'ACTN3') {
      genotype = ['RR', 'RX', 'XX'][Math.floor(Math.random() * 3)] as GenotypeValue;
    } else if (snpBase.gene === 'ACE') {
      genotype = ['II', 'ID', 'DD'][Math.floor(Math.random() * 3)] as GenotypeValue;
    } else {
      genotype = genotypes[Math.floor(Math.random() * genotypes.length)];
    }

    // Calcular score baseado no genótipo (simplificado)
    let score = 50 + Math.random() * 50; // Base score 50-100

    // Ajustar score baseado em genótipos conhecidos
    if (snpBase.gene === 'ACTN3') {
      if (genotype === 'RR') score = 85 + Math.random() * 15;
      else if (genotype === 'XX') score = 30 + Math.random() * 20;
      else score = 60 + Math.random() * 20;
    }

    return {
      ...snpBase,
      genotype,
      score: Math.round(score),
    };
  });

  // Calcular scores gerais por categoria
  const overallScores = {
    strength_power: calculateCategoryScore(snps, 'strength_power'),
    endurance: calculateCategoryScore(snps, 'endurance'),
    body_composition: calculateCategoryScore(snps, 'body_composition'),
    recovery: calculateCategoryScore(snps, 'recovery'),
    injury_risk: calculateCategoryScore(snps, 'injury_risk'),
    antioxidant: calculateCategoryScore(snps, 'antioxidant'),
    metabolism: calculateCategoryScore(snps, 'metabolism'),
    sleep: calculateCategoryScore(snps, 'sleep'),
    training_sensitivity: calculateCategoryScore(snps, 'training_sensitivity'),
  };

  return {
    userId,
    snps,
    uploadDate: new Date().toISOString(),
    fileType: '23andMe',
    processedAt: new Date().toISOString(),
    overallScores,
  };
};

function calculateCategoryScore(snps: SNP[], category: string): number {
  const categorySnps = snps.filter((snp) => snp.category === category);
  const avgScore = categorySnps.reduce((sum, snp) => sum + snp.score, 0) / categorySnps.length;
  return Math.round(avgScore);
}

export const categoryNames = {
  strength_power: 'Força e Potência',
  endurance: 'Resistência Aeróbia',
  body_composition: 'Composição Corporal',
  recovery: 'Recuperação Muscular',
  injury_risk: 'Risco de Lesões',
  antioxidant: 'Capacidade Antioxidante',
  metabolism: 'Metabolismo Energético',
  sleep: 'Sono e Cronotipo',
  training_sensitivity: 'Sensibilidade a Cargas',
};

export const categoryColors = {
  strength_power: '#0066CC',
  endurance: '#00CC66',
  body_composition: '#FF9900',
  recovery: '#9933CC',
  injury_risk: '#CC0000',
  antioxidant: '#00CCCC',
  metabolism: '#CCCC00',
  sleep: '#6666CC',
  training_sensitivity: '#CC6600',
};
