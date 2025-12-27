# 🧬 SuppleCheck Scan - Implementação Base44

Sistema completo de análise de segurança de suplementos e alimentos baseado em motor de regras determinístico.

---

## 📁 Estrutura do Projeto

```
supplecheck-base44/
├── csv/
│   ├── products_seed.csv       # 50 produtos iniciais para importar
│   └── rules_seed.csv          # 90+ regras de segurança farmacológica
├── docs/
│   ├── GUIA_PASSO_A_PASSO_BASE44.md  # 📘 COMECE AQUI! Guia completo
│   ├── PROMPTS_IA.md                  # Prompts prontos para OpenAI
│   └── TEXTOS_LEGAIS.md               # Termos, Privacidade, Disclaimers
└── README.md                          # Este arquivo
```

---

## 🚀 COMO COMEÇAR

### 1️⃣ Leia o Guia Principal

Abra o arquivo **`docs/GUIA_PASSO_A_PASSO_BASE44.md`** e siga passo a passo.

Este guia contém:
- ✅ Instruções detalhadas de criação das 11 coleções no Base44
- ✅ Como importar os CSVs de produtos e regras
- ✅ Passo a passo de criação das páginas (interface)
- ✅ Como implementar o motor de regras determinístico
- ✅ Configuração da IA (OpenAI GPT-4o)
- ✅ Testes obrigatórios
- ✅ Checklist de lançamento

**Tempo estimado:** 3-4 horas

---

## 📊 O Que Você Vai Construir

### Arquitetura do Sistema

```
┌────────────────────────────────────────────────────────────┐
│                    USUÁRIO (Mobile PWA)                     │
└────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────────┐
│                   INTERFACE (Base44)                        │
│  • Onboarding/Perfil  • Scan  • Resultado  • Histórico     │
└────────────────────────────────────────────────────────────┘
                            │
          ┌─────────────────┴─────────────────┐
          ▼                                   ▼
┌─────────────────────────┐     ┌─────────────────────────────┐
│  MOTOR DE REGRAS        │     │  IA (GPT-4o)                │
│  (Determinístico)       │     │  (Apenas Redação)           │
│                         │     │                             │
│  • Cruza ingredientes   │     │  • OCR de rótulos           │
│  • Aplica 90+ regras    │     │  • Geração de laudos        │
│  • Calcula veredito     │     │  • Texto humanizado         │
│  • Gera alertas         │     │                             │
│                         │     │  ⚠️ NÃO decide segurança    │
│  ✅ Decide segurança    │     │                             │
└─────────────────────────┘     └─────────────────────────────┘
          │                                   │
          └─────────────────┬─────────────────┘
                            ▼
┌────────────────────────────────────────────────────────────┐
│                  BANCO DE DADOS (Base44)                    │
│                                                             │
│  • users           • products ⭐    • analyses              │
│  • profiles        • rules ⭐⭐     • partners              │
│  • user_meds       • uploads                               │
│  • user_conditions • biomarkers                            │
│  • user_allergies                                          │
└────────────────────────────────────────────────────────────┘
```

### Princípio Fundamental

```
┌─────────────────────────────────────────────────────────┐
│  VEREDITO (SEGURO/CAUTELA/EVITAR) = MOTOR DE REGRAS    │
│                                                         │
│  LAUDO (Texto em Markdown) = IA                         │
└─────────────────────────────────────────────────────────┘
```

**Por quê?**
- **Segurança:** Decisões críticas não podem depender de IA não-determinística
- **Auditabilidade:** Cada alerta tem rastreabilidade para uma regra específica
- **Confiabilidade:** Mesma entrada = mesma saída (reprodutível)
- **Regulatório:** Conformidade com boas práticas de HealthTech

---

## 📦 Arquivos Prontos para Usar

### 1. CSVs de Seed Data

