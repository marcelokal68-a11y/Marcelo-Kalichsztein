# 🧬 Sports Genetics App - Genética Esportiva Personalizada

Aplicativo web completo de análise genética aplicada ao esporte, com recomendações personalizadas de treino, nutrição e prevenção de lesões baseadas no perfil genético do atleta.

## 🌟 Funcionalidades Principais

### 1. **Sistema de Autenticação**
- Login e cadastro completo
- Validação de senha com indicador de força
- Proteção de rotas privadas
- Persistência de sessão com Zustand

### 2. **Perfil do Atleta**
- Dados pessoais e esportivos
- Métricas antropométricas (peso, altura, IMC, gordura corporal)
- Definição de objetivos
- Foto de perfil

### 3. **Área de Saúde**
- **Comorbidades**: Sistema de autocomplete para adicionar múltiplas condições
- **Medicamentos**: Base de dados com principais medicamentos e interações com exercício
- Alertas automáticos de interações medicamento-exercício
- Status de controle das condições

### 4. **Análise Genética**
- Upload de arquivos genéticos (.txt, .csv, .json, .vcf)
- Processamento simulado com feedback visual
- Análise de 40+ SNPs relacionados a:
  - Força e Potência (ACTN3, ACE, AGT)
  - Resistência Aeróbia (PPARGC1A, VEGF, HIF1A)
  - Composição Corporal (FTO, MC4R, ADRB2/3)
  - Recuperação Muscular (IL6, TNF-α, CRP)
  - Risco de Lesões (COL1A1, COL5A1, MMP3)
  - Capacidade Antioxidante (SOD2, GPX1, CAT)
  - Metabolismo Energético (CPT1A, PPARG, GLUT4)
  - Sono e Cronotipo (PER2, CLOCK, ADORA2A)
- Scores por categoria (0-100)
- Interpretações detalhadas de cada gene

### 5. **Plano de Treino Personalizado**
- Periodização baseada no perfil genético
- Zonas de treino personalizadas
- Controle de carga semanal (Acute:Chronic Ratio)
- Recomendações específicas por genótipo
- Plano semanal detalhado

### 6. **Sistema de Alertas Inteligentes**
- Detecção de sobretreinamento (HRV + carga)
- Janelas ideais para treino intenso
- Lembretes de suplementação
- Alertas de qualidade de sono
- Interações medicamento-exercício
- Notificações por severidade (alta, moderada, baixa)

### 7. **Relatórios e Exportação**
- Relatório Genético Completo (28 páginas)
- Plano de Treino Mensal (12 páginas)
- Protocolo Nutricional (15 páginas)
- Relatório para Profissionais (45 páginas)
- Gerador de relatórios personalizados
- Exportação em PDF

## 🛠️ Tecnologias Utilizadas

- **React 18** + **TypeScript** - Framework e tipagem
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **React Router DOM** - Navegação
- **Zustand** - Gerenciamento de estado
- **Lucide React** - Ícones
- **Date-fns** - Manipulação de datas

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🎯 Como Usar

### 1. Criar Conta
1. Acesse a aplicação (login aparecerá por padrão)
2. Clique em "Cadastre-se"
3. Preencha todos os dados pessoais
4. Escolha sua modalidade esportiva e nível

### 2. Completar Perfil
1. Vá em **Perfil**
2. Adicione dados antropométricos
3. Defina seus objetivos

### 3. Adicionar Saúde Prévia
1. Vá em **Saúde**
2. Adicione comorbidades existentes
3. Adicione medicamentos de uso crônico
4. Revise alertas de interações

### 4. Upload Genético
1. Vá em **Genética**
2. Faça upload de qualquer arquivo (processamento é simulado)
3. Aguarde processamento (~2-3 segundos)
4. Explore seus scores e SNPs analisados

### 5. Ver Recomendações
1. Acesse **Plano de Treino** para ver periodização personalizada
2. Confira **Alertas** para monitoramento em tempo real
3. Gere **Relatórios** em PDF (simulado)

## 📊 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Layout.tsx      # Layout principal com sidebar
│   └── Autocomplete.tsx # Componente de autocomplete
├── pages/              # Páginas principais
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   ├── Health.tsx
│   ├── Genetics.tsx
│   ├── Training.tsx
│   ├── Alerts.tsx
│   └── Reports.tsx
├── store/              # Gerenciamento de estado
│   └── authStore.ts
├── data/               # Dados mockados
│   ├── healthData.ts
│   └── geneticData.ts
├── types/              # Definições TypeScript
│   └── index.ts
└── App.tsx             # Configuração de rotas
```

## 🎨 Design System

### Paleta de Cores
- **Primary**: #0066CC (Azul ciência)
- **Secondary**: #00CC66 (Verde saúde)
- **Alert**: #FF9900 (Laranja)
- **Error**: #CC0000 (Vermelho)
- **Background**: #F5F5F5 (Cinza claro)

## 📝 Notas Importantes

- **Demo Mode**: Qualquer email/senha funcionará para demonstração
- **Dados Mockados**: Perfis genéticos são gerados aleatoriamente
- **Responsivo**: Mobile-first design
- **Performance**: Build otimizado com Vite

## 📄 Licença

Este projeto é um MVP demonstrativo de tecnologia aplicada à genética esportiva.

---

**Nota**: Este é um projeto demonstrativo. Para uso médico ou esportivo real, consulte sempre profissionais qualificados da área de saúde e genética.
