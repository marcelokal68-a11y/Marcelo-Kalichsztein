export const comorbiditiesDatabase = [
  'Diabetes tipo 1',
  'Diabetes tipo 2',
  'Hipertensão arterial',
  'Asma',
  'Hipotireoidismo',
  'Hipertireoidismo',
  'Dislipidemia',
  'Doença coronariana',
  'Artrite',
  'Artrose',
  'Apneia do sono',
  'Ansiedade',
  'Depressão',
  'Síndrome metabólica',
  'Obesidade',
  'Osteoporose',
  'Fibromialgia',
  'Doença de Crohn',
  'Colite ulcerativa',
  'Lúpus',
  'Artrite reumatoide',
  'Psoríase',
  'DPOC',
  'Rinite alérgica',
];

export const medicationsDatabase = [
  // Anti-hipertensivos
  { commercial: 'Losartana', active: 'Losartana potássica', category: 'Anti-hipertensivo', interactions: ['Pode causar hipotensão durante exercício intenso'] },
  { commercial: 'Enalapril', active: 'Enalapril', category: 'Anti-hipertensivo', interactions: ['Ajustar zonas de FC devido ao efeito hipotensor'] },
  { commercial: 'Hidroclorotiazida', active: 'Hidroclorotiazida', category: 'Diurético', interactions: ['Aumentar hidratação antes e durante exercício'] },
  { commercial: 'Anlodipino', active: 'Anlodipino besilato', category: 'Anti-hipertensivo', interactions: ['Pode causar edema; monitorar durante treinos'] },
  { commercial: 'Atenolol', active: 'Atenolol', category: 'Beta-bloqueador', interactions: ['Reduz FC máxima; recalcular zonas de treino'] },
  { commercial: 'Propranolol', active: 'Propranolol', category: 'Beta-bloqueador', interactions: ['Diminui performance aeróbia; ajustar intensidade'] },

  // Antidiabéticos
  { commercial: 'Metformina', active: 'Cloridrato de metformina', category: 'Antidiabético', interactions: ['Risco de hipoglicemia em jejum; treinar alimentado'] },
  { commercial: 'Insulina NPH', active: 'Insulina humana', category: 'Insulina', interactions: ['Monitorar glicemia antes/durante/após exercício'] },
  { commercial: 'Insulina Regular', active: 'Insulina humana', category: 'Insulina', interactions: ['Ajustar dose em dias de treino intenso'] },
  { commercial: 'Glibenclamida', active: 'Glibenclamida', category: 'Antidiabético', interactions: ['Risco aumentado de hipoglicemia durante exercício'] },

  // Estatinas
  { commercial: 'Sinvastatina', active: 'Sinvastatina', category: 'Estatina', interactions: ['Monitorar dores musculares; risco de rabdomiólise'] },
  { commercial: 'Atorvastatina', active: 'Atorvastatina cálcica', category: 'Estatina', interactions: ['Pode causar mialgia; reduzir intensidade se necessário'] },
  { commercial: 'Rosuvastatina', active: 'Rosuvastatina', category: 'Estatina', interactions: ['Avaliar CK periodicamente'] },

  // Hormônios tireoidianos
  { commercial: 'Puran T4', active: 'Levotiroxina sódica', category: 'Hormônio tireoidiano', interactions: ['Tomar em jejum; esperar 30min para treinar'] },
  { commercial: 'Euthyrox', active: 'Levotiroxina sódica', category: 'Hormônio tireoidiano', interactions: ['Pode aumentar FC basal; ajustar zonas'] },

  // Broncodilatadores
  { commercial: 'Aerolin', active: 'Salbutamol', category: 'Broncodilatador', interactions: ['Usar antes de treino se necessário'] },
  { commercial: 'Alenia', active: 'Formoterol + Budesonida', category: 'Broncodilatador', interactions: ['Permitido para asma induzida por exercício'] },
  { commercial: 'Symbicort', active: 'Formoterol + Budesonida', category: 'Broncodilatador', interactions: ['Uso contínuo; não suspender nos dias de treino'] },

  // Antidepressivos/Ansiolíticos
  { commercial: 'Fluoxetina', active: 'Cloridrato de fluoxetina', category: 'Antidepressivo', interactions: ['Pode afetar sono; preferir tomar pela manhã'] },
  { commercial: 'Sertralina', active: 'Cloridrato de sertralina', category: 'Antidepressivo', interactions: ['Pode causar fadiga inicial; ajustar horário'] },
  { commercial: 'Escitalopram', active: 'Oxalato de escitalopram', category: 'Antidepressivo', interactions: ['Monitorar motivação para treino'] },
  { commercial: 'Alprazolam', active: 'Alprazolam', category: 'Ansiolítico', interactions: ['Pode causar sonolência; evitar antes de treino'] },
  { commercial: 'Clonazepam', active: 'Clonazepam', category: 'Ansiolítico', interactions: ['Usar apenas à noite; afeta coordenação'] },

  // Anti-inflamatórios
  { commercial: 'Ibuprofeno', active: 'Ibuprofeno', category: 'AINE', interactions: ['Evitar uso crônico; prejudica adaptação muscular'] },
  { commercial: 'Nimesulida', active: 'Nimesulida', category: 'AINE', interactions: ['Uso pontual apenas; não usar preventivamente'] },
  { commercial: 'Diclofenaco', active: 'Diclofenaco sódico', category: 'AINE', interactions: ['Risco cardiovascular com uso prolongado'] },

  // Suplementos comuns
  { commercial: 'Vitamina D', active: 'Colecalciferol', category: 'Suplemento', interactions: [] },
  { commercial: 'Ômega 3', active: 'EPA + DHA', category: 'Suplemento', interactions: [] },
  { commercial: 'Magnésio', active: 'Magnésio dimalato', category: 'Suplemento', interactions: [] },
  { commercial: 'Creatina', active: 'Creatina monohidratada', category: 'Suplemento', interactions: ['Aumentar ingestão hídrica'] },
  { commercial: 'Whey Protein', active: 'Proteína do soro do leite', category: 'Suplemento', interactions: [] },
  { commercial: 'Cafeína', active: 'Cafeína anidra', category: 'Suplemento', interactions: ['Pode afetar sono se usado tarde'] },
];

