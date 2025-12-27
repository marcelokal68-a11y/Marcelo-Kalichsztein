# 🏗️ Arquitetura do Sistema - Sports Genetics App

## Índice
1. [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
2. [Camadas da Aplicação](#camadas-da-aplicação)
3. [Fluxo de Dados](#fluxo-de-dados)
4. [Componentes e Responsabilidades](#componentes-e-responsabilidades)
5. [Padrões de Design](#padrões-de-design)
6. [Decisões Arquiteturais](#decisões-arquiteturais)
7. [Escalabilidade e Performance](#escalabilidade-e-performance)
8. [Segurança](#segurança)
9. [Arquitetura Futura (Backend)](#arquitetura-futura-backend)

---

## Visão Geral da Arquitetura

O Sports Genetics App segue uma arquitetura **frontend-only** (SPA - Single Page Application) com dados mockados, mas projetada para fácil integração com backend no futuro.

### Diagrama de Arquitetura Geral

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Login/  │  │ Profile  │  │ Genetics │  │ Reports  │  ...  │
│  │ Register │  │  Health  │  │ Training │  │  Alerts  │       │
│  └─────┬────┘  └─────┬────┘  └─────┬────┘  └─────┬────┘       │
└────────┼─────────────┼─────────────┼─────────────┼──────────────┘
         │             │             │             │
         └─────────────┼─────────────┼─────────────┘
                       │             │
┌──────────────────────▼─────────────▼──────────────────────────┐
│                    STATE MANAGEMENT LAYER                      │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │           Zustand Store (authStore.ts)                   │ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐        │ │
│  │  │    User    │  │    Auth    │  │  Actions   │        │ │
│  │  │   State    │  │   State    │  │  (login,   │        │ │
│  │  │            │  │            │  │  logout)   │        │ │
│  │  └────────────┘  └────────────┘  └────────────┘        │ │
│  └─────────────────────────┬────────────────────────────────┘ │
└────────────────────────────┼───────────────────────────────────┘
                             │
                             │ persist (localStorage)
                             │
┌────────────────────────────▼───────────────────────────────────┐
│                        DATA LAYER                              │
│                                                                 │
│  ┌──────────────────┐       ┌──────────────────┐              │
│  │  geneticData.ts  │       │  healthData.ts   │              │
│  │  ┌────────────┐  │       │  ┌────────────┐  │              │
│  │  │ SNP        │  │       │  │Comorbidities│  │              │
│  │  │ Database   │  │       │  │            │  │              │
│  │  └────────────┘  │       │  │Medications │  │              │
│  │  ┌────────────┐  │       │  │            │  │              │
│  │  │ Profile    │  │       │  │  (Lists)   │  │              │
│  │  │ Generator  │  │       │  └────────────┘  │              │
│  │  └────────────┘  │       │                  │              │
│  └──────────────────┘       └──────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
         │                             │
         └──────────────┬──────────────┘
                        │
┌───────────────────────▼────────────────────────────────────────┐
│                     ROUTING LAYER                              │
│                                                                 │
│  React Router DOM (v7)                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │   Public     │  │   Protected  │  │   Redirect   │        │
│  │   Routes     │  │    Routes    │  │    Logic     │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Camadas da Aplicação

### 1. **Presentation Layer** (Camada de Apresentação)

**Responsabilidades**:
- Renderização da UI
- Interação com usuário
- Validação de formulários
- Feedback visual

**Componentes**:
```
src/pages/
├── Login.tsx          # Autenticação
├── Register.tsx       # Cadastro de usuário
├── Dashboard.tsx      # Visão geral
├── Profile.tsx        # Perfil do atleta
├── Health.tsx         # Saúde (comorbidades/medicamentos)
├── Genetics.tsx       # Upload e análise genética
├── Training.tsx       # Plano de treino
├── Alerts.tsx         # Sistema de alertas
└── Reports.tsx        # Geração de relatórios

src/components/
├── Layout.tsx         # Layout principal
└── Autocomplete.tsx   # Componente reutilizável
```

**Tecnologias**:
- React 18 (functional components + hooks)
- TypeScript (tipagem forte)
- Tailwind CSS (estilização)
- Lucide React (ícones)

---

### 2. **State Management Layer** (Camada de Gerenciamento de Estado)

**Responsabilidades**:
- Gerenciar estado global da aplicação
- Persistir dados em localStorage
- Prover ações para modificar estado

**Estrutura**:

```typescript
// src/store/authStore.ts
interface AuthState {
  // Estado
  user: User | null;
  isAuthenticated: boolean;

  // Ações
  login: (email: string, password: string) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (email, password) => set({
        user: createMockUser(email),
        isAuthenticated: true,
      }),

      logout: () => set({
        user: null,
        isAuthenticated: false,
      }),

      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null,
      })),
    }),
    { name: 'auth-storage' }
  )
);
```

**Por que Zustand?**
- ✅ Simples (sem boilerplate como Redux)
- ✅ Performance (re-renders seletivos)
- ✅ TypeScript-first
- ✅ DevTools integrado
- ✅ Middleware de persistência built-in

---

### 3. **Data Layer** (Camada de Dados)

**Responsabilidades**:
- Fornecer dados mockados
- Gerar perfis genéticos aleatórios
- Simular processamento de dados

**Arquivos**:

#### `src/data/geneticData.ts`

```typescript
// Base de dados de SNPs (40+ variantes)
export const snpDatabase: SNP[] = [
  {
    rsid: 'rs1815739',
    gene: 'ACTN3',
    category: 'strength_power',
    interpretation: 'Gene da alfa-actinina-3...',
  },
  // ... 40+ SNPs
];

// Gerador de perfil genético
export const generateMockGeneticProfile = (userId: string): GeneticProfile => {
  // 1. Para cada SNP, gerar genótipo aleatório
  // 2. Calcular score baseado no genótipo
  // 3. Agregar scores por categoria
  // 4. Retornar perfil completo
};
```

#### `src/data/healthData.ts`

```typescript
// Listas de comorbidades comuns
export const comorbidadesList: string[] = [
  'Hipertensão Arterial',
  'Diabetes Mellitus Tipo 2',
  // ... 50+ condições
];

// Medicamentos com interações
export const medicationDatabase: MedicationDB[] = [
  {
    commercialName: 'Losartana',
    activeIngredient: 'Losartana Potássica',
    class: 'Anti-hipertensivo',
    interactions: ['Risco de hipotensão durante exercício intenso'],
  },
  // ... 30+ medicamentos
];
```

---

### 4. **Routing Layer** (Camada de Roteamento)

**Responsabilidades**:
- Gerenciar navegação entre páginas
- Proteger rotas privadas (requer autenticação)
- Redirecionar usuários não autenticados

**Implementação**:

```typescript
// src/App.tsx
function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rotas Protegidas */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/health" element={<ProtectedRoute><Health /></ProtectedRoute>} />
        <Route path="/genetics" element={<ProtectedRoute><Genetics /></ProtectedRoute>} />
        <Route path="/training" element={<ProtectedRoute><Training /></ProtectedRoute>} />
        <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

// Componente de proteção de rota
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
```

---

## Fluxo de Dados

### 1. Autenticação e Login

```
┌──────────┐
│  User    │
│  enters  │
│  email/  │
│  password│
└────┬─────┘
     │
     ▼
┌──────────────────────┐
│  Login.tsx           │
│  handleSubmit()      │
└──────┬───────────────┘
       │
       │ useAuthStore.login(email, password)
       │
       ▼
┌──────────────────────────────┐
│  authStore.ts                │
│  ┌────────────────────────┐  │
│  │ set({                  │  │
│  │   user: mockUser,      │  │
│  │   isAuthenticated: true│  │
│  │ })                     │  │
│  └────────────────────────┘  │
└──────┬───────────────────────┘
       │
       │ persist to localStorage
       │
       ▼
┌────────────────┐
│  localStorage  │
│  {             │
│    user: {...},│
│    auth: true  │
│  }             │
└────────────────┘
       │
       │
       ▼
┌────────────────┐
│  Navigate to   │
│  /dashboard    │
└────────────────┘
```

---

### 2. Upload e Processamento Genético

```
┌──────────┐
│  User    │
│  uploads │
│  file    │
└────┬─────┘
     │
     ▼
┌────────────────────────────┐
│  Genetics.tsx              │
│  handleFileUpload()        │
└──────┬─────────────────────┘
       │
       │ validate file type
       │
       ▼
┌────────────────────────────┐
│  Simulated Processing      │
│  (2-3 seconds delay)       │
│                            │
│  setIsProcessing(true)     │
│  uploadProgress: 0→100%    │
└──────┬─────────────────────┘
       │
       │ after delay
       │
       ▼
┌────────────────────────────────────┐
│  geneticData.ts                    │
│  generateMockGeneticProfile(userId)│
│                                    │
│  1. Random genotypes for 40+ SNPs │
│  2. Calculate scores              │
│  3. Aggregate by category         │
└──────┬─────────────────────────────┘
       │
       │ return GeneticProfile
       │
       ▼
┌────────────────────────────┐
│  Genetics.tsx              │
│  setGeneticProfile(profile)│
│  setIsProcessing(false)    │
└──────┬─────────────────────┘
       │
       │
       ▼
┌────────────────────────────┐
│  Display Results           │
│  - Category scores         │
│  - SNP details             │
│  - Interpretations         │
└────────────────────────────┘
```

---

### 3. Geração de Plano de Treino

```
┌────────────────┐
│  User navigates│
│  to /training  │
└────┬───────────┘
     │
     ▼
┌─────────────────────────────┐
│  Training.tsx               │
│  useEffect(() => {          │
│    loadGeneticProfile()     │
│  }, [])                     │
└──────┬──────────────────────┘
       │
       │ get genetic profile from state
       │
       ▼
┌──────────────────────────────────────┐
│  generateTrainingPlan()              │
│                                      │
│  Input: GeneticProfile               │
│  ┌────────────────────────────────┐ │
│  │ 1. Analyze category scores     │ │
│  │    - strength_power: 75        │ │
│  │    - endurance: 60             │ │
│  │    - recovery: 80              │ │
│  │                                │ │
│  │ 2. Determine primary focus     │ │
│  │    → 'strength' (SP > END)     │ │
│  │                                │ │
│  │ 3. Calculate training zones    │ │
│  │    - Based on max HR           │ │
│  │    - Based on resting HR       │ │
│  │                                │ │
│  │ 4. Create periodization        │ │
│  │    Week 1-4: Accumulation      │ │
│  │    Week 5-8: Intensification   │ │
│  │    Week 9-12: Recovery         │ │
│  └────────────────────────────────┘ │
└──────┬───────────────────────────────┘
       │
       │ return TrainingPlan
       │
       ▼
┌────────────────────────────┐
│  Display Training Plan     │
│  - Periodization phases    │
│  - Weekly sessions         │
│  - Training zones          │
│  - Genetic recommendations │
└────────────────────────────┘
```

---

## Componentes e Responsabilidades

### Arquitetura de Componentes

```
App
├── Router
    ├── Public Routes
    │   ├── Login
    │   └── Register
    │
    └── Protected Routes
        └── Layout (wrapper)
            ├── Sidebar (desktop)
            ├── Mobile Navigation
            └── Page Content
                ├── Dashboard
                ├── Profile
                ├── Health
                ├── Genetics
                ├── Training
                ├── Alerts
                └── Reports
```

---

### Responsabilidades Detalhadas

#### **Layout Component**

```typescript
// src/components/Layout.tsx
interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  // Responsabilidades:
  // 1. Renderizar sidebar desktop
  // 2. Renderizar mobile navigation
  // 3. Gerenciar estado de menu aberto/fechado
  // 4. Fornecer botão de logout
  // 5. Highlight rota ativa
}
```

**Estrutura HTML**:
```html
<div className="min-h-screen bg-gray-50">
  <!-- Sidebar Desktop -->
  <aside className="hidden md:block">
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <!-- ... outros links -->
    </nav>
    <button onClick={handleLogout}>Logout</button>
  </aside>

  <!-- Main Content -->
  <main className="md:ml-64">
    {children}
  </main>

  <!-- Mobile Bottom Nav -->
  <nav className="md:hidden fixed bottom-0">
    <!-- Links mobile -->
  </nav>
</div>
```

---

#### **Autocomplete Component**

```typescript
// src/components/Autocomplete.tsx
interface AutocompleteProps {
  items: string[];
  onSelect: (item: string) => void;
  placeholder: string;
  className?: string;
}

export default function Autocomplete(props: AutocompleteProps) {
  // Responsabilidades:
  // 1. Filtrar items baseado no input
  // 2. Mostrar sugestões
  // 3. Permitir seleção via click
  // 4. Limpar input após seleção
  // 5. Gerenciar foco e blur
}
```

**Algoritmo de filtragem**:
```typescript
const filteredItems = items.filter(item =>
  item.toLowerCase().includes(input.toLowerCase())
);
```

---

#### **Dashboard Page**

```typescript
// src/pages/Dashboard.tsx
export default function Dashboard() {
  // Responsabilidades:
  // 1. Exibir overview do atleta
  // 2. Mostrar progresso de perfil
  // 3. Mostrar próximos passos
  // 4. Quick stats
}
```

**Seções**:
- Header com nome do usuário
- Cards de progresso (Perfil, Saúde, Genética)
- Métricas rápidas
- Calls-to-action

---

#### **Genetics Page**

```typescript
// src/pages/Genetics.tsx
export default function Genetics() {
  // Responsabilidades:
  // 1. Upload de arquivo genético
  // 2. Validação de formato
  // 3. Simular processamento
  // 4. Exibir resultados (scores + SNPs)
  // 5. Permitir exploração de categorias
}
```

**Estados**:
```typescript
const [geneticProfile, setGeneticProfile] = useState<GeneticProfile | null>(null);
const [isProcessing, setIsProcessing] = useState(false);
const [uploadProgress, setUploadProgress] = useState(0);
const [selectedCategory, setSelectedCategory] = useState<GeneticCategory | null>(null);
```

---

## Padrões de Design

### 1. **Component Composition Pattern**

Compor componentes pequenos e reutilizáveis:

```tsx
// Ruim ❌
function Dashboard() {
  return (
    <div>
      {/* 500 linhas de código misturado */}
    </div>
  );
}

// Bom ✅
function Dashboard() {
  return (
    <Layout>
      <DashboardHeader />
      <ProfileProgress />
      <QuickStats />
      <NextSteps />
    </Layout>
  );
}
```

---

### 2. **Custom Hooks Pattern**

Extrair lógica reutilizável:

```typescript
// Exemplo: Hook para debounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Uso no Autocomplete
const debouncedSearch = useDebounce(searchTerm, 300);
```

---

### 3. **Render Props Pattern** (para componentes avançados)

```tsx
interface DataFetcherProps<T> {
  url: string;
  render: (data: T | null, loading: boolean) => ReactNode;
}

function DataFetcher<T>({ url, render }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return <>{render(data, loading)}</>;
}

// Uso
<DataFetcher<GeneticProfile>
  url="/api/genetics"
  render={(profile, loading) =>
    loading ? <Spinner /> : <ProfileView profile={profile} />
  }
/>
```

---

### 4. **State Lifting Pattern**

Elevar estado para componente pai quando necessário:

```tsx
// Parent component
function HealthPage() {
  const [comorbidities, setComorbidities] = useState<Comorbidity[]>([]);

  return (
    <>
      <ComorbidityInput onAdd={(c) => setComorbidities([...comorbidities, c])} />
      <ComorbidityList items={comorbidities} onRemove={handleRemove} />
    </>
  );
}
```

---

## Decisões Arquiteturais

### 1. **Por que Frontend-Only?**

**Decisão**: Implementar toda a lógica no frontend sem backend.

**Motivações**:
- ✅ MVP rápido (desenvolvimento ágil)
- ✅ Zero custo de infraestrutura
- ✅ Fácil deploy (Vercel, Netlify)
- ✅ Demonstração de conceito

**Trade-offs**:
- ❌ Dados não persistem entre dispositivos
- ❌ Sem processamento real de arquivos genéticos
- ❌ Limitado a dados mockados

**Mitigação futura**: Backend será adicionado mantendo a mesma estrutura de componentes.

---

### 2. **Por que Zustand em vez de Redux?**

**Decisão**: Usar Zustand para state management.

| Critério | Zustand | Redux Toolkit | Context API |
|----------|---------|---------------|-------------|
| Boilerplate | Mínimo ✅ | Moderado | Mínimo ✅ |
| Performance | Excelente ✅ | Excelente ✅ | Ruim ❌ |
| DevTools | Sim ✅ | Sim ✅ | Não ❌ |
| Curva de aprendizado | Baixa ✅ | Média | Baixa ✅ |
| TypeScript | Nativo ✅ | Bom ✅ | Manual |
| Middleware | Sim ✅ | Sim ✅ | Não ❌ |

**Vencedor**: Zustand (simplicidade + performance)

---

### 3. **Por que Vite em vez de Create React App?**

**Decisão**: Usar Vite como build tool.

**Motivações**:
- ✅ Dev server instantâneo (ESBuild)
- ✅ HMR ultra-rápido
- ✅ Build otimizado (Rollup)
- ✅ TypeScript out-of-the-box
- ✅ Menor bundle size

**Comparação**:
```
Create React App (CRA):
- Cold start: ~15s
- HMR: ~2s
- Build: ~45s

Vite:
- Cold start: ~1s ⚡
- HMR: ~50ms ⚡⚡
- Build: ~8s ⚡
```

---

### 4. **Por que Tailwind CSS?**

**Decisão**: Usar Tailwind em vez de CSS-in-JS ou CSS modules.

**Motivações**:
- ✅ Utility-first (desenvolvimento rápido)
- ✅ Purge CSS (bundle pequeno)
- ✅ Responsividade trivial (`md:`, `lg:`)
- ✅ Tema consistente
- ✅ Sem naming conflicts

**Exemplo de velocidade**:
```tsx
// Sem Tailwind (styled-components)
const Button = styled.button`
  padding: 0.5rem 1rem;
  background-color: #0066CC;
  color: white;
  border-radius: 0.375rem;
  &:hover {
    background-color: #0052A3;
  }
`;

// Com Tailwind ✅
<button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
  Click me
</button>
```

---

## Escalabilidade e Performance

### 1. **Code Splitting**

```typescript
// Lazy load páginas pesadas
const Genetics = lazy(() => import('./pages/Genetics'));
const Reports = lazy(() => import('./pages/Reports'));

// Uso com Suspense
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/genetics" element={<Genetics />} />
    <Route path="/reports" element={<Reports />} />
  </Routes>
</Suspense>
```

**Benefício**: Reduz bundle inicial de 500KB → 200KB

---

### 2. **Memoization**

```typescript
// Evitar recalcular scores desnecessariamente
const categoryScore = useMemo(() => {
  return calculateCategoryScore(snps, selectedCategory);
}, [snps, selectedCategory]);

// Callbacks estáveis
const handleClick = useCallback((id: string) => {
  navigate(`/snp/${id}`);
}, [navigate]);
```

---

### 3. **Virtual Scrolling** (futuro)

Para listas longas de SNPs:

```tsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={snps.length}
  itemSize={80}
  width="100%"
>
  {({ index, style }) => (
    <SNPCard snp={snps[index]} style={style} />
  )}
</FixedSizeList>
```

**Benefício**: Renderiza apenas SNPs visíveis (40 → 10 renderizados)

---

## Segurança

### 1. **Proteção de Rotas**

```typescript
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
```

---

### 2. **Sanitização de Inputs** (futuro com backend)

```typescript
import DOMPurify from 'dompurify';

const sanitizedInput = DOMPurify.sanitize(userInput);
```

---

### 3. **HTTPS Only** (produção)

```javascript
// vite.config.ts
export default defineConfig({
  server: {
    https: true, // Dev
  },
});
```

---

## Arquitetura Futura (Backend)

### Proposta de Arquitetura Full-Stack

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
│  - UI Components                                            │
│  - Zustand Store                                            │
│  - API Client (axios/fetch)                                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTPS / REST API
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                     API GATEWAY (Node.js)                    │
│  - Authentication (JWT)                                     │
│  - Rate limiting                                            │
│  - Request validation                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
         ┌─────────────┼─────────────┐
         │             │             │
┌────────▼────────┐ ┌──▼──────────┐ ┌▼────────────────┐
│  User Service   │ │Genetics Svc │ │ Reports Service │
│  - Auth         │ │- File parse │ │ - PDF gen       │
│  - Profile      │ │- SNP analysis│ │ - Templates     │
└────────┬────────┘ └──┬──────────┘ └┬────────────────┘
         │             │              │
         └─────────────┼──────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    DATABASE LAYER                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  PostgreSQL  │  │    Redis     │  │      S3      │     │
│  │  (User data) │  │   (Cache)    │  │ (Files/PDFs) │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## Conclusão

A arquitetura do Sports Genetics App foi projetada com:
- ✅ **Simplicidade**: Fácil de entender e manter
- ✅ **Escalabilidade**: Preparada para crescer
- ✅ **Performance**: Otimizações de renderização
- ✅ **Modularidade**: Componentes desacoplados
- ✅ **Tipagem**: TypeScript em 100% do código

Esta arquitetura permite desenvolvimento ágil agora e migração suave para backend no futuro.

---

**Próximos Passos**:
1. Implementar testes unitários (Jest + Testing Library)
2. Adicionar testes E2E (Playwright)
3. Integrar backend (Node.js + PostgreSQL)
4. Deploy em produção (Vercel frontend + Railway backend)
