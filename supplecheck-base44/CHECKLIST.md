# ✅ CHECKLIST DE IMPLEMENTAÇÃO - SuppleCheck Scan

Imprima esta página e vá marcando conforme completa cada etapa.

---

## 📋 PRÉ-REQUISITOS

- [ ] Conta no Base44 criada
- [ ] Chave API do OpenAI obtida (https://platform.openai.com/api-keys)
- [ ] Arquivos CSV baixados (products_seed.csv e rules_seed.csv)
- [ ] Guia GUIA_PASSO_A_PASSO_BASE44.md aberto
- [ ] Tempo reservado: 3-4 horas sem interrupções

---

## 🏗️ FASE 1: PROJETO E BANCO DE DADOS

### Criar Projeto
- [ ] Login no Base44
- [ ] Novo projeto criado: "SuppleCheck Scan"
- [ ] Template: Start from Scratch

### Criar Coleções (11 no total)

- [ ] **1. users** (auth + campos extras: consentimento_aceito, data_consentimento, aceita_notificacoes)
- [ ] **2. profiles** (8 campos: user_id, nome_completo, data_nascimento, peso_kg, altura_cm, whatsapp, created_at, updated_at)
- [ ] **3. user_meds** (6 campos: profile_id, medicamento_nome, medicamento_tag, posologia, ativo, created_at)
- [ ] **4. user_conditions** (7 campos: profile_id, condicao_nome, condicao_tag, controlada, observacoes, ativo, created_at)
- [ ] **5. user_allergies** (6 campos: profile_id, alergia_nome, alergia_tag, severidade, ativo, created_at)
- [ ] **6. biomarkers** (12 campos - OPCIONAL no MVP)
- [ ] **7. uploads** (5 campos: profile_id, tipo, arquivo, texto_extraido, created_at)
- [ ] **8. products** ⭐ (14 campos: barcode, nome_comercial, marca, tipo, categoria, ingredients_text, ingredients_tags, tabela_nutricional, foto_produto, link_compra, ativo, aprovado_admin, created_at, updated_at)
- [ ] **9. rules** ⭐⭐ (16 campos: regra_id, nome_regra, ingredient_tag, med_tag, condition_tag, allergy_tag, biomarker_check, categoria, severidade, tipo_produto, acao_sugerida, mensagem_alerta, referencias_cientificas, ativo, criado_por, created_at, updated_at)
- [ ] **10. analyses** (12 campos: analysis_id, profile_id, produto_nome, produto_id, veredito, veredito_numero, alerts_json, total_alertas, report_markdown, report_gerado, scan_type, created_at)
- [ ] **11. partners** (7 campos - OPCIONAL)

### Validar Estrutura
- [ ] Todas as 11 coleções criadas (ou 9 se pulou opcionais)
- [ ] Campos obrigatórios marcados como "required"
- [ ] Relações (relations) configuradas corretamente
- [ ] Campos JSON formatados corretamente

---

## 📥 FASE 2: IMPORTAR DADOS INICIAIS

### Importar Produtos
- [ ] Abrir coleção `products` no Base44
- [ ] Clicar em "Import"
- [ ] Selecionar arquivo `products_seed.csv`
- [ ] Mapear colunas corretamente
- [ ] Importação concluída (50 produtos)
- [ ] Validar: abrir 3 produtos aleatórios e verificar campos preenchidos
- [ ] Verificar `ingredients_tags` no formato JSON: ["tag1", "tag2"]

### Importar Regras
- [ ] Abrir coleção `rules` no Base44
- [ ] Clicar em "Import"
- [ ] Selecionar arquivo `rules_seed.csv`
- [ ] Mapear colunas corretamente
- [ ] Importação concluída (90+ regras)
- [ ] Validar: abrir regra "Cafeína + Hipertensão" e verificar severidade = 3

### Validação Final de Dados
- [ ] Produtos: ~50 registros
- [ ] Regras: ~90 registros
- [ ] Nenhum erro de importação
- [ ] Campos boolean (ativo, aprovado_admin) = TRUE

---

## 🎨 FASE 3: CRIAR PÁGINAS (INTERFACE)

### Páginas de Autenticação
- [ ] Página "Login" criada (email, password, botão entrar)
- [ ] Página "Register" criada (email, password, confirm, **checkbox consentimento**)
- [ ] Checkbox de consentimento é OBRIGATÓRIO
- [ ] Fluxo de auth testado

### Onboarding (Wizard 3 steps)
- [ ] Página "Onboarding" criada (multi-step form)
- [ ] **Step 1:** Dados básicos (nome, data nascimento, whatsapp)
- [ ] **Step 2:** Medicamentos (repeater/list + autocomplete)
- [ ] **Step 3:** Condições de saúde (checklist: hipertensão, diabetes, etc.)
- [ ] **Step 4:** Alergias (checklist: leite, soja, glúten, etc.)
- [ ] Botão "Concluir" salva em todas as coleções corretas
- [ ] Redirecionamento para Home após conclusão

### Home / Dashboard
- [ ] Página "Home" criada
- [ ] Header com nome do usuário dinâmico
- [ ] Botão grande "Escanear Produto"
- [ ] Botão "Buscar por Nome"
- [ ] Lista de últimas 5 análises (data source: analyses)
- [ ] Bottom navigation (Home, Histórico, Perfil, Ajuda)

### Scan (3 modos)
- [ ] Página "Scan" criada
- [ ] **Modo 1:** Barcode Scanner configurado
- [ ] **Modo 2:** Search Input (busca em products)
- [ ] **Modo 3:** Camera/Upload de foto (OCR)
- [ ] Os 3 modos redirecionam para análise

### Motor de Regras (CRÍTICO!)
- [ ] Automation/Workflow criado: Trigger = novo registro em `analyses`
- [ ] Step 1: Buscar perfil do usuário (meds, conditions, allergies)
- [ ] Step 2: Buscar ingredientes do produto
- [ ] Step 3: Loop em todas as regras ativas
- [ ] Step 4: Aplicar lógica de match (categoria + tags)
- [ ] Step 5: Calcular veredito (maior severidade)
- [ ] Step 6: Salvar resultado em `analysis` (veredito, alerts_json, total_alertas)
- [ ] **TESTE:** Motor funcionando com 3 perfis de teste

### Resultado
- [ ] Página "Resultado" criada
- [ ] Semáforo visual (🟢 SEGURO / 🟡 CAUTELA / 🔴 EVITAR)
- [ ] Lista de alertas (se houver)
- [ ] Cada alerta mostra: categoria, mensagem, ação sugerida
- [ ] Botão "Gerar Laudo WhatsApp"
- [ ] Botão "Ver Onde Comprar" (opcional)
- [ ] Botão "Voltar"

### Histórico
- [ ] Página "Histórico" criada
- [ ] Lista todas as analyses do usuário (order by created_at DESC)
- [ ] Cada item: nome produto, veredito, data
- [ ] Clique abre página de Resultado

### Perfil
- [ ] Página "Perfil" criada
- [ ] Seção: Dados Pessoais (editável)
- [ ] Seção: Medicamentos (lista + adicionar/editar)
- [ ] Seção: Condições (lista + adicionar)
- [ ] Seção: Alergias (lista + adicionar)
- [ ] Botão "Exportar Meus Dados (JSON)"
- [ ] Botão "Deletar Conta" (com confirmação dupla)

### Admin Panel (Restrito)
- [ ] Página "Admin Dashboard" (apenas role=admin)
- [ ] Métricas: total produtos, regras, usuários, análises
- [ ] Página "Admin - Produtos" (CRUD completo)
- [ ] Página "Admin - Regras" (CRUD completo)
- [ ] Controle de acesso por role funcionando

---

## 🤖 FASE 4: CONFIGURAR IA (OpenAI GPT-4o)

### Integração OpenAI
- [ ] OpenAI API Key adicionada no Base44 (Settings → Integrations)
- [ ] Testada e validada (conexão OK)

### OCR de Rótulo
- [ ] Automation criada: Trigger = upload de foto em `uploads`
- [ ] Chama GPT-4o Vision com prompt do arquivo `PROMPTS_IA.md` (Prompt 1)
- [ ] Salva resultado em `uploads.texto_extraido`
- [ ] **TESTE:** Upload de foto de rótulo e verificar extração

### Geração de Laudo
- [ ] Automation criada: Trigger = botão "Gerar Laudo WhatsApp"
- [ ] Chama GPT-4o Text com prompt do arquivo `PROMPTS_IA.md` (Prompt 2)
- [ ] **IMPORTANTE:** Passa veredito e alertas como input (IA NÃO decide)
- [ ] Salva resultado em `analysis.report_markdown`
- [ ] Marca `report_gerado = TRUE`
- [ ] **TESTE:** Gerar laudo e verificar que veredito NÃO mudou

### Validação da IA
- [ ] OCR extraindo ingredientes corretamente
- [ ] Laudo gerado em Markdown válido
- [ ] Laudo usando veredito correto (não mudou!)
- [ ] Tom do laudo apropriado (tranquilizador/cauteloso/firme)

---

## 📱 FASE 5: PWA E AJUSTES FINAIS

### Configurar PWA
- [ ] Settings → App Settings → PWA
- [ ] Nome: SuppleCheck Scan
- [ ] Cor tema: #10B981 (verde médico)
- [ ] Ícone 192x192 uploaded
- [ ] Ícone 512x512 uploaded
- [ ] PWA habilitado

### Disclaimers (OBRIGATÓRIO!)
- [ ] Footer fixo em TODAS as páginas: "ℹ️ Informativo | Não substitui médico"
- [ ] Disclaimer completo na primeira vez que abre o app
- [ ] Disclaimer na tela de Resultado
- [ ] Textos copiados de `TEXTOS_LEGAIS.md`

### Páginas Legais
- [ ] Página "Termos de Uso" criada (copiar de TEXTOS_LEGAIS.md)
- [ ] Página "Política de Privacidade" criada (copiar de TEXTOS_LEGAIS.md)
- [ ] Página "Sobre" criada
- [ ] Links para essas páginas no footer e no Perfil

### Responsividade
- [ ] Testado em mobile (iPhone)
- [ ] Testado em mobile (Android)
- [ ] Testado em tablet
- [ ] Testado em desktop
- [ ] Layout mobile-first OK

---

## 🧪 FASE 6: TESTES OBRIGATÓRIOS

### Criar Perfis de Teste

**Perfil Teste 1: Hipertenso**
- [ ] Criar conta: joao.teste@email.com
- [ ] Medicamentos: Losartana 50mg (tag: losartan)
- [ ] Condições: Hipertensão (tag: hypertension)
- [ ] Alergias: Nenhuma

**Teste 1A: Cafeína 210mg**
- [ ] Escanear ou buscar "Cafeína 210mg"
- [ ] **Resultado esperado:** 🔴 EVITAR (severidade 3)
- [ ] Verificar alerta: "Cafeína + Hipertensão"
- [ ] Gerar laudo e verificar texto apropriado (firme, protetor)

**Teste 1B: Whey Protein**
- [ ] Buscar "Whey Protein Isolado"
- [ ] **Resultado esperado:** 🟢 SEGURO
- [ ] Nenhum alerta
- [ ] Gerar laudo e verificar texto tranquilizador

---

**Perfil Teste 2: Alérgico a Leite**
- [ ] Criar conta: maria.teste@email.com
- [ ] Medicamentos: Nenhum
- [ ] Condições: Nenhuma
- [ ] Alergias: Leite (tag: milk, severidade: Grave)

**Teste 2A: Whey Protein**
- [ ] Buscar "Whey Protein Isolado"
- [ ] **Resultado esperado:** 🔴 EVITAR (severidade 3)
- [ ] Verificar alerta de alergia
- [ ] Mensagem deve mencionar risco de anafilaxia

**Teste 2B: Proteína de Soja**
- [ ] Buscar "Proteína de Ervilha" ou similar (sem leite)
- [ ] **Resultado esperado:** 🟢 SEGURO

---

**Perfil Teste 3: Diabético**
- [ ] Criar conta: pedro.teste@email.com
- [ ] Medicamentos: Metformina 850mg (tag: metformin)
- [ ] Condições: Diabetes Tipo 2 (tag: diabetes)
- [ ] Alergias: Nenhuma

**Teste 3A: Creatina**
- [ ] Buscar "Creatina Monohidratada"
- [ ] **Resultado esperado:** 🟢 SEGURO (não há regras conflitantes)

**Teste 3B: Pré-treino com Taurina**
- [ ] Buscar "Pré-Treino" (que tenha taurina)
- [ ] **Resultado esperado:** 🟡 CAUTELA (severidade 2)
- [ ] Alerta: monitorar glicemia

---

### Validação dos Testes
- [ ] Todos os 6 testes acima passaram
- [ ] Vereditos corretos
- [ ] Alertas corretos
- [ ] Laudos gerados corretamente
- [ ] Nenhum erro no console

### Testes de Fluxo Completo
- [ ] Cadastro → Onboarding → Scan → Resultado → Laudo → Histórico (fluxo completo OK)
- [ ] Editar perfil (adicionar medicamento) → Scan novamente → Veredito muda
- [ ] Deletar conta → Confirmar exclusão → Dados removidos

### Testes de Segurança
- [ ] Tentar acessar admin sem role=admin (deve bloquear)
- [ ] Tentar editar perfil de outro usuário (deve bloquear)
- [ ] HTTPS funcionando
- [ ] Senhas criptografadas

---

## 🚀 FASE 7: LANÇAMENTO

### Pré-Lançamento
- [ ] Todos os testes passaram
- [ ] Disclaimers visíveis
- [ ] Textos legais publicados
- [ ] PWA funcionando
- [ ] Performance OK (carrega em <3 segundos)

### Soft Launch (Beta Fechado)
- [ ] Convidar 10-15 pessoas de confiança
- [ ] Enviar mensagem de convite (template em TEXTOS_LEGAIS.md)
- [ ] Criar canal de feedback (WhatsApp group ou Google Forms)
- [ ] Monitorar uso por 7 dias

### Coletar Feedback (Semana 1)
- [ ] Perguntar: "Foi fácil de usar?"
- [ ] Perguntar: "Os resultados fizeram sentido?"
- [ ] Perguntar: "Algum erro ou bug?"
- [ ] Perguntar: "Mostraria ao seu médico?"
- [ ] Documentar sugestões de melhoria

### Ajustes Pós-Beta
- [ ] Corrigir bugs identificados
- [ ] Ajustar textos confusos
- [ ] Adicionar produtos/regras solicitados
- [ ] Melhorar UX baseado no feedback

### Lançamento Público (Opcional)
- [ ] Website/landing page
- [ ] Redes sociais (Instagram, LinkedIn)
- [ ] Marketing médico (grupos de médicos, nutricionistas)
- [ ] App Stores (se converter para nativo)

---

## 📊 MÉTRICAS A MONITORAR

### Semana 1
- [ ] Quantos usuários cadastraram?
- [ ] Taxa de conclusão do onboarding (%)
- [ ] Quantas análises foram feitas?
- [ ] Distribuição de vereditos (% SEGURO / CAUTELA / EVITAR)
- [ ] Produtos mais escaneados
- [ ] Produtos não encontrados (para priorizar adição)

### Semana 2-4
- [ ] Usuários ativos (voltaram a usar?)
- [ ] Quantos laudos foram gerados?
- [ ] Taxa de erro (se houver)
- [ ] Feedback qualitativo (positivo/negativo)

---

## ✅ CHECKLIST FINAL (Antes de Considerar "Pronto")

### Funcional
- [ ] Todas as 9 páginas principais funcionando
- [ ] Motor de regras aplicando corretamente
- [ ] IA gerando laudos (sem mudar veredito)
- [ ] Histórico salvando
- [ ] Perfil editável
- [ ] Exportar/Deletar dados funcionando

### Legal
- [ ] Termos de Uso publicados e acessíveis
- [ ] Política de Privacidade publicada
- [ ] Disclaimers em TODAS as páginas
- [ ] Checkbox de consentimento obrigatório
- [ ] DPO designado (ou você mesmo)
- [ ] Contato do DPO publicado

### Segurança
- [ ] HTTPS ativo
- [ ] Dados criptografados
- [ ] Controle de acesso por role
- [ ] Logs de auditoria (opcional mas recomendado)
- [ ] Backups configurados

### UX/UI
- [ ] Design limpo e profissional
- [ ] Cores consistentes (verde médico #10B981)
- [ ] Navegação intuitiva
- [ ] Feedback visual de loading
- [ ] Mensagens de erro claras
- [ ] Mobile-first (responsivo)

### Performance
- [ ] App carrega em <3 segundos
- [ ] Análise processa em <5 segundos
- [ ] Imagens otimizadas
- [ ] Nenhum erro no console

---

## 🎉 PARABÉNS!

Se você chegou até aqui e marcou TODOS os checkboxes, você tem um HealthTech profissional e funcional!

**Próximos passos:**
1. Use você mesmo por 7 dias
2. Convide beta testers
3. Colete feedback
4. Itere e melhore
5. Considere lançamento público

**Lembre-se:**
- Este é um MVP. Haverá bugs. Documente e corrija.
- Ouça os usuários. Eles vão te surpreender com casos que você não pensou.
- Adicione produtos e regras constantemente.
- Seja transparente sobre limitações.
- NUNCA prometa cura ou diagnóstico.

---

**Data de Início:** ___/___/______
**Data de Conclusão:** ___/___/______
**Tempo Total:** ______ horas

**Desenvolvido com dedicação para a segurança do paciente.** 💊🧬

---

*Imprima esta página e cole na parede. É extremamente satisfatório ir riscando cada item!*