export const supplementsByGenetics = {
  // Colágeno para riscos de lesão
  collagen: {
    name: 'Colágeno tipo I',
    dosage: '10-20g/dia',
    timing: '30min antes do treino com vitamina C',
    reason: 'Suporte estrutural de tendões e ligamentos',
    genes: ['COL1A1', 'COL5A1'],
  },

  // Ômega-3 para inflamação
  omega3: {
    name: 'Ômega-3 (EPA/DHA)',
    dosage: '2-4g/dia',
    timing: 'Com refeições',
    reason: 'Redução de inflamação pós-treino',
    genes: ['IL6', 'TNF-α', 'FADS1'],
  },

  // Antioxidantes
  vitaminC: {
    name: 'Vitamina C',
    dosage: '500-1000mg/dia',
    timing: 'Dividido em 2 doses',
    reason: 'Suporte antioxidante e síntese de colágeno',
    genes: ['SOD2', 'GPX1'],
  },

  vitaminE: {
    name: 'Vitamina E',
    dosage: '400 UI/dia',
    timing: 'Com refeição contendo gordura',
    reason: 'Proteção contra estresse oxidativo',
    genes: ['SOD2', 'CAT'],
  },

  // Vitaminas B
  methylfolate: {
    name: 'Metilfolato',
    dosage: '1000mcg/dia',
    timing: 'Pela manhã',
    reason: 'Metabolismo de homocisteína',
    genes: ['MTHFR'],
  },

  methylB12: {
    name: 'Metilcobalamina (B12)',
    dosage: '1000mcg/dia',
    timing: 'Pela manhã',
    reason: 'Energia e produção de glóbulos vermelhos',
    genes: ['MTHFR'],
  },

  // Cafeína
  caffeine: {
    name: 'Cafeína',
    dosage: '3-6mg/kg',
    timing: '30-60min antes do treino',
    reason: 'Melhora de performance e foco',
    genes: ['CYP1A2', 'ADORA2A'],
  },
};
