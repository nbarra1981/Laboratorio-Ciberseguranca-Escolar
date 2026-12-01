# 🛡️ Laboratório de Cibersegurança Escolar

**Ambiente educativo interativo dedicado à literacia digital e à cibersegurança em contexto escolar.**

Aplicação modular composta por estações de aprendizagem autónomas que transformam desafios reais do quotidiano de uma escola em experiências práticas de descoberta e prevenção — para **alunos, professores e pessoal não docente**.

🌐 **Versão online:** [ciberseguranca-escolar.abacusai.app](https://ciberseguranca-escolar.abacusai.app)

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Estações de Aprendizagem](#-estações-de-aprendizagem)
- [Tecnologias](#-tecnologias)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação e Execução Local](#-instalação-e-execução-local)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Privacidade e Dados](#-privacidade-e-dados)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 🔭 Visão Geral

O **Laboratório de Cibersegurança Escolar** é um espaço interativo de aprendizagem prática que aborda:

- Autenticação e gestão de acessos
- Engenharia social e manipulação
- Privacidade, RGPD e proteção de dados
- Segurança de equipamentos e redes
- Resposta a incidentes de segurança
- Ciber-higiene no quotidiano escolar

Cada estação funciona de forma autónoma e pode ser utilizada em sala de aula, em sessões de formação ou de forma individual. As atividades são adaptadas ao perfil do utilizador (aluno, professor ou pessoal não docente).

---

## 🧪 Estações de Aprendizagem

### Estação 1 — FlashCards: Cibersegurança nas Escolas

> **Metodologia:** Recordação ativa e repetição orientada

30 cenários práticos de cibersegurança escolar organizados em 5 domínios. Três modos de estudo:

| Modo | Descrição |
|------|----------|
| **Estudo Livre** | Navega pelas cartas sem pressão de tempo |
| **Modo Desafio** | Revisão completa com acompanhamento de progresso |
| **Desafio Rápido de 10** | Sessão curta com 10 cartas aleatórias |

**Domínios:** Autenticação e Acessos · Engenharia Social · Privacidade e Dados · Equipamentos e Redes · Informação e Incidentes

---

### Estação 2 — A Secretária do Professor

> **Metodologia:** Quadro interativo com imagem e quiz

Análise de um cenário visual — a secretária de um professor — para identificar **8 riscos de ciber-higiene** (pautas em papel, post-its com passwords, router acessível, entre outros). Inclui três modos:

| Modo | Descrição |
|------|----------|
| **Exploração** | Clica nos elementos para descobrir os riscos |
| **Desafio** | Identifica todos os riscos contra o tempo |
| **Quiz** | Questionário de 10 perguntas sobre boas práticas |

**Temas:** Ciber-higiene · Controlo de acessos · Gestão de credenciais e MFA · RGPD e proteção documental · Segurança de redes e USB

---

### Estação 3 — O Detetive Digital *(com IA)*

> **Metodologia:** Tutoria socrática com IA, voz e visão

Tutor de inteligência artificial que utiliza o método socrático: **nunca dá respostas diretas** — faz perguntas orientadoras para guiar o utilizador na descoberta.

**Lema:** *"Não te damos as respostas. Ensinamos-te a descobri-las."*

#### Funcionalidades

- 💬 **Diálogo por texto** — conversa natural em português
- 🎙️ **Voz de entrada** — ditado por voz com microfone contínuo (controlo manual ligar/desligar)
- 🔊 **Voz de saída** — respostas lidas em voz alta (pt-PT)
- 🖥️ **Partilha de ecrã** — o tutor analisa capturas de ecrã em tempo real
- 📎 **Partilha de ficheiros** — anexa imagens, PDFs ou ficheiros de texto para análise
- 📊 **Relatório de aprendizagem** — relatório final descritivo (sem notas numéricas)

#### Perfis e Modos

| Perfil | Modos disponíveis |
|--------|-------------------|
| Aluno | Exploração · Desafio · Avaliação |
| Professor | Exploração · Desafio · Avaliação |
| Pessoal não docente | Exploração · Desafio · Avaliação |

**Temas:** Pensamento crítico · Engenharia social · Análise de ecrã e indícios · Proteção de dados e RGPD · Resposta a incidentes

---

### Estação 4 — Oficina de Palavras-Passe e MFA *(em preparação)*

Experiências interativas para avaliar a robustez de frases-passe fictícias e compreender o papel da autenticação multifator.

### Estação 5 — Auditoria de Privacidade Escolar *(em preparação)*

Desafios de decisão sobre partilha de fotografias, permissões de aplicações móveis e proteção de documentos da turma.

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|----------|
| **Frontend** | React · TypeScript · Vite · Tailwind CSS |
| **IA (Estação 3)** | Google Gemini API (texto, visão e TTS) |
| **Backend** | Servidor Node.js (server.ts) para proxy de API |
| **Voz** | Web Speech API (entrada) · Gemini TTS (saída) |
| **Armazenamento** | `localStorage` (progresso, sem base de dados) |

---

## 📁 Estrutura do Projeto

```
.
├── public/
│   └── assets/              # Imagens e recursos visuais
├── src/
│   ├── components/          # Componentes partilhados (Header, Hub, Help)
│   ├── core/                # Tipos, tema e registo de estações
│   └── stations/
│       ├── flashcards/       # Estação 1 (dados, lógica, componentes)
│       ├── secretaria/       # Estação 2 (dados, lógica, componentes)
│       └── detetive/         # Estação 3 (IA, lógica, componentes)
├── server.ts                # Servidor backend (proxy Gemini API)
├── .env.example             # Modelo de variáveis de ambiente
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🚀 Instalação e Execução Local

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+ (ou [Bun](https://bun.sh/))
- Chave de API do [Google AI Studio](https://aistudio.google.com/apikey) *(necessária apenas para a Estação 3)*

### Passos

```bash
# 1. Clonar o repositório
git clone https://github.com/nbarra1981/Laboratorio-Ciberseguranca-Escolar.git
cd Laboratorio-Ciberseguranca-Escolar

# 2. Instalar dependências
bun install        # ou: npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env e adicionar a GEMINI_API_KEY

# 4. Iniciar o servidor de desenvolvimento
bun run dev        # ou: npm run dev
```

A aplicação ficará disponível em `http://localhost:5173` (Vite) com o servidor backend numa porta configurada.

> **Nota:** As Estações 1 e 2 funcionam integralmente sem chave de API. A Estação 3 (Detetive Digital) requer uma chave válida do Google Gemini.

---

## 🔑 Variáveis de Ambiente

Consulta o ficheiro `.env.example` para a lista completa. A variável principal:

| Variável | Descrição | Obrigatória |
|----------|-----------|:-----------:|
| `GEMINI_API_KEY` | Chave de API do Google Gemini para a Estação 3 | Apenas para a Estação 3 |

### Como obter a chave Gemini

1. Acede ao [Google AI Studio](https://aistudio.google.com/apikey)
2. Cria uma nova chave de API no projeto "Default Gemini Project"
3. Cola a chave no ficheiro `.env`

---

## 🔒 Privacidade e Dados

- **Sem registo de utilizadores** nem recolha de dados pessoais
- O progresso fica guardado **apenas no dispositivo** (`localStorage`)
- Funcionalidades de voz, ecrã e ficheiros são processadas **apenas durante a análise** e não ficam armazenadas permanentemente
- A aplicação utiliza **apenas dados fictícios** nos exercícios
- Compatível com computadores, portáteis, tablets e projeção em sala

---

## 👨‍🏫 Autor

**Nelson Barra**

- 🏫 Professor de Informática — Ministério da Educação, Portugal
- 🌐 [nelsonbarra.pt](https://nelsonbarra.pt/)
- 🐙 [github.com/nbarra1981](https://github.com/nbarra1981)

---

## 📄 Licença

Este projeto é disponibilizado para fins educativos. Consulta o ficheiro `LICENSE` para mais detalhes (caso aplicável).

---

> *"Não te damos as respostas. Ensinamos-te a descobri-las."* — O Detetive Digital
