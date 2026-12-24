---
title: "How UnB software projects changed from GPP to EPS"
tags:
  - area/tech
  - context/product
---
[[FGA project artifacts|GPP and MDS project documents]]

**A plan is worth writing when a real program and a real client can contradict it. A decade of student teams found that out one semester at a time.**

In the 2017 course, students could present working software before the class formally asked them for a product backlog. Later classes brought product discovery and release planning forward. Reading the final wiki alone hides that difference.

[Download the project and syllabus comparison](https://garden.frclba.com/static/fga-artifacts.xlsx). **Timing** compares early project histories. **Revisions** links to 44 versions of the EPS teaching plan. **Evidence** takes you to individual files.

## What the early teams did first

For 24 projects with substantial public documentation from 2016.2 through 2017.2, I compared the date each surviving wiki filename first appeared with the date of the project charter. The same-day entries include teams that published several pages together.

| Document family | Projects with a match | Median difference from charter |
| --- | ---: | ---: |
| Product vision | 24 of 24 | Same day |
| Work breakdown (EAP) | 24 of 24 | 2 days later |
| Architecture | 24 of 24 | 5½ days later |
| Costs | 24 of 24 | 10 days later |
| Risks | 24 of 24 | 10 days later |
| Test cases or plan | 24 of 24 | 13½ days later |
| Product backlog | 15 of 24 | 52 days later |

All 15 backlog pages appeared after the charter. One explanation comes from the [2017.1 MDS plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/MDS_2017_1.pdf). The first assessment asked for vision, architecture, specifications and a prototype. The second called for product and sprint backlogs. The [initial SIGS backlog](https://github.com/fga-eps-mds/2017.1-SIGS/wiki/Backlog-do-Produto-%28inicial%29) records its creation on 8 May.

These dates measure publication under the surviving filename. Teams could have prioritized work elsewhere, renamed pages or imported an entire wiki. In Onde É?, the [iteration plan](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Itera%C3%A7%C3%A3o) already describes an early choice of use cases. Its [Sprint 0](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Planejamento-Sprint-0) began on 22 April with code already available to improve. To reconstruct a project, compare the assignment, the dated plan and the change history.

## What changed in the assignments

### 2013–2017 · Authorize and plan the project

Two early examples survive outside the current organization. [PartyPay's charter](https://github.com/alvarofernandoms/PartyPay/wiki/Project-Charter) brings justification, objectives, work breakdown, schedule, risks and communication into one document. [SIGAR](https://github.com/wagnerjs/SIGAR/tree/HEAD/documentacao/PlanodeProjeto) separates scope, integration, quality, people and risks into files alongside a student registration use case. Both approaches let a reader ask what the team had agreed to deliver.

The [2016.2 GPP plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/PlanoDeEnsino_GPP_2016_2.pdf) already connects the charter and preliminary schedule to the technical setup. In [2017.1](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/GPP_PlanoEnsino_2017_1.pdf), the first feedback round explicitly asks for the project management plan. In [2017.2](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/GPP_PlanoEnsino_2017_2.pdf), that item becomes tool planning. The second round still calls for a process, preliminary scope and schedule. A change in the wording of one deadline is weak evidence that the whole practice disappeared.

**Try it.** Read the [SAS FGA traceability document](https://github.com/fga-eps-mds/2016.2-SAS_FGA/wiki/Rastreabilidade-de-Requisitos). It begins with difficulty allocating university space. Pick one requirement and explain how fulfilling it would make a room allocation decision easier.

### 2018–2020 · Specify how the team will deliver

The [2018.1 EPS plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/EPS_2018_1.pdf) asks for a roadmap and EAP in March, then roles, a definition of done and productivity measures. Early April adds a development environment, a staging plan, Git flow, quality, integration, deployment and metrics. The [August 2018 rubric](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/c805e229c6528acfc37576884a2e3912643832fd/PlanosDeEnsino/EPS_Plano_de_Ensino.md) distributes work among Scrum Master, Product Owner, DevOps and architecture roles. The Product Owner has to connect vision, return, prioritization, usability and a minimum viable product (MVP).

- [Kalkuli's definition of done](https://github.com/fga-eps-mds/2018.2-Kalkuli/blob/f62af7346275795f03c1f53202cbd7ef9b6d33b3/docs/Definicao-Done.md) connects acceptance criteria and completed tasks to a build and EPS review. Decide who has authority to return an issue to development.
- Compare [Amika's first backlog](https://github.com/fga-eps-mds/2019.2-Amika-Wiki/blob/a17a8a7a240a851472041aac91a76540b3877e8f/docs/projeto/backlog-versao1.md) with [its second](https://github.com/fga-eps-mds/2019.2-Amika-Wiki/blob/a17a8a7a240a851472041aac91a76540b3877e8f/docs/projeto/backlog-versao2.md). US02 moves from managing a student to maintaining a class. The second table adds tasks and priorities. If a test refers only to US02, the reader now needs the version too.
- [Minacademy](https://github.com/fga-eps-mds/2020.1-Minacademy-Wiki/blob/d9b58633d883dc24e831b80fc5a4929b0a5440a6/docs/produto/product_backlog.md) embeds spreadsheets for epics and stories. Save a dated export at a release boundary if someone will later need to reconstruct the decision.

### 2021–2025 · Discover the product and plan an increment

The [July 2021 plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/f6708fa9a737f334e89e7bdcd3359e8e170de937/PlanosDeEnsino/EPS_Plano_de_Ensino.md) names a Lean Inception sequence. Agree on the vision and objectives, identify personas, follow their journeys, brainstorm capabilities, sequence them and summarize the first experiment in an MVP canvas. The [January 2022 revision](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/561a8c5a8646adbe6b9db3cf832cac364733e51f/PlanosDeEnsino/EPS_Plano_de_Ensino.md) explicitly allows an increment of an existing product. The [April 2025 plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/5b2c2c0ce828f70af990130b3ef50809d6cbfd47/PlanosDeEnsino/EPS_Plano_de_Ensino.md) retains that choice.

The older management questions remain visible alongside the workshops.

- [AlligaBot's risk plan](https://github.com/fga-eps-mds/2021.1-AlligaBot/blob/bba22146cce9553870d17848a1dd684f42388785/docs/_posts/2021-08-09-plano-de-gerenciamento-de-riscos.md) distinguishes poor requirements validation from a team struggling with the technology. One calls for a client review. The other calls for a technical exercise.
- [Alectrion](https://github.com/fga-eps-mds/2022-1-Alectrion-DOC/blob/95bf17db79f60d1cab194c3f797da3c2e37a153a/docs/documentation/Documentos/plano-custos.md) counts 13 students and assumes no extra equipment purchase because members have computers. [PrintGo](https://github.com/fga-eps-mds/2023.2-PrintGo-Doc/blob/cdec14641080716b3bf6c000573cd381af8ce256/docs/Planos/plano_de_custos.md) starts from an annual education cost per student. Before reusing either estimate, decide whether you need cash expenditure, staff time or the cost of the educational program.
- [GEROcuidado's workshop](https://github.com/fga-eps-mds/2024-2-GEROcuidado-Docs/blob/32f6262a1ba3cddaa4901821fd600e40d95b8d05/docs/Produto/Lean_Inception.md) puts technical, business and user experience review between brainstorming and sequencing. Try removing one attractive feature that requires an unavailable integration. Can a user still finish the task?
- [SideChef's backlog](https://github.com/fga-eps-mds/2025.1-SideChef-Docs/blob/04af70939b7b2fa51444a807b8ed3f4c593bfa41/docs/artefatos/product-backlog.md) separates browsing recipes, filtering, accounts and ingredient recognition. Test a release in which the user enters ingredients manually. That can answer whether the suggestions help before investing in recognition.

### 2026 · Defend the decision with evidence

The [March plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/16e28dd90689d372b497953c8f6cea5860b476d6/PlanosDeEnsino/EPS_Plano_de_Ensino.md) asks for planning, architecture, a pipeline and a first dashboard at release one. The [September plan](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/bb4b226860c9c7209b4f54546172dd1856b10c15/PlanosDeEnsino/EPS_Plano_de_Ensino.md) also names deployment environments and product vision. Release two requires a functional increment and quality evidence. Release three requires a validated MVP and completed analytics.

A separate [individual decision memo](https://github.com/fga-eps-mds/A-Disciplina-MDS-EPS/blob/master/PlanosDeEnsino/MD_Template.md) asks students to defend real alternatives. The first memo covers scope, time, cost and risk. The September instructions direct students to submit memos on Aprender 3. A public GitHub search alone would miss this requirement.

[MeasureSoftGram's 2026.1 inception document](https://github.com/fga-eps-mds/2026.1-MeasureSoftGram-DOC/blob/6680f5f0f935aba17442be860fa05b48ac101aec/docs/produto/lean-inception.md) preserves the 2024.1 board and records client revalidation on 25 April 2026. [RetinaScan's MVP canvas](https://github.com/fga-eps-mds/2026-1-RetinaScan-Doc/blob/dfa305879bc9210d5fd7a1ae109f1bb8e43a1d61/docs/produto/mvp-canvas.md) separates the release for search, reports and history from the later AI work. On an inherited project, identify what still holds, what needs fresh validation and what this team can add.

## How to audit the comparison

The 17 December 2026 snapshot covers all **657 public repositories** listed by [fga-eps-mds](https://github.com/orgs/fga-eps-mds/repositories). The search examined default-branch file trees, retrieved public Git wiki histories where available and checked selected documentation branches. It indexed 13,369 text files, including 2,202 wiki pages. The two 2013 examples sit outside these totals.

1. **Group the repositories.** I grouped likely components of the same product within each semester, using names and project references. This produced 201 candidate project-semester groups across 22 terms. Another 44 repositories lacked a reliable semester assignment. A group can include several services, and one product can appear in several semesters.
2. **Find candidate documents.** Rules matched Portuguese and English names, paths and parent folders. I removed common templates, dependencies, meeting notes and sprint reports, then checked text length, keywords, embedded material and exact duplicates. The workbook indexes 2,251 candidates, including 30 attachments identified by filename. I read selected examples and compared the teaching plans separately.
3. **Choose a comparison sample.** Of 187 groups with a match, 168 had at least three distinct document families. That threshold filters sparse records. It cannot establish that a group completed the course. The timing table uses the 24 qualifying groups from 2016.2 through 2017.2 and the earliest Git author date for each surviving path in a family.
4. **Check the source.** Open the original before drawing a conclusion. Short pages may point to diagrams, spreadsheets or boards that have since moved. A blank can mean a different title, private submission or missing archive. Revisions records wording in 44 versions of one EPS plan, including references. Several revisions can belong to one semester.

For a **Git wiki** entry without a visible Wiki tab, copy the archive address from Evidence and use Git. For example, the following opens WikiLegis's integration plan, which covers how a proposed change moves through review.

```sh
git clone https://github.com/fga-eps-mds/2016.2-WikiLegis.wiki.git
cd 2016.2-WikiLegis.wiki
less Plano-de-Gerenciamento-de-Integração.md
```

To apply the comparison, return to [[Before software development|the first release exercise]]. Pick one of the projects above and write down which assumption you would test before committing to its first milestone.
