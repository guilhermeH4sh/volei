# 🏐 SpikeClub — App de Gestão Comunitária de Vôlei

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-production-00A859.svg)
![Architecture](https://img.shields.io/badge/architecture-Mobile--First-0054A6.svg)
![Design System](https://img.shields.io/badge/Design%20System-Schaeffler%2FZF%20Light%20Mode-0F172A.svg)

**SpikeClub** é uma aplicação mobile híbrida (Gamificação + Gestão Administrativa + Rede Social Leve) focada na gestão de times e rachões de vôlei amador. O produto combina engajamento contínuo por meio de rankings pontuados e confirmação rápida de presenças em 1 toque, com isolamento total para administração de partidas.

---

## 🛠️ Tecnologias & Arquitetura

- **Core**: HTML5 Semântico & JavaScript (ES6+ Modular)
- **Estilização**: Vanilla CSS3 com tokens de Design System baseados no padrão corporativo de alta precisão **ZF / Schaeffler**.
- **Direção Visual (Regra 60-30-10)**:
  - **60% Dominante**: Fundo e superfícies claras (`#F8FAFC`, `#FFFFFF`)
  - **30% Secundária**: Tipografia Navy/Slate de alta legibilidade (`#0F172A`, `#64748B`, bordas `#E2E8F0`)
  - **10% Accent**: Verde Schaeffler (`#00A859` - Ações/Presença) & Azul ZF (`#0054A6` - Badges/Links) + Dourado Pódio (`#D97706`)

---

## 📱 Estrutura das 5 Telas Mobile

| Tela | Nome | Funcionalidades Principais |
| :--- | :--- | :--- |
| **Tela 1** | **Home (Feed + Ranking)** | Pódio horizontal top 3, card de próxima sessão com CTA de presença, feed de posts e botão flutuante (FAB) para novos posts. |
| **Tela 2** | **Ranking Completo** | Pódio 3D com destaque visual no 1º lugar, lista vertical com posições em quadra e destaque especial na linha do próprio usuário (`VOCÊ`). |
| **Tela 3** | **Perfil do Usuário** | Header esportivo com avatar editável, badges de posição, pontuação acumulada em destaque (peso 800), grid 2x2 de estatísticas e histórico recente. |
| **Tela 4** | **Confirmação de Presença** | Lista de sessões agendadas, contadores de confirmados com avatares empilhados e botão de confirmação com animação de escala/bounce. |
| **Tela 5** | **Painel Admin** | Header de controle restrito (Modo Administrador), validação manual de presenças presenciais, atribuição de pontos por destaque (MVP) e criação de novas sessões. |

---

## 📂 Estrutura do Projeto

```
app_volei/
├── index.html       # Shell mobile responsivo com as 5 telas e modais interativos
├── style.css        # Design System completo (Regra 60-30-10 ZF/Schaeffler Light Mode)
├── app.js           # Gerenciamento de estado, alternância de telas e ações admin
└── README.md        # Documentação técnica do projeto
```

---

## ⚡ Como Executar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/guilhermeH4sh/volei.git
cd volei
```

2. Sirva os arquivos estáticos via servidor HTTP de sua preferência (exemplo com Node `serve` ou `live-server`):
```bash
npx serve .
```

3. Abra o navegador em `http://localhost:3000`.

---

## 🔧 Recursos de Teste & Preview

- **Alternar Perfil (Jogador / Admin)**: Clique no botão no topo da barra de ferramentas (`● Jogador / ★ Admin`) para testar o Painel Administrador.
- **Modo Shell / Fullscreen**: Clique em `Modo Mobile Shell` para alternar entre a moldura mobile simulada e a visualização expandida.

---

## 📝 Licença

Este projeto é disponibilizado sob a licença MIT.