**`csv/products_seed.csv`** - 50 Produtos
- Whey Protein (isolado, concentrado, caseína)
- Creatina, BCAA, Glutamina
- Vitaminas (D, B12, C, E, Complexo B)
- Minerais (Magnésio, Zinco, Ferro, Cálcio)
- Estimulantes (Cafeína, Pré-treinos)
- Adaptógenos (Ashwagandha, Rhodiola)
- Fitoterápicos (Ginkgo, Valeriana, Erva de São João)
- Omega 3, Probióticos, Colágeno

**`csv/rules_seed.csv`** - 90+ Regras Críticas
- Cafeína + Hipertensão (severidade 3)
- Whey + Alergia Leite (severidade 3)
- Omega 3 + Anticoagulantes (severidade 2-3)
- Erva de São João + Antidepressivos (severidade 3 - síndrome serotoninérgica)
- Creatina + Insuficiência Renal (severidade 3)
- Vitamina K + Warfarina (severidade 3)
- Cálcio/Ferro + Levotiroxina (severidade 2)
- E 80+ outras interações documentadas com PubMed

### 2. Prompts de IA

**`docs/PROMPTS_IA.md`** contém 4 prompts prontos:

1. **OCR de Rótulo** (GPT-4o Vision)
   - Extrai ingredientes de fotos
   - Retorna JSON estruturado
   - Identifica alérgenos

2. **Geração de Laudo** (GPT-4o Text)
   - Redige texto humanizado
   - Mantém veredito original
   - Tom apropriado (tranquilizador/cauteloso/firme)
   - Formato WhatsApp-friendly

3. **Normalização de Tags** (Opcional)
   - Converte texto livre em tags padronizadas
   - Ex: "Proteína do Soro do Leite" → "whey_protein"

4. **Sugestão de Manipulação** (Futuro - V2)
   - Fórmulas magistrais personalizadas

### 3. Textos Legais

**`docs/TEXTOS_LEGAIS.md`** contém:

- ⚖️ **Termos de Uso** completos (LGPD compliant)
- 🔒 **Política de Privacidade** detalhada
- ⚠️ **Disclaimers** (curto, médio, completo)
- 📧 **E-mails transacionais** (boas-vindas, exclusão)
- 📱 **Notificações push** (templates)
- ✅ **Checklist legal** para lançamento

**Todos os textos estão prontos para copiar e colar no Base44.**

---

## 🎯 Funcionalidades do MVP

### Para o Usuário Final

✅ **Onboarding Completo**
- Cadastro com consentimento (LGPD)
- Wizard de perfil de saúde (3 steps)
- Medicamentos, condições, alergias

✅ **Análise de Produtos (3 modos)**
- 📷 Scan de código de barras
- 🔍 Busca manual por nome
- 📸 OCR de foto do rótulo

✅ **Resultado com Semáforo**
- 🟢 SEGURO (sem alertas ou severidade 1)
- 🟡 CAUTELA (severidade 2)
- 🔴 EVITAR (severidade 3)

✅ **Alertas Detalhados**
- Por categoria (medicamento, comorbidade, alergia)
- Mensagem clara do risco
- Ação sugerida específica
- Referências científicas

✅ **Laudo para WhatsApp**
- Gerado por IA (GPT-4o)
- Formato Markdown otimizado
- Copiar ou compartilhar direto
- Opcional: Salvar PDF

✅ **Histórico de Análises**
- Todas as análises passadas
- Filtros por veredito
- Re-visualizar laudos

✅ **Gestão de Perfil**
- Editar medicamentos/condições
- Adicionar alergias
- Exportar dados (JSON)
- Deletar conta

### Para o Admin

✅ **Dashboard de Métricas**
- Total de produtos, regras, usuários
- Análises nos últimos 30 dias
- Distribuição de vereditos

✅ **CRUD de Produtos**
- Adicionar produtos manualmente
- Editar ingredientes e tags
- Aprovar/desativar produtos
- Upload de foto

✅ **CRUD de Regras**
- Criar novas regras de segurança
- Editar severidade e mensagens
- Ativar/desativar regras
- Testar regras (simulação)

