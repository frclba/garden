---
title: "GPP and MDS project documents and responsibilities"
tags:
  - area/tech
  - context/product
---
[[Before software development|Planning the first software release]]

**GPP organized the work and established what the team could commit to. MDS described how the software would behave and how to test it.** Both needed access to the client. When the client changed a requirement, the two teams had different documents to update.

The [UnB course archive](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS) expands GPP as *Gestão de Portfólios e Projetos de Software* and MDS as *Métodos de Desenvolvimento de Software*. Later semesters use EPS, *Engenharia de Produto de Software*. The division below follows the teaching wiki on [initiation](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/wiki/01---Fase-Inicia%C3%A7%C3%A3o) and [elaboration](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/wiki/02---Fase-Elabora%C3%A7%C3%A3o-%28RUP%29-Planejamento-%28PMBok%29). It describes responsibility for a decision. Individual authorship varied.

[Download the comparison workbook](https://garden.frclba.com/static/fga-artifacts.xlsx). Start with **Guide** for 39 document families. In **Evidence**, filter by the Portuguese name to see how different teams handled the same decision.

## What GPP had to produce

The [project management plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/wiki/Plano-de-Gerenciamento-do-Projeto) connects the agreed scope, schedule and cost. A useful plan tells someone what to do when one of those changes. Owla's [management index](https://github.com/fga-eps-mds/Owla/wiki/Release-1----Artefatos-de-Gerenciamento) and [development index](https://github.com/fga-eps-mds/Owla/wiki/Release-1----Artefatos-de-Desenvolvimento) show how one team kept the two bodies of work navigable.

### Establish authority and access

| Original document | What to put in it | What it unlocks |
| --- | --- | --- |
| [Termo de abertura](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Termo-de-Abertura) | Problem, sponsor, benefit, preliminary scope, exclusions, constraints and authorization | A decision to investigate, proceed or stop |
| [Partes interessadas](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-das-Partes-Interessadas) | Affected groups, authority, interests and access to each group | The interview list and the person who settles disagreements |
| [Comunicação](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Comunica%C3%A7%C3%A3o) | Audience, decision, channel, frequency, recorder and escalation | A way to recover a decision after a missed meeting |
| [Recursos humanos](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Recursos-Humanos) and [treinamento](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Treinamento) | Roles, available hours, missing skills, backup, training exercise and date | A capacity estimate that accounts for learning |

A stakeholder register answers **who can decide**. A communication plan answers **when and where the team will ask**. If a product owner can meet only on Thursdays, put Thursday's review on the schedule before promising a Friday delivery.

### Establish what the team can promise

| Original document | Decision to record | Evidence to keep |
| --- | --- | --- |
| [Gerenciamento de requisitos](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-dos-Requisitos) | How to collect, prioritize, approve and revise a need | Source, requirement ID, priority, acceptance example and change history |
| [Escopo](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-gerenciamento-do-escopo) | What counts as delivery and what is outside the agreement | Boundaries, reviewer and acceptance rule |
| [Estrutura analítica do projeto](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Estrutura-Analitica-do-Projeto) | How to divide the outcome into manageable deliverables | A description, estimate, owner and completion condition for each package |
| [Cronograma](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Cronograma) and [plano de iteração](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Itera%C3%A7%C3%A3o) | Which dependencies determine the date and what the next review will show | Availability, sequence, milestones and a near-term demonstration |
| [Custos](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Custos) and [aquisições](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Aquisi%C3%A7%C3%B5es) | What resources cost and which ones the team must obtain externally | Quantities, rates, supplier, lead time, assumptions and fallback |

Keep the method and the actual data distinct. A schedule management plan says how to estimate and revise dates. The schedule contains the dates. A requirements plan explains how to approve changes. The [requirements register](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Requisitos-do-Projeto) contains the specific needs.

### Decide what happens when something goes wrong

Use the [risk plan](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-dos-Riscos) to define probability, impact and the review cadence. Use the [risk register](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Registro-dos-Riscos) to assign a response to an actual risk. Onde É? linked unfamiliar technology to rework and higher costs. The team assigned training as mitigation.

Make that response observable. As a practical check, ask a second developer to change a room record, run the tests and deploy to a test environment without help. If they cannot, schedule pairing and revise the estimate. The same exercise tests the [configuration plan](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Configura%C3%A7%C3%A3o-de-Software) and the [quality plan](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Gerenciamento-de-Qualidade).

## What MDS returned to GPP

The [2017.1 MDS plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/MDS_2017_1.pdf) puts the vision in its first feedback round. The second includes architecture, use cases, tests, repository setup, an updated wiki and a high-fidelity prototype.

1. **Documento de visão.** MDS drafts the user problem, current alternative, intended benefit and product boundaries. GPP checks them against the sponsor's authority and the agreed scope. [Compare SIGS's vision](https://github.com/fga-eps-mds/2017.1-SIGS/wiki/Documento-de-Vis%C3%A3o).
2. **Protótipo and casos de uso.** Show the main task, preconditions, alternate paths and error states. GPP arranges feedback from the people who perform the task. [Inspect a search scenario](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/UC08---Pesquisar-Locais-do-Campus).
3. **Especificação suplementar.** Record constraints that apply across scenarios. A performance requirement needs a workload, threshold and measurement method. GPP budgets for the work required to verify it. [See the supplementary specification](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Especifica%C3%A7%C3%A3o-Suplementar).
4. **Documento de arquitetura.** Identify boundaries, data owners, external interfaces and uncertain technical choices. GPP puts the least certain dependency into the first demonstration. [Inspect the architecture](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Documento-de-Arquitetura).
5. **Casos de teste.** Connect the requirement to inputs and observable results. Invite the client to challenge the examples before treating them as acceptance criteria. [Compare the two search tests](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Pesquisar-Locais-do-Campus).

## How the work fit together in 2017.1

The [GPP teaching plan, page 7](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/GPP_PlanoEnsino_2017_1.pdf) gives a dated sequence. These are assessment deadlines. Teams could draft documents earlier and revise them throughout development.

| Checkpoint | What the instructor expected to see |
| --- | --- |
| 23 March | An assembled team, organized wiki, internal and external communication tools, working calendar and project management plan |
| 30 March | Repository and development environment, project charter with process and preliminary scope, preliminary schedule in Gantter |
| 6 April | Supporting project plans in the wiki, refreshed schedule, continuous integration, deployment and metrics configured |
| 22–23 April | Working architecture, continuous delivery evidence, coverage, use cases, automated acceptance tests, requirements traceability and progress against the plan |

The last checkpoint already required working software. If you are starting a project today, draft the charter, vision, boundaries, risks and first test together. Use the first implementation to correct your estimates. Update the plan when a decision changes.

**Exercise.** The sponsor adds live routing to the campus directory. Identify the new source of location data, the permission you need, a failure case and the work you would defer. Put those changes into the [project brief](https://garden.frclba.com/static/fga-project-brief.md). If the original date still stands, explain where the capacity comes from.

Next, compare [[FGA curriculum|how the assignments changed from GPP to EPS]].
