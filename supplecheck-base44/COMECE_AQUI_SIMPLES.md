# 🚀 COMECE AQUI - Guia Para Leigos (Base44)

**Não se preocupe! Vou te guiar passo a passo, como se estivéssemos lado a lado.**

---

## ⏱️ ANTES DE COMEÇAR

**Tempo necessário:** 30 minutos (apenas a primeira parte hoje)

**O que você precisa:**
1. Computador (de preferência)
2. Conta no Base44 (vou te ajudar a criar)
3. Paciência 😊

**NÃO precisa saber programar!** O Base44 é "arrasta e solta".

---

## 📍 PASSO 1: CRIAR CONTA NO BASE44

### 1.1 Abrir o navegador

1. Abra o **Google Chrome** (ou seu navegador favorito)
2. Digite na barra de endereço: `base44.com`
3. Aperte ENTER

### 1.2 Criar conta

Na página que abrir:

1. Procure o botão **"Sign Up"** ou **"Criar Conta"** (geralmente no canto superior direito)
2. Clique nele
3. Preencha:
   - **E-mail:** seu_email@gmail.com
   - **Senha:** Crie uma senha forte (ex: SuppleCheck2024!)
   - **Nome:** Seu nome
4. Clique em **"Create Account"** ou **"Criar Conta"**
5. Vá no seu e-mail e clique no link de confirmação
6. Volte para o Base44

✅ **Checkpoint:** Você está logado no Base44? Deve aparecer um dashboard/painel.

---

## 📍 PASSO 2: CRIAR SEU PRIMEIRO PROJETO

Agora que você está logado:

### 2.1 Criar novo projeto

1. Procure um botão grande escrito **"+ New Project"** ou **"+ Novo Projeto"**
2. Clique nele
3. Uma janela vai abrir. Preencha:
   - **Nome do Projeto:** `SuppleCheck Scan`
   - **Descrição (opcional):** `App de análise de suplementos`
4. Procure a opção **"Start from Scratch"** ou **"Começar do Zero"**
5. Clique nela
6. Clique em **"Create"** ou **"Criar"**

✅ **Checkpoint:** Você deve ver uma tela com menu lateral (Database, Pages, Settings, etc.)

---

## 📍 PASSO 3: CRIAR A PRIMEIRA TABELA (COLEÇÃO)

Vamos criar o banco de dados. No Base44, elas são chamadas de **"Collections"** (Coleções).

### 3.1 Ir para Database

1. No menu lateral esquerdo, procure **"Database"** (ícone de cilindro/tabela)
2. Clique em **"Database"**

### 3.2 Criar coleção "profiles"

1. Você vai ver um botão **"+ Add Collection"** ou **"+ Nova Coleção"**
2. Clique nele
3. Uma janela vai abrir. Preencha:
   - **Collection Name:** `profiles`
   - **Display Field:** (deixe em branco por enquanto)
4. Clique em **"Create"** ou **"Salvar"**

✅ **Checkpoint:** Você deve ver a coleção "profiles" aparecer na lista à esquerda.

---

## 📍 PASSO 4: ADICIONAR CAMPOS NA TABELA "profiles"

Agora vamos adicionar as colunas (campos) nesta tabela.

### 4.1 Abrir a coleção

1. Clique em **"profiles"** (que você acabou de criar)
2. Você vai ver uma tela vazia com um botão **"+ Add Field"** ou **"+ Adicionar Campo"**

### 4.2 Adicionar campo "nome_completo"

1. Clique em **"+ Add Field"**
2. Uma janela vai abrir. Preencha:
   - **Field Name:** `nome_completo`
   - **Field Type:** Procure e selecione **"Text"** (Texto)
   - **Required:** Marque a caixinha ☑ (obrigatório)
3. Clique em **"Save"** ou **"Salvar"**

✅ **Você acabou de criar seu primeiro campo!** 🎉

### 4.3 Adicionar campo "whatsapp"

Vamos adicionar mais um:

1. Clique em **"+ Add Field"** novamente
2. Preencha:
   - **Field Name:** `whatsapp`
   - **Field Type:** **"Text"**
   - **Required:** Deixe desmarcado (não obrigatório)
3. Clique em **"Save"**

### 4.4 Adicionar campo "data_nascimento"

1. Clique em **"+ Add Field"**
2. Preencha:
   - **Field Name:** `data_nascimento`
   - **Field Type:** Procure **"Date"** (Data)
   - **Required:** Deixe desmarcado
3. Clique em **"Save"**

✅ **Checkpoint:** Agora você tem 3 campos em "profiles": nome_completo, whatsapp, data_nascimento