---

## 🔬 Como o Motor de Regras Funciona

### Pseudocódigo

```javascript
function analisarProduto(produto, perfil) {

  // 1. Buscar dados do usuário
  const userMedsTags = perfil.medicamentos.map(m => m.tag);
  const userConditionsTags = perfil.condicoes.map(c => c.tag);
  const userAllergiesTags = perfil.alergias.map(a => a.tag);

  // 2. Buscar ingredientes do produto
  const produtoTags = produto.ingredients_tags; // ["caffeine", "taurine"]

  // 3. Buscar TODAS as regras ativas
  const rules = database.rules.find({ ativo: true });

  const alerts = [];

  // 4. Loop em cada regra
  for (const rule of rules) {

    // Verificar se ingrediente da regra está no produto
    if (!produtoTags.includes(rule.ingredient_tag)) continue;

    // Verificar tipo de produto
    if (rule.tipo_produto !== 'all' && rule.tipo_produto !== produto.tipo) continue;

    let match = false;

    // Verificar categoria
    switch (rule.categoria) {
      case 'medicamento':
        if (userMedsTags.includes(rule.med_tag)) match = true;
        break;

      case 'comorbidade':
        if (userConditionsTags.includes(rule.condition_tag)) match = true;
        break;

      case 'alergia':
        if (userAllergiesTags.includes(rule.allergy_tag)) match = true;
        break;

      case 'biomarcador':
        // Exemplo: "creatinina > 1.5"
        if (checkBiomarker(rule.biomarker_check, perfil.biomarcadores)) match = true;
        break;
    }

    // Se houve match, adicionar alerta
    if (match) {
      alerts.push({
        categoria: rule.categoria,
        severidade: rule.severidade,
        ingrediente: rule.ingredient_tag,
        mensagem: rule.mensagem_alerta,
        acao: rule.acao_sugerida,
        regra_nome: rule.nome_regra
      });
    }
  }

  // 5. Calcular veredito (maior severidade)
  if (alerts.length === 0) {
    return { veredito: 'SEGURO', veredito_numero: 0, alerts: [] };
  }

  const maxSeveridade = Math.max(...alerts.map(a => a.severidade));

  let veredito;
  if (maxSeveridade === 3) veredito = 'EVITAR';
  else if (maxSeveridade === 2) veredito = 'CAUTELA';
  else veredito = 'SEGURO';

  return {
    veredito,
    veredito_numero: maxSeveridade,
    alerts,
    total_alertas: alerts.length
  };
}
```

### Exemplo Real

**Cenário:**
- **Usuário:** Hipertenso, toma Losartana 50mg
- **Produto:** Pré-treino Horus (ingredientes: `["caffeine", "beta_alanine", "citrulline", "taurine"]`)

**Processamento:**

```
1. userConditionsTags = ["hypertension"]
2. produtoTags = ["caffeine", "beta_alanine", "citrulline", "taurine"]

3. Regra encontrada:
   - ingredient_tag: "caffeine"
   - condition_tag: "hypertension"
   - categoria: "comorbidade"
   - severidade: 3
   - mensagem: "Cafeína pode aumentar significativamente a pressão arterial..."

4. MATCH! (caffeine está no produto E hypertension está no perfil)

5. alerts = [{
     categoria: "comorbidade",
     severidade: 3,
     ingrediente: "caffeine",
     mensagem: "Cafeína pode aumentar significativamente...",
     acao: "Evitar completamente"
   }]

6. maxSeveridade = 3
   veredito = "EVITAR"
```

---

## 🧪 Testes Obrigatórios

Antes de lançar, teste estes 3 perfis:

### Perfil 1: Hipertenso
- Medicamentos: Losartana 50mg
- Condições: Hipertensão
- Produto: Cafeína 210mg
- **Esperado:** 🔴 EVITAR (severidade 3)

### Perfil 2: Alérgico a Leite
- Alergias: Leite (Grave)
- Produto: Whey Protein Isolado
- **Esperado:** 🔴 EVITAR (severidade 3)

