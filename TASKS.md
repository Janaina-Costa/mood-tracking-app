# Mood tracker — backlog de desenvolvimento

Fonte: [mood-tracking-app (Figma)](https://www.figma.com/design/aGIqWxT3YAlMe0kO4tXljR/mood-tracking-app?node-id=151-422)  
Stack: **React + Vite + Tailwind 4**  
Breakpoints no design: **1440 (desktop) / 768 (tablet) / 375 (mobile)**

Não há tela de **loading** no arquivo. Empty, erro, hover e focus existem. Loading entra como estado inferido (submit, upload, fetch do dashboard).

---

## 0. Fundação do app

- [ ] Rotas: `/signup`, `/login`, `/onboarding`, `/` (home)
- [ ] Layout autenticado vs. auth (split illustration + form)
- [ ] Persistência local (MVP) ou API depois: usuário, logs de humor/sono
- [ ] Guard: sem conta → signup/login; sem onboarding → `/onboarding`; demais → home
- [ ] Responsive: mobile-first com `md` (768) e `lg` (1440)

---

## 1. Design tokens (`@theme` no Tailwind 4)

- [ ] Cores: indigo `#4865db`, navy `#21214d`, lavanda `#e0e6fa`, peach `#ffc97c`, coral `#ff9b99`, cream `#fff6e8`, etc.
- [ ] Tipografia: Reddit Sans (display/body), Reddit Mono (datas, tags `#Grateful`)
- [ ] Spacing, radius, shadows dos style guides
- [ ] Tokens de humor: Very Sad → Very Happy (cor + ilustração)

---

## 2. Componentes atômicos (Design System)

### `Logo`

- [ ] Ícone + “Mood tracker”
- [ ] Link para home (logado) ou landing/auth

### `Button` (states: Default, Hover, Focus, Disabled)

- [ ] Primário (indigo, full width nos forms)
- [ ] `SecondaryButton` (Upload, Cancel)
- [ ] Disabled no wizard até validar o passo

### `Input` (Default, Hover, Focus, Active, Error)

- [ ] Label, placeholder, hint, mensagem de erro
- [ ] Password com ícone de visibilidade
- [ ] Variante file/upload no onboarding

### `Avatar` (Empty / Filled)

- [ ] Iniciais ou foto
- [ ] Clique abre Profile Popover

### `Tag` (Unchecked/Checked, sm/lg, Checkbox/Radio)

- [ ] Step 2: checkbox, máx. 3
- [ ] Step 4 sono: radio (uma faixa)
- [ ] Home: tags só leitura `#Grateful`

### `MoodEmoji`

- [ ] Very Sad, Sad, Neutral, Happy, Very Happy
- [ ] Tamanhos: grande (hero), médio (selector), pequeno (chart)

### Ícones

- [ ] sleep, reflection, quote, arrows (up/down/same), cog, sign-out, close, hint, angle-down, check

### `Pattern`

- [ ] Fundo decorativo do hero autenticado

---

## 3. Componentes de layout

### `AuthLayout`

- [ ] Coluna ilustração (hidden no mobile) + coluna formulário
- [ ] Mesmo fundo em Sign Up, Log In, Onboarding

### `Navbar`

- [ ] Desktop / Tablet / Mobile
- [ ] Logo + Avatar
- [ ] Dropdown: Settings, Log out

### `ProfilePopover`

- [ ] 200px desktop/tablet, 343px mobile

### `Modal` / overlay

- [ ] Log Mood (600px) e Settings (600px / 335px mobile)
- [ ] Backdrop, close, Escape, lock scroll

---

## 4. Auth

### Página Sign Up

- [ ] Campos email + password
- [ ] CTA “Sign Up”
- [ ] Link “Already got an account? Log in.”
- [ ] **Erro:** “Invalid email format.” (e senha se o design pedir)
- [ ] Loading no botão ao submeter

### Página Log In

- [ ] Mesmo layout, copy “Welcome back!”
- [ ] Link “Haven’t got an account? Sign up.”
- [ ] Erro de credenciais (espelhar padrão do Sign Up Error)

### Página Onboarding

- [ ] Nome + upload de imagem (PNG/JPEG, max 250KB)
- [ ] Preview no Avatar
- [ ] Hover / Focus / Error (arquivo inválido / vazio)
- [ ] CTA “Start Tracking”

---

## 5. Home (dashboard)

Estados (todos em desktop / tablet / mobile):

| Estado | Quando |
| --- | --- |
| Empty | Nenhum log |
| No Mood Check-In | Tem histórico, hoje ainda não |
| Few Mood Logs | &lt; 5 check-ins (médias bloqueadas) |
| Mood Logged | Já logou hoje |
| Mood Logged × 5 humores | Paleta / quote / ícone mudam |

### `GreetingHeader`

- [ ] “Hello, {name}!”
- [ ] “How are you feeling today?”
- [ ] Data formatada (`Wednesday, April 16th, 2025`)
- [ ] Hover/Focus no CTA quando ainda não logou

### `LogMoodCta`

- [ ] Só se hoje não foi logado
- [ ] Abre o wizard

### `TodayMoodHero` (só Mood Logged)

- [ ] “I’m feeling” + label (Very Happy…)
- [ ] Ilustração grande do humor
- [ ] Quote
- [ ] Card Sleep (faixa de horas)
- [ ] Card Reflection + tags

### `AverageMoodCard`

- [ ] Com dados (≥5): ícone + label + comparação (same / increase / decrease)
- [ ] Sem dados: “Keep tracking! Log 5 check-ins…”

### `AverageSleepCard`

- [ ] Com dados: faixa + seta de tendência
- [ ] Sem dados: “Not enough data yet! Track 5 nights…”

### `MoodSleepTrendsChart`

- [ ] Eixo Y: 9+, 7–8, 5–6, 3–4, 0–2 hours
- [ ] Barras por dia (altura = sono, cor + emoji = humor)
- [ ] Labels mês/dia
- [ ] **Bar popover** no hover/click (detalhe do dia)

---

## 6. Wizard Log Mood (modal, 4 steps)

Componente: `LogMoodModal` + `Stepper`

### Step 1 — Humor

- [ ] 5 radios visuais (Very Happy → Very Sad)
- [ ] Erro: “Please select a mood before continuing.”

### Step 2 — Tags

- [ ] Até 3 tags (checkbox)
- [ ] Erro: “You can only select a maximum of 3 tags.”
- [ ] Lista: Joyful, Down, Anxious, Calm, Excited, Frustrated, Lonely, Grateful, Overwhelmed, Motivated, Irritable, Peaceful, Tired, Hopeful, Confident, Stressed, Content, Disappointed, Optimistic, Restless

### Step 3 — Reflection

- [ ] Textarea “Today, I felt…”
- [ ] Contador `0/150`

### Step 4 — Sleep

- [ ] Radios: 9+ / 7–8 / 5–6 / 3–4 / 0–2 hours
- [ ] Erro: “Please enter how many hours you slept.”
- [ ] Submit fecha o modal e atualiza a Home

### Comum ao wizard

- [ ] Continue desabilitado até o passo ser válido
- [ ] Fechar sem salvar
- [ ] Overlay da home visível atrás

---

## 7. Settings

### `SettingsModal`

- [ ] Editar nome e foto (mesmo padrão do onboarding)
- [ ] Save / close
- [ ] Variante mobile

---

## 8. Domínio / dados

- [ ] Modelo: `User { name, email, avatar }`, `MoodLog { date, mood, tags[], reflection, sleepBand }`
- [ ] 1 log por dia; reabrir hoje = editar ou bloquear (alinhar com o prototype)
- [ ] Médias: últimos 5 check-ins
- [ ] Tendência vs. bloco anterior de 5
- [ ] Quotes mapeadas por humor
- [ ] Loading: skeleton dos cards/chart na primeira carga

---

## 9. Responsivo e polish

- [ ] Auth: form full-bleed no mobile; ilustração some
- [ ] Home: hero empilha; chart scroll horizontal se precisar
- [ ] Modais 335–600px
- [ ] Estados de interação: hover/focus em CTA, inputs, tags, barras
- [ ] Acessibilidade: labels, foco visível, radio/checkbox nativos, contraste

---

## Ordem sugerida

1. Tokens + Logo, Button, Input, Avatar
2. AuthLayout + Sign Up / Log In / erros
3. Onboarding + upload
4. Navbar + popover + Settings
5. Home Empty + CTA
6. Chart + cards de média (few logs / no check-in)
7. Wizard 1–4 + erros
8. Home Mood Logged (5 paletas) + popover da barra
9. Loading inferido + passa desktop / tablet / mobile