---

## 📍 PASSO 5: CRIAR MAIS UMA TABELA - "products"

Esta vai ser a tabela dos produtos (suplementos).

### 5.1 Criar a coleção

1. Volte para a lista de coleções (clique em "Database" no menu)
2. Clique em **"+ Add Collection"**
3. Preencha:
   - **Collection Name:** `products`
4. Clique em **"Create"**

### 5.2 Adicionar campos em "products"

Agora clique em **"products"** e vamos adicionar campos:

**Campo 1: nome_comercial**
1. **"+ Add Field"**
2. Field Name: `nome_comercial`
3. Field Type: **"Text"**
4. Required: ☑ Sim
5. Save

**Campo 2: marca**
1. **"+ Add Field"**
2. Field Name: `marca`
3. Field Type: **"Text"**
4. Required: ☐ Não
5. Save

**Campo 3: tipo**
1. **"+ Add Field"**
2. Field Name: `tipo`
3. Field Type: **"Select"** ou **"Dropdown"**
4. Opções (adicione uma por linha):
   ```
   supplement
   food
   ```
5. Save

**Campo 4: ingredients_tags**
1. **"+ Add Field"**
2. Field Name: `ingredients_tags`
3. Field Type: **"JSON"** (se tiver) ou **"Long Text"**
4. Save

✅ **Checkpoint:** Tabela "products" tem 4 campos agora.

---

## 📍 PASSO 6: IMPORTAR OS PRODUTOS (CSV)

Agora vamos adicionar 50 produtos de uma vez usando o arquivo CSV que criei para você.

### 6.1 Encontrar o arquivo CSV

1. Abra o **Explorador de Arquivos** (Windows) ou **Finder** (Mac)
2. Navegue até: `Marcelo-Kalichsztein` → `supplecheck-base44` → `csv`
3. Você deve ver o arquivo: **`products_seed.csv`**

### 6.2 Importar no Base44

1. No Base44, certifique-se de que está na coleção **"products"**
2. Procure um botão **"Import"** ou **"Importar"** (ícone de upload ⬆️)
3. Clique nele
4. Selecione o arquivo **`products_seed.csv`**
5. O Base44 vai mostrar uma tela de mapeamento (match columns)

### 6.3 Mapear as colunas

O Base44 vai perguntar: "Qual coluna do CSV corresponde a qual campo?"

Verifique se está assim:

```
CSV: barcode           →  Database: barcode
CSV: nome_comercial    →  Database: nome_comercial
CSV: marca             →  Database: marca
CSV: tipo              →  Database: tipo
CSV: ingredients_tags  →  Database: ingredients_tags
```

6. Se estiver tudo certo, clique em **"Import"** ou **"Confirmar"**
7. Aguarde alguns segundos...

✅ **Checkpoint:** Você deve ver ~50 produtos na lista!

---

## 📍 PASSO 7: VER OS PRODUTOS IMPORTADOS

1. Na coleção "products", clique na aba **"Data"** ou **"Registros"**
2. Você deve ver uma tabela com os produtos:
   - Whey Protein Isolado
   - Creatina Monohidratada
   - Cafeína 210mg
   - ... e mais ~47 produtos

**Parabéns!** 🎉 Você acabou de importar um banco de dados completo!

---

## 🛑 PARE AQUI POR HOJE

**Você completou os primeiros passos!**

Isso que você fez já é MUITA coisa:
✅ Criou conta no Base44
✅ Criou um projeto
✅ Criou 2 tabelas (coleções)
✅ Adicionou campos
✅ Importou 50 produtos

---

## ❓ ESTÁ COM DÚVIDA EM ALGUM PASSO?

**Me diga exatamente onde travou:**

- "Não encontrei o botão X"
- "Não sei onde está o menu Y"
- "O que é Z?"

Vou te ajudar! 🙂

---

## 📅 PRÓXIMOS PASSOS (PARA OUTRA HORA)

Quando você estiver pronto para continuar:

1. Importar as **regras** (csv/rules_seed.csv)
2. Criar as outras tabelas
3. Criar a primeira página (tela)
4. Conectar com a IA do ChatGPT

**Mas relaxe. Um passo de cada vez.** ☕

---

## 💡 DICA

O Base44 tem tutoriais em vídeo. Procure no YouTube:
- "Base44 tutorial"
- "Como criar app no Base44"

Assistir 1-2 vídeos de 10 minutos pode te ajudar MUITO a entender a interface.

---

**Me avise quando terminar os 7 passos acima e eu te guio para o próximo!** 🚀