### Perfil 3: Diabético
- Medicamentos: Metformina 850mg
- Condições: Diabetes Tipo 2
- Produto: Creatina Monohidratada
- **Esperado:** 🟢 SEGURO (sem interações)

---

## 📈 Roadmap Pós-MVP

### V1.1 (30 dias)
- [ ] +100 produtos
- [ ] +50 regras
- [ ] Notificações push

### V1.2 (60 dias)
- [ ] Upload de exames (PDF OCR)
- [ ] Regras baseadas em biomarcadores
- [ ] Análise de função renal/hepática

### V1.3 (90 dias)
- [ ] Sugestões de manipulação
- [ ] Cronobiologia (melhor horário)
- [ ] Integração com farmácias

### V2.0 (120 dias)
- [ ] Sistema de afiliados
- [ ] Plano Premium
- [ ] Dashboard para médicos

---

## 💰 Monetização (Futuro)

### Modelo Freemium

**Gratuito:**
- ✅ Análise ilimitada de produtos
- ✅ Perfil de saúde completo
- ✅ Histórico básico

**Premium (R$ 19,90/mês):**
- ✅ Upload de exames com análise automática
- ✅ Notificações de horários personalizadas
- ✅ Sugestões de manipulação
- ✅ Suporte prioritário
- ✅ Sem anúncios

**Parceria:**
- Afiliação ética com farmácias de manipulação
- Comissão de 5-10% em produtos seguros recomendados
- Transparência total com o usuário

---

## 📞 Suporte

### Durante a Implementação

Se tiver dúvidas ao seguir o guia:

1. **Revise o passo correspondente** no `GUIA_PASSO_A_PASSO_BASE44.md`
2. **Verifique os CSVs** - certifique-se de que foram importados corretamente
3. **Teste o motor de regras** com os 3 perfis de teste
4. **Valide os prompts de IA** - a IA não pode mudar o veredito

### Após o Lançamento

- Issues no GitHub: [criar repositório]
- E-mail: suporte@supplecheck.com
- Comunidade: [Discord/Slack]

---

## ⚖️ Considerações Legais

**IMPORTANTE:**

Este sistema lida com **dados sensíveis de saúde**. Antes de lançar:

- [ ] Revise os textos legais com um advogado especializado em Direito Digital
- [ ] Implemente TODOS os disclaimers obrigatórios
- [ ] Garanta conformidade com LGPD/GDPR
- [ ] Configure certificado SSL (HTTPS)
- [ ] Tenha um DPO (Encarregado de Proteção de Dados) designado
- [ ] Mantenha logs de auditoria de acessos a dados
- [ ] Tenha um plano de resposta a incidentes

**Este app é informativo. Nunca prometa:**
- Diagnósticos
- Cura de doenças
- Substituição de profissionais de saúde
- Eficácia terapêutica garantida

---

## 🎓 Créditos e Referências

### Base de Conhecimento

As regras foram compiladas de:
- PubMed (literatura científica)
- FDA (Food and Drug Administration)
- ANVISA (Agência Nacional de Vigilância Sanitária)
- Diretrizes de sociedades médicas (SBC, SBD, SBN)
- UpToDate, Micromedex, Drugs.com

### Tecnologias

- **Base44:** Plataforma no-code/low-code
- **OpenAI GPT-4o:** IA para OCR e redação
- **Make/n8n (opcional):** Automação de workflows

---

## 🚀 Próximo Passo

**Abra agora:**

```
docs/GUIA_PASSO_A_PASSO_BASE44.md
```

E comece pela **FASE 1: CRIAR NOVO PROJETO**

Tempo estimado: **3-4 horas** do início ao fim.

Boa implementação! 💊🧬

---

**Desenvolvido com dedicação para a segurança do paciente.**

*Se este projeto ajudou você, considere contribuir com feedback, relatos de casos ou novas regras de segurança.*
