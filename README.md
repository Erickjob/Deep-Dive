# 🌐 DEEP DIVE — Processo de Desenvolvimento de Software (PDS)

> *"Imersão rápida, entrega limpa e zero dívida técnica na Rede."*

Repositório oficial da documentação interativa do processo **Deep Dive**, desenvolvido para a disciplina de PDS Corporativo. O projeto combina a gestão ágil do **Scrum** com as práticas de engenharia do **Extreme Programming (XP)** sob uma estética **Cyberpunk**.

---

## 🎯 1. Visão Geral e Metodologia
O **Deep Dive** foi estruturado para equipes corporativas que precisam entregar valor contínuo sem abrir mão da qualidade técnica do código:
* **Base Scrum (Gestão e Fluxo):** Papéis definidos, Sprints curtas, planejamento colaborativo (*Planning Poker*), revisões e melhoria contínua.
* **Base XP (Engenharia e Qualidade):** *Pair Programming*, TDD (Testes Unitários), *Design Simples*, *Metáfora do Sistema*, Refatoração contínua, Integração Contínua e Ritmo Sustentável.

---

## 👥 2. Papéis do Esquadrão (Time Scrum)
Não utilizamos papéis isolados fora do Time Scrum. Especialidades técnicas (como QA e limpeza de código) são absorvidas pelos próprios *Developers*.

| Papel Oficial (Scrum) | Nome no Deep Dive | Responsabilidades Principais |
| :--- | :--- | :--- |
| **Product Owner (PO)** | **Fixer** | Negocia o contrato com stakeholders, escreve e prioriza o *Product Backlog* por valor de negócio. |
| **Scrum Master (SM)** | **Ripperdoc / Líder Tático** | Facilita os ritos, protege o ritmo sustentável da equipe, remove bloqueios e garante o cumprimento do processo. |
| **Developers** | **Netrunners & Techs** | Projetam, codificam (em pares), testam e implantam o sistema. Inclui funções rotativas de **Sentinela de ICE** (foco em testes/QA) e **Wiper/Sweeper** (foco em refatoração). |

---

## 🔄 3. Ciclo de Vida (As Etapas da Operação)

1. **O Contrato *(Negociação)*:** Levantamento de requisitos com o cliente e escrita das Histórias de Usuário.
2. **Mapeamento de Topologia *(Sprint Planning)*:** Estimativa com *Planning Poker*, definição do *Design Simples*, alinhamento do *Léxico da Rede* e seleção do *Sprint Backlog*.
3. **Imersão Profunda *(Implementação & UI)*:** Desenvolvimento paralelo de interfaces, código (via *Pair Programming* + *TDD*) e documentação técnica.
4. **Varredura contra ICE *(Testes)*:** Execução de testes de integração, sistema e validação dos critérios de aceite.
5. **Recalibração *(Ajustes)*:** Correção de falhas encontradas na varredura e **Refatoração** do código antes da entrega.
6. **Extração *(Incremento)*:** Consolidação do bloco funcional pronto (*Done*).
7. **Revisão do Mapeamento *(Sprint Review)*:** Demonstração do Incremento funcional ao *Fixer* e ao cliente para validação e feedback.
8. **Debriefing Pós-Missão *(Retrospectiva)*:** Análise da dinâmica da equipe, ritmo sustentável e plano de melhorias para a próxima Sprint.
9. **Upload *(Implantação / Release)*:** Empacotamento da versão aprovada e *deploy* em ambiente de produção.

---

## 📦 4. Artefatos do Processo

| Artefato | Etapa de Origem | Descrição |
| :--- | :--- | :--- |
| **Product Backlog** | O Contrato | Lista ordenada e priorizada pelo *Fixer* contendo todas as histórias de usuário e requisitos do sistema. |
| **Sprint Backlog** | Mapeamento de Topologia | Histórias selecionadas para a Sprint atual acompanhadas do plano de tarefas técnicas. |
| **Léxico da Rede** *(Metáfora)* | Mapeamento de Topologia | Glossário leve de domínio que alinha os termos de negócio entre o cliente e os *Netrunners*. |
| **Suíte de Testes** | Imersão Profunda / Varredura | Conjunto de testes unitários (TDD) e de integração que blindam o sistema contra regressões. |
| **Incremento Funcional** | Extração | Versão funcional, testada e integrada que atende à Definição de Pronto (*DoD*). |
| **Relatório de Retrospectiva** | Debriefing Pós-Missão | Registro de gargalos, acertos da equipe e ações de melhoria para o ciclo seguinte. |
| **Release** | Upload | Pacote oficial, versionado e aprovado, implantado em produção para uso do cliente. |

---

## 🎨 5. Guia de Estilo e Estrutura do Site (Para o Desenvolvimento Front-End)

### Estrutura de Pastas Sugerida
```text
/
├── index.html          # Página principal (One-Page com navegação por âncoras)
├── css/
│   └── style.css       # Estilização temática Cyberpunk (variáveis CSS, grid, responsividade)
├── js/
│   └── main.js         # Interatividade (filtros de etapas/papéis, modais de artefatos)
├── assets/
│   └── diagrama-uml.png # Diagrama de Atividades atualizado do Deep Dive
└── README.md
