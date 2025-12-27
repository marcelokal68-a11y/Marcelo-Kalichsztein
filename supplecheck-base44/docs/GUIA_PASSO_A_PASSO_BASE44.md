# 🚀 SuppleCheck - Guia Passo a Passo no Base44

## ⏱️ Tempo estimado: 3-4 horas

---

## 📋 PRÉ-REQUISITOS

Antes de começar, tenha em mãos:

- [ ] Conta no Base44 (https://base44.com)
- [ ] Chave API do OpenAI (GPT-4o) - https://platform.openai.com/api-keys
- [ ] Os arquivos CSV:
  - `products_seed.csv` (50 produtos)
  - `rules_seed.csv` (90+ regras)
- [ ] 2-3 horas sem interrupções

---

## 🎯 FASE 1: CRIAR NOVO PROJETO

### Passo 1.1: Login no Base44

1. Acesse https://base44.com
2. Faça login na sua conta
3. Clique em **"+ New Project"** (ou "+ Novo Projeto")

### Passo 1.2: Configurações Iniciais do Projeto

```
Nome do Projeto: SuppleCheck Scan
Descrição: Sistema de análise de segurança de suplementos e alimentos
Template: Start from Scratch (Começar do Zero)
```

Clique em **"Create Project"**

---

## 📊 FASE 2: CRIAR O BANCO DE DADOS (11 COLEÇÕES)

No Base44, vá para a seção **"Database"** (ou "Banco de Dados") no menu lateral.

### 📌 COLEÇÃO 1: `users`

**Observação:** Se o Base44 já criou automaticamente a coleção `users` para autenticação, pule para adicionar campos extras.

**Campos extras necessários:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| consentimento_aceito | Boolean | Required: Yes, Default: false |
| data_consentimento | DateTime | Required: No |
| aceita_notificacoes | Boolean | Required: No, Default: true |

**Como adicionar:**
1. Clique na coleção `users`
2. Clique em "+ Add Field"
3. Preencha conforme tabela acima
4. Salve cada campo

---

### 📌 COLEÇÃO 2: `profiles`

**Criar nova coleção:**

1. Clique em **"+ Add Collection"**
2. Nome: `profiles`
3. Display Field: `nome_completo`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| user_id | Relation | Related Collection: users, Type: One-to-One, Required: Yes |
| nome_completo | Text | Required: Yes |
| data_nascimento | Date | Required: No |
| peso_kg | Number | Required: No, Decimal: Yes |
| altura_cm | Number | Required: No, Decimal: No |
| whatsapp | Text | Required: No, Validation: Phone |
| created_at | DateTime | Required: Yes, Default: Now |
| updated_at | DateTime | Required: Yes, Auto-update: Yes |

**Como criar cada campo:**
1. Dentro da coleção `profiles`, clique "+ Add Field"
2. Selecione o **Tipo** correto
3. Preencha **Nome** do campo
4. Configure **opções** (Required, Default, etc.)
5. Clique "Save"

---

### 📌 COLEÇÃO 3: `user_meds` (Medicamentos do Usuário)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `user_meds`
3. Display Field: `medicamento_nome`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| profile_id | Relation | Related: profiles, Type: Many-to-One, Required: Yes |
| medicamento_nome | Text | Required: Yes (Ex: "Losartana 50mg") |
| medicamento_tag | Text | Required: Yes (Ex: "losartan") |
| posologia | Text | Required: No (Ex: "1x ao dia, manhã") |
| ativo | Boolean | Default: true |
| created_at | DateTime | Default: Now |

**⚠️ IMPORTANTE:** O campo `medicamento_tag` deve ser normalizado (sempre minúsculo, sem acentos). Isso será usado pelo motor de regras.

---

### 📌 COLEÇÃO 4: `user_conditions` (Comorbidades)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `user_conditions`
3. Display Field: `condicao_nome`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| profile_id | Relation | Related: profiles, Many-to-One, Required: Yes |
| condicao_nome | Text | Required: Yes (Ex: "Hipertensão Arterial") |
| condicao_tag | Text | Required: Yes (Ex: "hypertension") |
| controlada | Boolean | Default: false |
| observacoes | Long Text | Required: No |
| ativo | Boolean | Default: true |
| created_at | DateTime | Default: Now |

---

### 📌 COLEÇÃO 5: `user_allergies` (Alergias)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `user_allergies`
3. Display Field: `alergia_nome`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| profile_id | Relation | Related: profiles, Many-to-One, Required: Yes |
| alergia_nome | Text | Required: Yes (Ex: "Leite e Derivados") |
| alergia_tag | Text | Required: Yes (Ex: "milk") |
| severidade | Select | Options: Leve, Moderada, Grave, Anafilaxia |
| ativo | Boolean | Default: true |
| created_at | DateTime | Default: Now |

**Como criar campo Select:**
1. Tipo: "Select" ou "Dropdown"
2. Options (uma por linha):
```
Leve
Moderada
Grave
Anafilaxia
```

---

### 📌 COLEÇÃO 6: `biomarkers` (Exames Laboratoriais - Opcional no MVP)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `biomarkers`
3. Display Field: `data_exame`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| profile_id | Relation | Related: profiles, Many-to-One, Required: Yes |
| data_exame | Date | Required: Yes |
| creatinina | Number | Decimal: Yes |
| tgo_ast | Number | Decimal: Yes |
| tgp_alt | Number | Decimal: Yes |
| vitamina_d | Number | Decimal: Yes |
| ferritina | Number | Decimal: Yes |
| glicemia_jejum | Number | Decimal: Yes |
| hba1c | Number | Decimal: Yes |
| calcio | Number | Decimal: Yes |
| observacoes | Long Text | |
| created_at | DateTime | Default: Now |

**⚠️ MVP:** Você pode pular esta coleção por enquanto e adicionar depois.

---

### 📌 COLEÇÃO 7: `uploads` (Armazenamento de Arquivos)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `uploads`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| profile_id | Relation | Related: profiles, Many-to-One, Required: Yes |
| tipo | Select | Options: exame_sangue, rotulo_produto, receita_medica |
| arquivo | File | Allowed: PDF, JPG, PNG, Max Size: 10MB |
| texto_extraido | Long Text | (Resultado do OCR) |
| created_at | DateTime | Default: Now |

---

### 📌 COLEÇÃO 8: `products` ⭐ (A MAIS IMPORTANTE)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `products`
3. Display Field: `nome_comercial`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| barcode | Text | Unique: Yes, Required: No (pode não ter) |
| nome_comercial | Text | Required: Yes, Indexed: Yes |
| marca | Text | Required: No |
| tipo | Select | Options: supplement, food, otc_medicine, protein |
| categoria | Text | (Ex: "Pré-treino", "Proteínas") |
| ingredients_text | Long Text | (Texto bruto do rótulo) |
| ingredients_tags | JSON | (Array de tags: ["caffeine", "taurine"]) |
| tabela_nutricional | JSON | (Estruturado - opcional no MVP) |
| foto_produto | Image | Max Size: 5MB |
| link_compra | URL | |
| ativo | Boolean | Default: true |
| aprovado_admin | Boolean | Default: false |
| created_at | DateTime | Default: Now |
| updated_at | DateTime | Auto-update: Yes |

**Tipo Select para `tipo`:**
```
supplement
food
otc_medicine
protein
```

**⚠️ IMPORTANTE:**
- O campo `ingredients_tags` é **CRÍTICO** para o motor de regras
- Formato JSON: `["tag1", "tag2", "tag3"]`
- Tags devem ser minúsculas e padronizadas

---

### 📌 COLEÇÃO 9: `rules` ⭐⭐ (O CÉREBRO DO SISTEMA)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `rules`
3. Display Field: `nome_regra`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| regra_id | Auto-increment | Primary Key |
| nome_regra | Text | Required: Yes (Ex: "Cafeína + Hipertensão") |
| ingredient_tag | Text | Required: Yes (Ex: "caffeine") |
| med_tag | Text | Required: No (Ex: "beta_blocker") |
| condition_tag | Text | Required: No (Ex: "hypertension") |
| allergy_tag | Text | Required: No (Ex: "milk") |
| biomarker_check | Text | Required: No (Ex: "creatinina > 1.5") |
| categoria | Select | Options: medicamento, comorbidade, alergia, biomarcador, sinergia |
| severidade | Number | Required: Yes, Min: 1, Max: 3 |
| tipo_produto | Select | Options: all, supplement, food, otc_medicine |
| acao_sugerida | Text | Required: Yes |
| mensagem_alerta | Long Text | Required: Yes |
| referencias_cientificas | Long Text | |
| ativo | Boolean | Default: true |
| criado_por | Text | (Nome do admin) |
| created_at | DateTime | Default: Now |
| updated_at | DateTime | Auto-update: Yes |

**Select para `categoria`:**
```
medicamento
comorbidade
alergia
biomarcador
sinergia
```

**Select para `tipo_produto`:**
```
all
supplement
food
otc_medicine
```

**⚠️ LÓGICA DA SEVERIDADE:**
- **1** = Leve (Informativo)
- **2** = Moderada (CAUTELA - monitorar)
- **3** = Grave (EVITAR - contraindicado)

---

### 📌 COLEÇÃO 10: `analyses` (Histórico de Análises)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `analyses`
3. Display Field: `produto_nome`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| analysis_id | Auto-increment | Primary Key |
| profile_id | Relation | Related: profiles, Many-to-One, Required: Yes |
| produto_nome | Text | Required: Yes |
| produto_id | Relation | Related: products, Many-to-One, Required: No |
| veredito | Select | Options: SEGURO, CAUTELA, EVITAR |
| veredito_numero | Number | (1, 2 ou 3) |
| alerts_json | JSON | (Array de objetos com alertas) |
| total_alertas | Number | |
| report_markdown | Long Text | (Laudo gerado pela IA) |
| report_gerado | Boolean | Default: false |
| scan_type | Select | Options: barcode, manual_search, ocr_photo |
| created_at | DateTime | Default: Now |

**Select para `veredito`:**
```
SEGURO
CAUTELA
EVITAR
```

**Select para `scan_type`:**
```
barcode
manual_search
ocr_photo
```

---

### 📌 COLEÇÃO 11: `partners` (Parceiros - Opcional)

**Criar coleção:**
1. "+ Add Collection"
2. Nome: `partners`

**Campos:**

| Campo | Tipo | Configuração |
|-------|------|--------------|
| partner_id | Auto-increment | Primary Key |
| categoria | Select | Options: manipulacao, suplementos, farmacias, alimentos |
| nome | Text | Required: Yes |
| link_referencia | URL | Required: Yes |
| descricao | Text | |
| logo | Image | Max Size: 2MB |
| ativo | Boolean | Default: true |

**⚠️ MVP:** Pode pular e adicionar depois.

---

## ✅ CHECKPOINT 1: Validar Estrutura do Banco

Verifique se você criou **TODAS** as 11 coleções:

- [ ] users (com campos extras)
- [ ] profiles
- [ ] user_meds
- [ ] user_conditions
- [ ] user_allergies
- [ ] biomarkers (opcional)
- [ ] uploads
- [ ] products ⭐
- [ ] rules ⭐⭐
- [ ] analyses
- [ ] partners (opcional)

**Se sim, PARABÉNS!** 🎉 Você completou 40% do trabalho.

---

## 📥 FASE 3: IMPORTAR DADOS INICIAIS (SEED DATA)

Agora vamos popular o banco com produtos e regras.

### Passo 3.1: Importar Produtos

1. Vá para **Database → products**
2. Clique no botão **"Import"** (ou ícone de upload/import)
3. Selecione o arquivo `products_seed.csv`
4. **Mapeamento de colunas:**
   - O Base44 vai mostrar uma tela de mapeamento
   - Certifique-se de que cada coluna do CSV está mapeada para o campo correto

   ```
   CSV Column          →  Database Field
   ───────────────────────────────────────
   barcode             →  barcode
   nome_comercial      →  nome_comercial
   marca               →  marca
   tipo                →  tipo
   categoria           →  categoria
   ingredients_text    →  ingredients_text
   ingredients_tags    →  ingredients_tags
   ativo               →  ativo
   aprovado_admin      →  aprovado_admin
   ```

5. Clique em **"Import"** ou **"Confirm"**
6. Aguarde o processamento (50 registros)

**⚠️ IMPORTANTE:**
- Se o Base44 reclamar do campo `ingredients_tags` (JSON), você pode precisar ajustar manualmente depois
- Verifique se `ativo` e `aprovado_admin` foram importados como `TRUE` (boolean)

### Passo 3.2: Importar Regras

1. Vá para **Database → rules**
2. Clique em **"Import"**
3. Selecione `rules_seed.csv`
4. **Mapeamento de colunas:**

   ```
   CSV Column                →  Database Field
   ─────────────────────────────────────────────
   nome_regra                →  nome_regra
   ingredient_tag            →  ingredient_tag
   med_tag                   →  med_tag
   condition_tag             →  condition_tag
   allergy_tag               →  allergy_tag
   categoria                 →  categoria
   severidade                →  severidade
   tipo_produto              →  tipo_produto
   acao_sugerida             →  acao_sugerida
   mensagem_alerta           →  mensagem_alerta
   referencias_cientificas   →  referencias_cientificas
   ativo                     →  ativo
   ```

5. Clique em **"Import"**
6. Aguarde (90+ regras)

### Passo 3.3: Validar Importação

**Produtos:**
1. Vá em Database → products
2. Verifique se aparecem ~50 produtos
3. Clique em um produto qualquer (ex: "Whey Protein Isolado")
4. Verifique se os campos estão preenchidos corretamente
5. **CRÍTICO:** Veja se `ingredients_tags` tem o formato correto: `["whey_protein", "soy_lecithin"]`

**Regras:**
1. Vá em Database → rules
2. Verifique se aparecem ~90 regras
3. Clique em "Cafeína + Hipertensão Descontrolada"
4. Verifique:
   - ingredient_tag: "caffeine"
   - condition_tag: "hypertension"
   - severidade: 3
   - categoria: "comorbidade"
   - ativo: TRUE

**Se tudo estiver OK, continue! ✅**

---

## ✅ CHECKPOINT 2: Dados Importados

- [ ] 50 produtos importados e validados
- [ ] 90+ regras importadas e validadas
- [ ] Campos JSON formatados corretamente

Você completou **60%** do trabalho! 🚀

---

## 🎨 FASE 4: CRIAR AS PÁGINAS (INTERFACE DO APP)

Agora vamos para a parte visual. No Base44, vá para **"Pages"** (Páginas).

### 📄 Página 1: Login / Register

**Se o Base44 criou automaticamente páginas de login/register:**
- Revise e customize o design
- Adicione o logo do SuppleCheck
- Cores: Verde médico (#10B981)

**Se não criou:**
1. Clique "+ Add Page"
2. Nome: "Login"
3. Template: "Login Page" (ou criar do zero)
4. Adicione campos:
   - Email
   - Password
   - Botão "Entrar"
   - Link "Criar Conta"

**Página de Registro:**
1. "+ Add Page"
2. Nome: "Register"
3. Campos:
   - Email
   - Password
   - Confirm Password
   - **CHECKBOX:** "Li e aceito os Termos de Uso e Política de Privacidade" (OBRIGATÓRIO)
   - Botão "Criar Conta"

**⚠️ IMPORTANTE:** O checkbox de consentimento é **OBRIGATÓRIO** por questões legais.

---

### 📄 Página 2: Onboarding (Wizard de Perfil)

Esta é uma página **multi-step** (wizard).

**Criar página:**
1. "+ Add Page"
2. Nome: "Onboarding"
3. Layout: Multi-step form

**Step 1: Dados Básicos**
- Campo: Nome Completo (text)
- Campo: Data de Nascimento (date)
- Campo: WhatsApp (text, mask: phone)
- Botão: "Próximo"

**Step 2: Medicamentos**
- Texto: "Você toma algum medicamento regularmente?"
- **Repeater/List:** Para adicionar múltiplos medicamentos
  - Campo: Nome do Medicamento (text) + Autocomplete
  - Campo: Posologia (text) - Ex: "1x ao dia, manhã"
  - Botão: "+ Adicionar Medicamento"
- Botão: "Próximo" (pode pular se não tomar nenhum)

**⚠️ DICA:** Use um componente de autocomplete conectado a uma lista pré-definida de medicamentos comuns:
```
Losartana 50mg
Enalapril 20mg
Metformina 850mg
Sinvastatina 20mg
Levotiroxina 50mcg
AAS 100mg
Atenolol 25mg
Hidroclorotiazida 25mg
Omeprazol 20mg
Sertralina 50mg
```

**Step 3: Condições de Saúde**
- Texto: "Você tem alguma dessas condições?"
- **Checklist:**
  - [ ] Hipertensão Arterial
  - [ ] Diabetes Tipo 2
  - [ ] Doença Renal Crônica
  - [ ] Doença Hepática
  - [ ] Ansiedade / Depressão
  - [ ] Problemas Cardíacos
  - [ ] Problemas de Tireoide
  - [ ] Nenhuma
- Botão: "Próximo"

**Step 4: Alergias**
- Texto: "Você tem alguma alergia alimentar?"
- **Checklist:**
  - [ ] Leite e Derivados (Lactose)
  - [ ] Soja
  - [ ] Glúten
  - [ ] Frutos do Mar
  - [ ] Amendoim / Castanhas
  - [ ] Ovo
  - [ ] Nenhuma
- Botão: "Concluir Perfil"

**Ao finalizar:**
- Salvar todos os dados nas respectivas coleções
- Redirecionar para a Home (Dashboard)

---

### 📄 Página 3: Home / Dashboard

**Criar página:**
1. "+ Add Page"
2. Nome: "Home"
3. Set as Home Page (marcar como página inicial após login)

**Layout da Home:**

```
┌─────────────────────────────────────┐
│  Header                             │
│  SuppleCheck Scan   [☰ Menu]        │
├─────────────────────────────────────┤
│  Olá, [Nome do Usuário]! 👋         │
│                                     │
│  ┌─────────────────────────────┐   │
│  │   📷 ESCANEAR PRODUTO       │   │
│  │   (Botão Grande)            │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │   🔍 BUSCAR POR NOME        │   │
│  └─────────────────────────────┘   │
│                                     │
│  Últimas Análises:                  │
│  ┌─────────────────────────────┐   │
│  │ Whey Isolado                │   │
│  │ ✅ SEGURO | há 2 dias       │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Pré-treino Horus            │   │
│  │ ⚠️ CAUTELA | há 3 dias      │   │
│  └─────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│  Bottom Nav:                        │
│  [Home] [Histórico] [Perfil] [Ajuda]│
└─────────────────────────────────────┘
```

**Componentes:**

1. **Header:**
   - Logo do SuppleCheck
   - Nome do usuário (dinâmico: `{{current_user.profile.nome_completo}}`)
   - Menu hamburguer

2. **Botão "Escanear Produto":**
   - Ação: Abrir modal com 3 opções:
     - 📷 Código de Barras
     - 🔍 Buscar Manualmente
     - 📸 Foto do Rótulo
   - Ou navegar direto para página "Scan"

3. **Lista de Últimas Análises:**
   - Data Source: `analyses` filtered by `current_user.profile_id`
   - Order by: `created_at` DESC
   - Limit: 5
   - Cada item mostra:
     - Nome do produto
     - Veredito (com ícone colorido)
     - Data relativa (há X dias)
   - Clique: Abre página de detalhes da análise

4. **Bottom Navigation:**
   - Home (ativa)
   - Histórico
   - Perfil
   - Ajuda

---

### 📄 Página 4: Scan (Escanear Produto)

**Criar página:**
1. "+ Add Page"
2. Nome: "Scan"

**Layout:**

Mostrar 3 opções:

**Opção 1: Código de Barras**
- Componente: **Barcode Scanner** (se Base44 tiver nativo)
- Ação ao detectar:
  1. Buscar produto em `products` WHERE `barcode = scanned_code`
  2. Se encontrar → Ir para "Analisar"
  3. Se NÃO encontrar → Mostrar mensagem: "Produto não encontrado. Tire uma foto do rótulo?"

**Opção 2: Busca Manual**
- Componente: **Search Input** (campo de texto com busca)
- Data Source: `products`
- Search Fields: `nome_comercial`, `marca`
- Lista de resultados:
  - Nome comercial
  - Marca
  - Foto (thumbnail)
- Clique em um produto → Ir para "Analisar"

**Opção 3: Foto do Rótulo (OCR)**
- Componente: **Image Upload** ou **Camera Capture**
- Ação ao tirar foto:
  1. Upload para `uploads`
  2. Chamar IA (GPT-4o Vision) para extrair texto
  3. Salvar em `uploads.texto_extraido`
  4. Mostrar texto extraído para o usuário confirmar/editar
  5. Botão "Confirmar e Analisar"

---

### 📄 Página 5: Análise (Motor de Regras)

**⚠️ ESTA É A PÁGINA MAIS COMPLEXA!**

Quando o usuário seleciona um produto, você precisa:

1. **Criar novo registro em `analyses`:**
   ```javascript
   {
     profile_id: current_user.profile_id,
     produto_nome: selected_product.nome_comercial,
     produto_id: selected_product.id,
     scan_type: "barcode" // ou "manual_search" ou "ocr_photo"
     // veredito ainda não definido
   }
   ```

2. **Executar o Motor de Regras (Automation/Workflow):**

   **No Base44, crie uma Automation/Workflow:**

   - **Trigger:** Novo registro em `analyses` criado
   - **Condição:** `veredito IS NULL` (ainda não foi processado)

   **Steps:**

   **Step 1: Buscar perfil do usuário**
   ```
   Input: analysis.profile_id
   Output:
     - user_meds_tags = array de medicamento_tag
     - user_conditions_tags = array de condicao_tag
     - user_allergies_tags = array de alergia_tag
   ```

   **Step 2: Buscar ingredientes do produto**
   ```
   Input: analysis.produto_id
   Output:
     - product_ingredients_tags = array do JSON ingredients_tags
     - product_type = tipo (supplement, food, etc)
   ```

   **Step 3: Aplicar Regras (LOOP)**
   ```
   Query: Buscar rules WHERE ativo = TRUE

   Para cada regra:

     # 1. Verificar se ingrediente do produto está na regra
     IF regra.ingredient_tag NOT IN product_ingredients_tags:
       SKIP (pular esta regra)

     # 2. Verificar tipo de produto
     IF regra.tipo_produto != "all" AND regra.tipo_produto != product_type:
       SKIP

     # 3. Verificar categoria e match
     match = FALSE

     IF regra.categoria == "medicamento":
       IF regra.med_tag IN user_meds_tags:
         match = TRUE

     IF regra.categoria == "comorbidade":
       IF regra.condition_tag IN user_conditions_tags:
         match = TRUE

     IF regra.categoria == "alergia":
       IF regra.allergy_tag IN user_allergies_tags:
         match = TRUE

     # 4. Se houver match, adicionar alerta
     IF match == TRUE:
       alerts.push({
         categoria: regra.categoria,
         severidade: regra.severidade,
         ingrediente: regra.ingredient_tag,
         mensagem: regra.mensagem_alerta,
         acao: regra.acao_sugerida,
         regra_nome: regra.nome_regra
       })
   ```

   **Step 4: Calcular Veredito**
   ```
   IF alerts.length == 0:
     veredito = "SEGURO"
     veredito_numero = 0
   ELSE:
     max_severidade = MAX(alerts[].severidade)

     IF max_severidade == 3:
       veredito = "EVITAR"
       veredito_numero = 3
     ELSE IF max_severidade == 2:
       veredito = "CAUTELA"
       veredito_numero = 2
     ELSE:
       veredito = "SEGURO"
       veredito_numero = 1
   ```

   **Step 5: Salvar resultado**
   ```
   UPDATE analysis SET:
     veredito = veredito,
     veredito_numero = veredito_numero,
     alerts_json = JSON.stringify(alerts),
     total_alertas = alerts.length
   ```

**⚠️ IMPLEMENTAÇÃO NO BASE44:**

Se o Base44 **NÃO suportar** lógica complexa de loops/condições nativas, você tem **2 opções**:

**OPÇÃO A: Usar Custom Code (JavaScript/Node.js)**
- Muitas plataformas no-code permitem adicionar "Custom Functions"
- Você escreveria a lógica em JavaScript
- Exemplo:
```javascript
async function aplicarRegras(analysisId) {
  // Buscar dados
  const analysis = await db.analyses.findById(analysisId);
  const profile = await db.profiles.findById(analysis.profile_id);
  const product = await db.products.findById(analysis.produto_id);

  // Buscar medicamentos, condições, alergias do usuário
  const userMeds = await db.user_meds.find({ profile_id: profile.id, ativo: true });
  const userConditions = await db.user_conditions.find({ profile_id: profile.id, ativo: true });
  const userAllergies = await db.user_allergies.find({ profile_id: profile.id, ativo: true });

  // Arrays de tags
  const medTags = userMeds.map(m => m.medicamento_tag);
  const conditionTags = userConditions.map(c => c.condicao_tag);
  const allergyTags = userAllergies.map(a => a.alergia_tag);

  // Buscar todas as regras ativas
  const rules = await db.rules.find({ ativo: true });

  const alerts = [];

  // Loop nas regras
  for (const rule of rules) {
    // Verificar se ingrediente está no produto
    if (!product.ingredients_tags.includes(rule.ingredient_tag)) continue;

    // Verificar tipo de produto
    if (rule.tipo_produto !== 'all' && rule.tipo_produto !== product.tipo) continue;

    let match = false;

    // Verificar categoria
    if (rule.categoria === 'medicamento' && medTags.includes(rule.med_tag)) {
      match = true;
    } else if (rule.categoria === 'comorbidade' && conditionTags.includes(rule.condition_tag)) {
      match = true;
    } else if (rule.categoria === 'alergia' && allergyTags.includes(rule.allergy_tag)) {
      match = true;
    }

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

  // Calcular veredito
  let veredito, vereditoNumero;

  if (alerts.length === 0) {
    veredito = 'SEGURO';
    vereditoNumero = 0;
  } else {
    const maxSeveridade = Math.max(...alerts.map(a => a.severidade));
    vereditoNumero = maxSeveridade;

    if (maxSeveridade === 3) {
      veredito = 'EVITAR';
    } else if (maxSeveridade === 2) {
      veredito = 'CAUTELA';
    } else {
      veredito = 'SEGURO';
    }
  }

  // Atualizar análise
  await db.analyses.update(analysisId, {
    veredito: veredito,
    veredito_numero: vereditoNumero,
    alerts_json: alerts,
    total_alertas: alerts.length
  });

  return { veredito, alerts };
}
```

**OPÇÃO B: Usar webhook externo (Make.com ou n8n)**
- Base44 chama um webhook quando análise é criada
- Make/n8n executa a lógica
- Retorna resultado para o Base44

**Para simplificar no MVP, você pode usar OPÇÃO A se Base44 suportar, ou OPÇÃO B.**

---

### 📄 Página 6: Resultado da Análise

Após o motor de regras processar, mostre o resultado.

**Criar página:**
1. "+ Add Page"
2. Nome: "Resultado"
3. Data Source: `analyses` (filtered by ID da análise atual)

**Layout:**

```
┌──────────────────────────────────────┐
│  [←]  Resultado da Análise           │
├──────────────────────────────────────┤
│  {{produto_nome}}                    │
│  {{marca}}                           │
│  [Foto do produto]                   │
│                                      │
│  ┌────────────────────────────────┐ │
│  │                                │ │
│  │   {{SEMÁFORO_VEREDITO}}        │ │
│  │   🟢 SEGURO                    │ │
│  │   ou                           │ │
│  │   🟡 CAUTELA                   │ │
│  │   ou                           │ │
│  │   🔴 EVITAR                    │ │
│  │                                │ │
│  └────────────────────────────────┘ │
│                                      │
│  {{IF total_alertas > 0}}            │
│  ⚠️ {{total_alertas}} Alertas        │
│                                      │
│  {{FOR EACH alert IN alerts_json}}   │
│  ┌────────────────────────────────┐ │
│  │ {{alert.categoria | uppercase}}│ │
│  │ {{alert.mensagem}}             │ │
│  │ ✅ {{alert.acao}}              │ │
│  └────────────────────────────────┘ │
│  {{END FOR}}                         │
│  {{END IF}}                          │
│                                      │
│  [Gerar Laudo WhatsApp]              │
│  [Ver Onde Comprar]                  │
│  [Voltar]                            │
└──────────────────────────────────────┘
```

**Lógica de Cores:**

```javascript
IF veredito == "SEGURO":
  cor_fundo = "#D1FAE5" (verde claro)
  cor_texto = "#065F46" (verde escuro)
  icone = "✅"

ELSE IF veredito == "CAUTELA":
  cor_fundo = "#FEF3C7" (amarelo claro)
  cor_texto = "#92400E" (marrom)
  icone = "⚠️"

ELSE IF veredito == "EVITAR":
  cor_fundo = "#FEE2E2" (vermelho claro)
  cor_texto = "#991B1B" (vermelho escuro)
  icone = "🚫"
```

**Botão "Gerar Laudo WhatsApp":**
- Ação: Chamar IA (GPT-4o) para redigir o laudo
- Mostrar loading
- Após gerar, abrir modal com preview
- Opções: Copiar / Enviar WhatsApp / Salvar PDF

---

### 📄 Página 7: Histórico

**Criar página:**
1. "+ Add Page"
2. Nome: "Histórico"

**Layout:**

Lista de todas as análises do usuário:

- Data Source: `analyses` WHERE `profile_id = current_user.profile_id`
- Order by: `created_at` DESC
- Cada item:
  - Nome do produto
  - Veredito (ícone + texto)
  - Data (formatada: "15 dez 2024")
  - Clique: Abre página de Resultado

**Filtros (opcional):**
- Todos
- Apenas EVITAR
- Apenas CAUTELA
- Apenas SEGURO

---

### 📄 Página 8: Perfil do Usuário

**Criar página:**
1. "+ Add Page"
2. Nome: "Perfil"

**Seções:**

**1. Dados Pessoais:**
- Nome
- Data de Nascimento
- WhatsApp
- Botão: "Editar"

**2. Medicamentos em Uso:**
- Lista de `user_meds` WHERE `ativo = true`
- Botão: "+ Adicionar Medicamento"
- Botão: "Editar" em cada item

**3. Condições de Saúde:**
- Lista de `user_conditions` WHERE `ativo = true`
- Botão: "+ Adicionar Condição"

**4. Alergias:**
- Lista de `user_allergies` WHERE `ativo = true`
- Botão: "+ Adicionar Alergia"

**5. Privacidade:**
- Botão: "Exportar Meus Dados (JSON)"
- Botão: "Deletar Conta" (com confirmação dupla)

**6. Legal:**
- Link: "Termos de Uso"
- Link: "Política de Privacidade"
- Link: "Sobre o SuppleCheck"

---

### 📄 Página 9: Admin Panel (Restrito)

**Criar páginas de Admin:**

**9.1: Admin Dashboard**
- Métricas:
  - Total de produtos
  - Total de regras
  - Total de usuários
  - Total de análises (últimos 30 dias)

**9.2: Admin - Produtos**
- Lista de `products`
- Filtros: Aprovados / Pendentes / Todos
- CRUD completo:
  - Criar produto
  - Editar produto
  - Desativar/Ativar
  - Aprovar produto

**9.3: Admin - Regras**
- Lista de `rules`
- Filtros por severidade, categoria, ativo
- CRUD completo
- Botão: "Testar Regra" (simular aplicação)

**Controle de Acesso:**
- Adicione campo `role` em `users` (select: user, admin)
- Restringir páginas Admin para `role = admin`

---

## ✅ CHECKPOINT 3: Interface Criada

- [ ] 9 páginas criadas
- [ ] Navegação entre páginas funcionando
- [ ] Dados dinâmicos conectados às coleções
- [ ] Motor de regras implementado (automation ou custom code)

Você completou **80%** do trabalho! 🎉

---

## 🤖 FASE 5: CONFIGURAR IA (GPT-4o)

Agora vamos conectar a OpenAI para 2 funções:

### 5.1: OCR de Rótulos (Extração de Ingredientes)

**No Base44, crie uma Integration/API Connection:**

1. Vá em **Settings → Integrations** (ou similar)
2. Adicione **OpenAI API**
3. Cole sua API Key

**Criar Automation para OCR:**

- **Trigger:** Upload de foto em `uploads` com `tipo = rotulo_produto`
- **Action:** Call OpenAI GPT-4o Vision

**Prompt para OCR:**

```markdown
Analise esta foto de rótulo de suplemento/alimento e extraia APENAS a lista de ingredientes.

Retorne no formato JSON:
{
  "nome_produto": "string",
  "marca": "string",
  "ingredientes_texto": "string (lista completa de ingredientes)",
  "ingredientes_principais": ["array", "de", "ingredientes"]
}

Seja preciso. Se não conseguir ler claramente, indique "Não foi possível ler".
```

- **Save:** Resultado em `uploads.texto_extraido`

---

### 5.2: Geração de Laudo (Redação do Relatório)

**Criar Automation:**

- **Trigger:** Usuário clica em "Gerar Laudo WhatsApp" na página de Resultado
- **Input:**
  - `analysis.veredito`
  - `analysis.alerts_json`
  - `analysis.produto_nome`
  - `user.nome_completo`
  - `user_meds[]`
  - `user_conditions[]`

**Prompt para Laudo:**

```markdown
Você é um médico farmacologista especializado em medicina personalizada.

Sua tarefa é APENAS REDIGIR um laudo em Markdown para WhatsApp, baseado na análise de segurança JÁ CALCULADA pelo sistema.

**IMPORTANTE:** NÃO modifique o veredito. Apenas redija de forma humanizada e profissional.

---

# DADOS DA ANÁLISE (NÃO MODIFICAR)

**Produto:** {{produto_nome}}
**Veredito Final:** {{veredito}} ← ESTE FOI CALCULADO DETERMINISTICAMENTE
**Total de Alertas:** {{total_alertas}}

{{#if alerts_json}}
**Alertas Detectados:**
{{#each alerts_json}}
{{@index + 1}}. **{{this.categoria | uppercase}}**
   - Mensagem: {{this.mensagem}}
   - Ação: {{this.acao}}
   - Severidade: {{this.severidade}}
{{/each}}
{{/if}}

**Perfil do Paciente:**
- Nome: {{user_nome}}
- Medicamentos em uso: {{user_meds_list}}
- Condições de saúde: {{user_conditions_list}}

---

# SUA TAREFA

Redija um laudo formatado em Markdown para ser enviado no WhatsApp, seguindo EXATAMENTE este template:

---

🧬 **SuppleCheck | Análise de Segurança**

**Produto:** {{produto_nome}}
**Paciente:** {{user_nome}}
**Data:** {{data_hoje}}

---

### 🎯 Veredito Final

{{emoji_do_veredito}} **{{veredito}}**

---

### 📋 Resumo Executivo

{{#if veredito == "SEGURO"}}
[Escreva 2-3 frases tranquilizadoras explicando que o produto é compatível com o perfil de saúde do paciente e pode ser usado conforme orientação do fabricante.]
{{/if}}

{{#if veredito == "CAUTELA"}}
[Escreva 2-3 frases explicando que o produto pode ser usado, mas com cuidados específicos. Mencione brevemente os alertas e a necessidade de supervisão médica.]
{{/if}}

{{#if veredito == "EVITAR"}}
[Escreva 2-3 frases FIRMES explicando que o produto NÃO deve ser usado devido aos riscos identificados. Enfatize a importância de consultar um profissional de saúde.]
{{/if}}

---

{{#if alerts_json}}
### ⚠️ Alertas Identificados ({{total_alertas}})

{{#each alerts_json}}
**{{@index + 1}}. {{this.categoria | uppercase}}** {{emoji_severidade this.severidade}}

**Interação/Risco:** {{this.mensagem}}

**O que fazer:** {{this.acao}}

{{/each}}
---
{{/if}}

### 💊 Recomendações Finais

{{#if veredito == "SEGURO"}}
✅ Este produto pode ser usado conforme orientação do fabricante.
✅ Mantenha seu médico informado sobre todos os suplementos em uso.
✅ Monitore qualquer reação adversa e suspenda em caso de efeitos indesejados.
{{/if}}

{{#if veredito == "CAUTELA"}}
⚠️ **Use este produto APENAS com supervisão médica.**
⚠️ Siga rigorosamente as ações sugeridas nos alertas acima.
⚠️ Monitore sintomas como pressão arterial, glicemia, ou outros parâmetros relevantes.
⚠️ Informe seu médico ANTES de iniciar o uso.
{{/if}}

{{#if veredito == "EVITAR"}}
🚫 **NÃO use este produto.**
🚫 Os riscos superam os benefícios para o seu perfil de saúde atual.
🚫 Converse com seu médico sobre alternativas mais seguras.
🚫 Em caso de dúvidas, consulte um profissional de saúde qualificado.
{{/if}}

---

### ⚖️ Disclaimer Médico-Legal

*Esta análise é de caráter informativo e educacional, baseada em evidências científicas e no cruzamento de dados do seu perfil de saúde com as características do produto.*

*⚠️ NÃO substitui consulta médica, nutricional ou farmacêutica. Sempre consulte um profissional de saúde antes de iniciar, alterar ou interromper o uso de qualquer suplemento ou medicamento.*

---

**SuppleCheck Scan** | Tecnologia a serviço da sua saúde 🏥

*Dúvidas? Fale com seu médico ou envie mensagem para [suporte@supplecheck.com](mailto:suporte@supplecheck.com)*

---

**INSTRUÇÕES FINAIS:**

1. Use o emoji correto para o veredito:
   - SEGURO: ✅ 🟢
   - CAUTELA: ⚠️ 🟡
   - EVITAR: 🚫 🔴

2. Use emoji de severidade para cada alerta:
   - Severidade 1: ℹ️
   - Severidade 2: ⚠️
   - Severidade 3: 🚨

3. Seja profissional, mas humanizado. Use linguagem clara e acessível.

4. NUNCA invente informações. Use APENAS os dados fornecidos.

5. Mantenha o tom apropriado:
   - SEGURO: Tranquilizador
   - CAUTELA: Cauteloso mas esperançoso
   - EVITAR: Firme e protetor

Retorne APENAS o texto do laudo formatado em Markdown, pronto para ser copiado e enviado no WhatsApp.
```

**Save:** Resultado em `analysis.report_markdown` e marcar `report_gerado = TRUE`

---

## ✅ CHECKPOINT 4: IA Configurada

- [ ] OpenAI API Key configurada
- [ ] OCR de rótulos funcionando
- [ ] Geração de laudo funcionando
- [ ] Testes realizados

Você completou **90%** do trabalho! 🔥

---

## 📱 FASE 6: PWA E AJUSTES FINAIS

### 6.1: Configurar PWA (Progressive Web App)

No Base44:

1. Vá em **Settings → App Settings → PWA**
2. Preencha:
   - **App Name:** SuppleCheck Scan
   - **Short Name:** SuppleCheck
   - **Description:** Análise inteligente de segurança de suplementos e alimentos
   - **Theme Color:** #10B981 (verde médico)
   - **Background Color:** #FFFFFF
   - **Icon 192x192:** Upload do logo
   - **Icon 512x512:** Upload do logo (alta resolução)

3. Marque: **Enable PWA**
4. Salve

### 6.2: Adicionar Disclaimers em TODAS as Páginas

**Footer fixo (em todas as páginas):**

```
────────────────────────────────────
ℹ️ Informativo | Não substitui médico
```

**Ou componente:**
```html
<div class="disclaimer-footer">
  ⚠️ Este app é informativo e não substitui consulta médica.
</div>
```

Com CSS:
```css
.disclaimer-footer {
  position: fixed;
  bottom: 0;
  width: 100%;
  background: #FEF3C7;
  color: #92400E;
  text-align: center;
  padding: 8px;
  font-size: 12px;
  border-top: 2px solid #F59E0B;
}
```

### 6.3: Criar Páginas Legais

**Termos de Uso:**
- Criar página estática "Termos"
- Copiar texto do arquivo `textos_legais.md` (vou criar a seguir)

**Política de Privacidade:**
- Criar página estática "Privacidade"
- Copiar texto do arquivo `textos_legais.md`

**Sobre:**
- Explicar o propósito do app
- Como funciona o motor de regras
- Limitações
- Contato

---

## 🧪 FASE 7: TESTES

### 7.1: Criar Perfis de Teste

**Perfil Teste 1: Hipertenso**
- Nome: João Silva (teste)
- Medicamentos: Losartana 50mg
- Condições: Hipertensão
- Alergias: Nenhuma

**Teste:**
1. Fazer login
2. Escanear "Cafeína 210mg" (barcode: 7891234567892)
3. **Resultado Esperado:** 🔴 EVITAR (severidade 3)
4. Verificar se alerta correto aparece:
   - "Cafeína + Hipertensão Descontrolada"
   - Mensagem: "Cafeína pode aumentar significativamente a pressão arterial..."
5. Gerar laudo
6. Verificar se laudo está correto e humanizado

**Perfil Teste 2: Alérgico a Leite**
- Nome: Maria Santos (teste)
- Medicamentos: Nenhum
- Condições: Nenhuma
- Alergias: Leite (Grave)

**Teste:**
1. Buscar "Whey Protein Isolado"
2. **Resultado Esperado:** 🔴 EVITAR (severidade 3)
3. Verificar alerta de alergia

**Perfil Teste 3: Diabético**
- Nome: Pedro Costa (teste)
- Medicamentos: Metformina 850mg
- Condições: Diabetes Tipo 2
- Alergias: Nenhuma

**Teste:**
1. Escanear "Creatina Monohidratada"
2. **Resultado Esperado:** 🟢 SEGURO (sem alertas)

### 7.2: Testar Casos Extremos

- [ ] Produto sem ingredientes conhecidos → Deve dar SEGURO (sem dados suficientes)
- [ ] Usuário sem medicamentos/condições → Todos produtos SEGURO
- [ ] Múltiplos alertas no mesmo produto → Pegar o de maior severidade
- [ ] Produto inexistente → Permitir OCR
- [ ] OCR com foto ruim → Pedir para tirar novamente

---

## ✅ CHECKPOINT FINAL

- [ ] Todos os 3 perfis de teste funcionando
- [ ] Vereditos corretos
- [ ] Laudos sendo gerados
- [ ] Disclaimers visíveis
- [ ] PWA configurado
- [ ] Páginas legais criadas
- [ ] App responsivo (mobile-first)

---

## 🚀 LANÇAMENTO

### Soft Launch (Beta Fechado)

**Dia 1-7:**
- Convidar 10-15 pacientes/amigos de confiança
- Pedir feedback
- Monitorar erros

**Mensagem de convite:**

```
Olá [Nome]!

Desenvolvi um app experimental chamado SuppleCheck Scan
que analisa a segurança de suplementos baseado no seu
perfil de saúde (medicamentos, doenças, alergias).

É EXPERIMENTAL e informativo - NÃO substitui seu médico.
Use como segunda opinião.

Link: [seu-app.base44.app]

Aceita testar e me dar feedback?

Obrigado! 🙏
Dr. Marcelo
```

**Dia 8-14:**
- Ajustes com base no feedback
- Adicionar mais produtos
- Refinar regras

**Dia 15+:**
- Lançamento público (se tudo OK)
- Marketing (Instagram, LinkedIn médico)
- Considerar monetização

---

## 📞 SUPORTE E PRÓXIMOS PASSOS

### Roadmap Pós-MVP

**V1.1 (30 dias):**
- [ ] Adicionar mais 100 produtos
- [ ] Adicionar mais 50 regras
- [ ] Notificações push (lembretes)

**V1.2 (60 dias):**
- [ ] Upload de exames de sangue (PDF)
- [ ] Análise de biomarcadores
- [ ] Regras baseadas em valores laboratoriais

**V1.3 (90 dias):**
- [ ] Sugestões de manipulação
- [ ] Cronobiologia (melhor horário para tomar)
- [ ] Integração com farmácias

**V2.0 (120 dias):**
- [ ] Sistema de afiliados
- [ ] Monetização premium
- [ ] Dashboard para médicos

---

## 🎓 CONCLUSÃO

Parabéns por chegar até aqui! 🎉

Você agora tem um **guia completo** para implementar um HealthTech profissional no Base44.

**Lembre-se:**
- ✅ Motor de regras = Determinístico (sem IA)
- ✅ IA = Apenas para redação (laudo)
- ✅ Disclaimers = SEMPRE visíveis
- ✅ Dados de qualidade > Quantidade
- ✅ Segurança do paciente em PRIMEIRO lugar

**Próximo passo:**
Abra o Base44 e comece pela **FASE 2** (criar as coleções).

Boa sorte! 🚀💊

---

*Dúvidas? Revise cada fase. Este guia foi feito para ser seguido linearmente.*
