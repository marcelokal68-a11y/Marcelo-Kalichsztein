# 🛠️ Guia Técnico - Sports Genetics App

## Índice
1. [Visão Geral](#visão-geral)
2. [Arquitetura da Aplicação](#arquitetura-da-aplicação)
3. [Stack Tecnológico](#stack-tecnológico)
4. [Estrutura de Pastas](#estrutura-de-pastas)
5. [Componentes Principais](#componentes-principais)
6. [Gerenciamento de Estado](#gerenciamento-de-estado)
7. [Fluxo de Dados](#fluxo-de-dados)
8. [Algoritmos Genéticos](#algoritmos-genéticos)
9. [Implementação de Funcionalidades](#implementação-de-funcionalidades)
10. [Guia de Desenvolvimento](#guia-de-desenvolvimento)
11. [Testes](#testes)
12. [Deploy](#deploy)
13. [Melhorias Futuras](#melhorias-futuras)

---

## Visão Geral

O **Sports Genetics App** é uma aplicação web Single Page Application (SPA) desenvolvida em React + TypeScript que simula um sistema completo de análise genética para atletas.

### Características Principais

- ✅ **100% Frontend** - Nenhum backend necessário (dados mockados)
- ✅ **TypeScript** - Tipagem forte em todo o código
- ✅ **Responsivo** - Mobile-first design
- ✅ **Performance** - Build otimizado com Vite
- ✅ **State Management** - Zustand para gerenciamento global
- ✅ **Routing** - React Router com rotas protegidas

---

## Arquitetura da Aplicação

### Diagrama de Alto Nível

```
┌─────────────────────────────────────────────┐
│            Sports Genetics App              │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  Login/  │  │   Core   │  │  Reports │ │
│  │ Register │  │  Pages   │  │ Generator│ │
│  └──────────┘  └──────────┘  └──────────┘ │
│        │             │              │      │
│        └─────────────┼──────────────┘      │
│                      │                     │
│            ┌─────────▼─────────┐           │
│            │   Zustand Store   │           │
│            │  (Auth State)     │           │
│            └─────────┬─────────┘           │
│                      │                     │
│            ┌─────────▼─────────┐           │
│            │  Mock Data Layer  │           │
│            │ (geneticData.ts)  │           │
│            │ (healthData.ts)   │           │
│            └───────────────────┘           │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Stack Tecnológico

### Core

| Tecnologia | Versão | Função |
|------------|--------|--------|
| **React** | 18.3.1 | Framework UI |
| **TypeScript** | 5.6.2 | Tipagem estática |
| **Vite** | 6.0.1 | Build tool e dev server |

### UI e Estilização

| Tecnologia | Versão | Função |
|------------|--------|--------|
| **Tailwind CSS** | 3.4.17 | Utility-first CSS |
| **Lucide React** | 0.468.0 | Biblioteca de ícones |
| **PostCSS** | 8.4.49 | Processador CSS |

### Roteamento e Estado

| Tecnologia | Versão | Função |
|------------|--------|--------|
| **React Router DOM** | 7.1.1 | Navegação SPA |
| **Zustand** | 5.0.2 | State management |

### Utilitários

| Tecnologia | Versão | Função |
|------------|--------|--------|
| **date-fns** | 4.1.0 | Manipulação de datas |

### Dev Tools

| Tecnologia | Versão | Função |
|------------|--------|--------|
| **ESLint** | 9.17.0 | Linter JavaScript/TypeScript |
| **TypeScript ESLint** | 8.18.2 | Parser TS para ESLint |

---

## Estrutura de Pastas

```
sports-genetics-app/
├── public/                 # Arquivos estáticos
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Layout.tsx    # Layout com sidebar
│   │   └── Autocomplete.tsx
│   │
│   ├── pages/             # Páginas da aplicação
│   │   ├── Login.tsx     # Autenticação
│   │   ├── Register.tsx  # Cadastro
│   │   ├── Dashboard.tsx # Visão geral
│   │   ├── Profile.tsx   # Perfil do atleta
│   │   ├── Health.tsx    # Saúde (comorbidades/medicamentos)
│   │   ├── Genetics.tsx  # Upload e análise genética
│   │   ├── Training.tsx  # Plano de treino
│   │   ├── Alerts.tsx    # Sistema de alertas
│   │   └── Reports.tsx   # Geração de relatórios
│   │
│   ├── store/             # Gerenciamento de estado
│   │   └── authStore.ts  # Store de autenticação
│   │
│   ├── data/              # Dados mockados
│   │   ├── geneticData.ts  # SNPs e perfis genéticos
│   │   └── healthData.ts   # Comorbidades e medicamentos
│   │
│   ├── types/             # Definições TypeScript
│   │   └── index.ts      # Todos os tipos da aplicação
│   │
│   ├── App.tsx            # Configuração de rotas
│   ├── App.css            # Estilos globais
│   ├── main.tsx           # Entry point
│   └── index.css          # Tailwind directives
│
├── index.html             # HTML template
├── package.json           # Dependências
├── tsconfig.json          # Config TypeScript
├── vite.config.ts         # Config Vite
├── tailwind.config.js     # Config Tailwind
├── postcss.config.js      # Config PostCSS
└── eslint.config.js       # Config ESLint
```

---

## Componentes Principais

### 1. Layout Component (`components/Layout.tsx`)

**Função**: Layout principal com sidebar, navegação e proteção de rota.

**Estrutura**:
```tsx
<Layout>
  ├── Sidebar (Desktop)
  ├── Mobile Header
  └── Main Content Area
      └── {children}
</Layout>
```

**Features**:
- Navegação responsiva (sidebar desktop, bottom nav mobile)
- Logout com confirmação
- Active state nos links

---

### 2. Autocomplete Component (`components/Autocomplete.tsx`)

**Função**: Componente genérico de autocomplete com sugestões filtradas.

**Props**:
```typescript
interface AutocompleteProps {
  items: string[];           // Lista de sugestões
  onSelect: (item: string) => void;
  placeholder: string;
  className?: string;
}
```

**Uso**:
```tsx
<Autocomplete
  items={comorbidadesList}
  onSelect={handleAddComorbidity}
  placeholder="Digite uma condição..."
/>
```

---

### 3. Pages Structure

Todas as páginas seguem a estrutura:

```tsx
export default function PageName() {
  // 1. State local
  const [data, setData] = useState<Type>();

  // 2. Zustand store (se necessário)
  const user = useAuthStore(state => state.user);

  // 3. Effects
  useEffect(() => {
    // Load data
  }, []);

  // 4. Handlers
  const handleAction = () => {
    // Logic
  };

  // 5. Render
  return (
    <Layout>
      {/* Content */}
    </Layout>
  );
}
```

---

## Gerenciamento de Estado

### Zustand Store (`store/authStore.ts`)

**Por que Zustand?**
- Simples e sem boilerplate
- Excelente performance
- TypeScript-first
- DevTools integrado

**Estrutura do Store**:

```typescript
interface AuthState {
  // Estado
  user: User | null;
  isAuthenticated: boolean;

  // Ações
  login: (email: string, password: string) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}
```

**Uso em Componentes**:

```typescript
// Selecionar apenas o necessário (otimização)
const user = useAuthStore(state => state.user);
const isAuthenticated = useAuthStore(state => state.isAuthenticated);

// Ações
const login = useAuthStore(state => state.login);
const logout = useAuthStore(state => state.logout);
```

**Persistência**:
```typescript
// localStorage automático
persist(
  (set) => ({ /* state */ }),
  { name: 'auth-storage' }
)
```

---

## Fluxo de Dados

### 1. Autenticação Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Login   │───▶│  Zustand │───▶│localStorage│───▶│ Redirect │
│  Page    │    │  Store   │    │  Persist  │    │Dashboard │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

**Código**:
```typescript
// pages/Login.tsx
const login = useAuthStore(state => state.login);

const handleSubmit = (e: FormEvent) => {
  e.preventDefault();
  login(email, password);
  navigate('/dashboard');
};
```

```typescript
// store/authStore.ts
login: (email, password) => set({
  user: {
    id: crypto.randomUUID(),
    email,
    name: 'Demo User',
    // ... outros campos
  },
  isAuthenticated: true,
}),
```

---

### 2. Genetic Upload Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Upload  │───▶│Simulated │───▶│ Generate │───▶│  Display │
│  File    │    │Processing│    │  Profile │    │  Results │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

**Código**:
```typescript
// pages/Genetics.tsx
const processGeneticData = async (file: File) => {
  setIsProcessing(true);

  // Simular processamento (2-3 segundos)
  await new Promise(resolve => setTimeout(resolve, 2500));

  // Gerar perfil mockado
  const profile = generateMockGeneticProfile(user!.id);
  setGeneticProfile(profile);

  setIsProcessing(false);
};
```

---

## Algoritmos Genéticos

### 1. Geração de Perfil Genético

**Arquivo**: `data/geneticData.ts`

**Função principal**: `generateMockGeneticProfile(userId: string)`

**Algoritmo**:

```typescript
export const generateMockGeneticProfile = (userId: string): GeneticProfile => {
  // 1. Para cada SNP na base de dados
  const snps: SNP[] = snpDatabase.map((snpBase) => {

    // 2. Selecionar genótipo apropriado
    let genotype: GenotypeValue;
    if (snpBase.gene === 'ACTN3') {
      genotype = ['RR', 'RX', 'XX'][Math.floor(Math.random() * 3)];
    } else if (snpBase.gene === 'ACE') {
      genotype = ['II', 'ID', 'DD'][Math.floor(Math.random() * 3)];
    } else {
      genotype = randomGenotype();
    }

    // 3. Calcular score baseado no genótipo
    let score = 50 + Math.random() * 50; // Base: 50-100

    // 4. Ajustar score para genótipos conhecidos
    if (snpBase.gene === 'ACTN3') {
      if (genotype === 'RR') score = 85 + Math.random() * 15; // 85-100
      else if (genotype === 'XX') score = 30 + Math.random() * 20; // 30-50
      else score = 60 + Math.random() * 20; // 60-80
    }

    return { ...snpBase, genotype, score: Math.round(score) };
  });

  // 5. Calcular scores gerais por categoria
  const overallScores = {
    strength_power: calculateCategoryScore(snps, 'strength_power'),
    endurance: calculateCategoryScore(snps, 'endurance'),
    // ... outras categorias
  };

  return { userId, snps, uploadDate: new Date(), overallScores };
};
```

---

### 2. Cálculo de Score por Categoria

```typescript
function calculateCategoryScore(snps: SNP[], category: string): number {
  // 1. Filtrar SNPs da categoria
  const categorySnps = snps.filter(snp => snp.category === category);

  // 2. Calcular média aritmética dos scores
  const avgScore = categorySnps.reduce((sum, snp) => sum + snp.score, 0)
                   / categorySnps.length;

  // 3. Arredondar
  return Math.round(avgScore);
}
```

**Exemplo**:
```
Categoria: strength_power
SNPs: ACTN3 (score: 90), ACE (score: 75), AGT (score: 80), PPARGC1A (score: 70)
Score final = (90 + 75 + 80 + 70) / 4 = 78.75 ≈ 79
```

---

### 3. Sistema de Alertas Inteligentes

**Arquivo**: `pages/Alerts.tsx`

**Algoritmo de detecção**:

```typescript
const generateAlerts = (): Alert[] => {
  const alerts: Alert[] = [];

  // 1. Detecção de overtraining (HRV + Carga)
  if (mockHRV < 50 && mockTrainingLoad > 1.5) {
    alerts.push({
      type: 'overtraining',
      severity: 'high',
      title: 'Risco de Overtraining Detectado',
      message: 'HRV abaixo do normal + carga elevada',
      actionable: true,
      action: 'Reduzir volume em 30% nos próximos 3 dias'
    });
  }

  // 2. Janela de adaptação (recovery + readiness)
  if (mockRecovery > 80 && mockReadiness > 75) {
    alerts.push({
      type: 'adaptation_window',
      severity: 'low',
      title: 'Janela Ideal para Treino Intenso',
      message: 'Recuperação completa + prontidão alta',
    });
  }

  // 3. Interações medicamento-exercício
  if (user.medications?.some(m => m.interactions)) {
    alerts.push({
      type: 'medication_interaction',
      severity: 'moderate',
      title: 'Interação Medicamento-Exercício',
      message: 'Beta-bloqueadores podem reduzir FC máxima',
    });
  }

  return alerts;
};
```

---

### 4. Geração de Plano de Treino Personalizado

**Arquivo**: `pages/Training.tsx`

**Inputs**:
- Perfil genético (scores por categoria)
- Objetivos do atleta
- Nível de experiência

**Algoritmo**:

```typescript
const generateTrainingPlan = (geneticProfile: GeneticProfile) => {
  const { strength_power, endurance, recovery } = geneticProfile.overallScores;

  // 1. Determinar fase prioritária
  let primaryFocus: 'strength' | 'endurance' | 'mixed';
  if (strength_power > endurance + 15) primaryFocus = 'strength';
  else if (endurance > strength_power + 15) primaryFocus = 'endurance';
  else primaryFocus = 'mixed';

  // 2. Ajustar volume baseado em recovery
  const weeklyVolume = recovery > 70 ? 'high' : recovery > 50 ? 'moderate' : 'low';

  // 3. Definir zonas de treino
  const zones = calculateTrainingZones(maxHR, restingHR);

  // 4. Periodização
  const weeks = [
    { phase: 'accumulation', load: 0.7, focus: primaryFocus },
    { phase: 'intensification', load: 0.9, focus: primaryFocus },
    { phase: 'recovery', load: 0.5, focus: 'active_recovery' },
  ];

  return { primaryFocus, weeklyVolume, zones, weeks };
};
```

---

## Implementação de Funcionalidades

### 1. Upload de Arquivo Genético

**Componente**: `pages/Genetics.tsx`

```typescript
const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // Validação de tipo
  const validTypes = ['.txt', '.csv', '.json', '.vcf'];
  const fileExtension = file.name.substring(file.name.lastIndexOf('.'));

  if (!validTypes.includes(fileExtension)) {
    alert('Tipo de arquivo inválido');
    return;
  }

  // Simulação de processamento
  setIsProcessing(true);
  setUploadProgress(0);

  // Barra de progresso (simulada)
  const interval = setInterval(() => {
    setUploadProgress(prev => {
      if (prev >= 100) {
        clearInterval(interval);
        return 100;
      }
      return prev + 10;
    });
  }, 250);

  // Gerar perfil após "processamento"
  await new Promise(resolve => setTimeout(resolve, 2500));
  const profile = generateMockGeneticProfile(user!.id);
  setGeneticProfile(profile);
  setIsProcessing(false);
};
```

---

### 2. Sistema de Comorbidades com Autocomplete

**Componente**: `pages/Health.tsx`

```typescript
// Lista de comorbidades comuns
const comorbidadesList = [
  'Hipertensão Arterial',
  'Diabetes Mellitus Tipo 2',
  'Asma',
  'Hipotireoidismo',
  // ... mais ~50 condições
];

// Handler de adição
const handleAddComorbidity = (name: string) => {
  const newComorbidity: Comorbidity = {
    id: crypto.randomUUID(),
    name,
    diagnosisDate: format(new Date(), 'yyyy-MM-dd'),
    status: 'controlled',
  };

  setComorbidities([...comorbidities, newComorbidity]);
};

// Componente
<Autocomplete
  items={comorbidadesList}
  onSelect={handleAddComorbidity}
  placeholder="Digite uma condição de saúde..."
/>
```

---

### 3. Geração de Relatórios PDF

**Componente**: `pages/Reports.tsx`

```typescript
const reportTypes = [
  {
    id: 'genetic',
    title: 'Relatório Genético Completo',
    pages: 28,
    description: 'Análise detalhada de todos os SNPs...',
    icon: Dna,
  },
  {
    id: 'training',
    title: 'Plano de Treino Mensal',
    pages: 12,
    description: 'Periodização personalizada...',
    icon: Calendar,
  },
  // ... outros relatórios
];

const generateReport = (reportId: string) => {
  setGenerating(true);

  // Simular geração (2-4 segundos)
  setTimeout(() => {
    alert(`Relatório "${reportTypes.find(r => r.id === reportId)?.title}" gerado com sucesso! (simulado)`);
    setGenerating(false);
  }, 3000);
};
```

---

## Guia de Desenvolvimento

### Setup Inicial

```bash
# 1. Clonar repositório
git clone <repo-url>
cd sports-genetics-app

# 2. Instalar dependências
npm install

# 3. Rodar em desenvolvimento
npm run dev

# 4. Abrir navegador
# http://localhost:5173
```

---

### Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Dev server (hot reload)

# Build
npm run build        # Build para produção
npm run preview      # Preview da build

# Linting
npm run lint         # Rodar ESLint
```

---

### Adicionar Nova Página

**1. Criar arquivo em `src/pages/`**:
```tsx
// src/pages/NewPage.tsx
import Layout from '../components/Layout';

export default function NewPage() {
  return (
    <Layout>
      <div className="p-6">
        <h1>Nova Página</h1>
      </div>
    </Layout>
  );
}
```

**2. Adicionar rota em `App.tsx`**:
```tsx
import NewPage from './pages/NewPage';

// Dentro do Routes
<Route path="/new-page" element={<NewPage />} />
```

**3. Adicionar link no `Layout.tsx`**:
```tsx
{ path: '/new-page', icon: FileText, label: 'Nova Página' },
```

---

### Adicionar Novo SNP

**Editar**: `src/data/geneticData.ts`

```typescript
export const snpDatabase: Omit<SNP, 'genotype' | 'score'>[] = [
  // ... SNPs existentes

  // NOVO SNP
  {
    rsid: 'rs123456',
    gene: 'NOVO_GENE',
    category: 'strength_power', // ou outra categoria
    interpretation: 'Descrição detalhada do gene e seu impacto...',
  },
];
```

---

### Adicionar Nova Categoria Genética

**1. Atualizar tipo em `src/types/index.ts`**:
```typescript
export type GeneticCategory =
  | 'strength_power'
  | 'endurance'
  // ... existentes
  | 'new_category'; // NOVA
```

**2. Adicionar nome em `src/data/geneticData.ts`**:
```typescript
export const categoryNames = {
  // ... existentes
  new_category: 'Nome da Nova Categoria',
};

export const categoryColors = {
  // ... existentes
  new_category: '#FF00FF',
};
```

**3. Atualizar interface em `src/types/index.ts`**:
```typescript
export interface GeneticProfile {
  overallScores: {
    strength_power: number;
    // ... existentes
    new_category: number; // NOVA
  };
}
```

---

## Testes

### Testing Strategy (Futuro)

```bash
# Testes unitários (Jest + Testing Library)
npm run test

# Testes E2E (Playwright)
npm run test:e2e

# Coverage
npm run test:coverage
```

**Exemplo de teste unitário**:
```typescript
// __tests__/components/Autocomplete.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import Autocomplete from '@/components/Autocomplete';

describe('Autocomplete', () => {
  it('should filter items based on input', () => {
    const items = ['Apple', 'Banana', 'Cherry'];
    const onSelect = vi.fn();

    render(<Autocomplete items={items} onSelect={onSelect} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'App' } });

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
  });
});
```

---

## Deploy

### Opções de Deploy

#### 1. Vercel (Recomendado)

```bash
# Instalar CLI
npm i -g vercel

# Deploy
vercel

# Deploy em produção
vercel --prod
```

#### 2. Netlify

```bash
# Build
npm run build

# Netlify CLI
netlify deploy --prod --dir=dist
```

#### 3. GitHub Pages

```bash
# Adicionar base no vite.config.ts
export default defineConfig({
  base: '/repo-name/',
  // ...
});

# Build
npm run build

# Deploy (gh-pages package)
npm run deploy
```

---

### Variáveis de Ambiente (Futuro)

```bash
# .env.production
VITE_API_URL=https://api.production.com
VITE_ANALYTICS_ID=G-XXXXXXXXXX
```

```typescript
// Uso no código
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Melhorias Futuras

### Backend Integration

**1. API RESTful**:
```typescript
// services/api.ts
export const api = {
  async uploadGeneticFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/genetics/upload', {
      method: 'POST',
      body: formData,
    });

    return response.json();
  },

  async getGeneticProfile(userId: string) {
    const response = await fetch(`/api/genetics/profile/${userId}`);
    return response.json();
  },
};
```

**2. GraphQL**:
```typescript
const GET_GENETIC_PROFILE = gql`
  query GetGeneticProfile($userId: ID!) {
    geneticProfile(userId: $userId) {
      snps {
        rsid
        gene
        genotype
        score
      }
      overallScores {
        strength_power
        endurance
      }
    }
  }
`;
```

---

### Real Genetic Processing

**Integração com provedor de testes genéticos**:

1. **23andMe API**
2. **AncestryDNA**
3. **MyHeritage**

```typescript
// services/geneticParser.ts
export class GeneticFileParser {
  static parse23andMeFile(file: File): Promise<SNP[]> {
    // Parse formato 23andMe
    // Formato: rsid chromosome position genotype
    // rs1815739 11 66560624 CT
  }

  static parseVCFFile(file: File): Promise<SNP[]> {
    // Parse VCF format (Variant Call Format)
  }
}
```

---

### Machine Learning Integration

**Predição de performance**:

```python
# ML model (Python backend)
from sklearn.ensemble import RandomForestRegressor

class PerformancePredictor:
    def predict_vo2max(self, genetic_scores, age, training_history):
        # Features: genetic scores + demographic + training
        features = [
            genetic_scores['endurance'],
            genetic_scores['recovery'],
            age,
            training_history['weekly_volume'],
            # ...
        ]

        return model.predict([features])[0]
```

---

### Wearables Integration

**Conectar com dispositivos**:

```typescript
// services/wearables.ts
export class WearableService {
  async connectOura(): Promise<WearableData> {
    const response = await fetch('https://api.ouraring.com/v2/usercollection/daily_activity', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.json();
  }

  async connectGarmin(): Promise<WearableData> {
    // Garmin Health API
  }
}
```

---

### Advanced Features

**1. AI Coach Chatbot**:
```typescript
const chat = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [
    { role: 'system', content: 'You are a sports genetics coach...' },
    { role: 'user', content: `My ACTN3 is RR. What training should I do?` }
  ],
});
```

**2. Social Features**:
- Compartilhar resultados genéticos
- Comparar perfis com amigos
- Leaderboards por categoria

**3. Marketplace de Profissionais**:
- Conectar atletas com geneticistas
- Nutricionistas especializados
- Personal trainers com conhecimento em genética

---

## Performance Optimization

### Code Splitting

```typescript
// Lazy loading de páginas
const Genetics = lazy(() => import('./pages/Genetics'));
const Reports = lazy(() => import('./pages/Reports'));

// Uso com Suspense
<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/genetics" element={<Genetics />} />
  </Routes>
</Suspense>
```

### Memoization

```typescript
// Evitar re-renders desnecessários
const expensiveCalculation = useMemo(() => {
  return calculateCategoryScore(snps, category);
}, [snps, category]);

// Callbacks memoizados
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

---

## Segurança

### Best Practices

**1. Sanitização de Inputs**:
```typescript
import DOMPurify from 'dompurify';

const sanitizedHTML = DOMPurify.sanitize(userInput);
```

**2. CSP Headers**:
```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self'">
```

**3. Proteção GDPR**:
```typescript
// Consentimento de dados genéticos
const ConsentForm = () => (
  <div>
    <input type="checkbox" id="consent" />
    <label htmlFor="consent">
      Autorizo o processamento dos meus dados genéticos
      conforme LGPD/GDPR
    </label>
  </div>
);
```

---

## Troubleshooting

### Problemas Comuns

**1. Build falha no Vite**:
```bash
# Limpar cache
rm -rf node_modules/.vite
npm run build
```

**2. TypeScript errors**:
```bash
# Verificar versões
npm list typescript
npm list @types/react

# Reinstalar
npm install --save-dev typescript@latest
```

**3. Tailwind não aplica estilos**:
```javascript
// Verificar tailwind.config.js
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}", // Certifique-se que está correto
],
```

---

## Conclusão

Este guia técnico cobre os principais aspectos do Sports Genetics App. Para dúvidas específicas, consulte:

- **React Docs**: https://react.dev
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Vite Guide**: https://vitejs.dev/guide/
- **Tailwind CSS**: https://tailwindcss.com/docs

---

**Desenvolvido com 💙 para atletas que querem otimizar sua performance através da genética**
