---
title: "5. Modelling"
parent: User Guide
nav_order: 5
---

# 5. Modelling

This chapter explains where your content goes, how to create views and how to follow the guides. Property formats are in [chapter 6](06-properties.md).

## 5.1 Model each element once

An element of your architecture exists **once** in the model, whatever the level, the scope or the state of the views showing it. The capability *Lending* of Example Library Network is one element, shown in the enterprise view `C1 Library Capabilities` and in the programme view `Cr Digital Library Roadmap`.

There is therefore no element folder per level or per state: levels and states belong to views (folders and view properties), not to elements.

## 5.2 Where elements go

Your elements go in the **Architecture Repositories** zone of their root folder:

```
Strategy / Architecture Repositories / Capabilities
Business / Architecture Repositories / Business Actors / Organizations
Application / Architecture Repositories / Application Components / Applications
```

- Inside `Architecture Repositories`, there is one sub-folder per element type, in the order active structure, behaviour, passive structure.
- When a type carries at least two specialisations, its folder has one sub-folder per specialisation (for example `Business Actors` has `Actors`, `Organizations` and `Persons`). An element **without** specialisation stays at the root of its type folder.
- Relationships go in `Relations / Architecture Repositories`, without sub-folders.
- Archi creates every new element at the root of its root folder (for example `Strategy`), and every new relationship at the root of `Relations`. After modelling by hand, run the script *Create › Tidy Folders*: it moves them to their folders in the Architecture Repositories zone ([chapter 8](08-scripts.md)). You can also move them yourself: a multiple selection in the Models Tree moves many objects at once.
- Give every element a short documentation text.

The full list of folders is in the [appendix](appendix-structure.md).

## 5.3 Choose the type and the specialisation

1. Find the concept you want to model in the guide of the viewpoint you are working on: its table gives the ArchiMate type and, if any, the specialisation.
2. Create an element of that type.
3. If the guide names a specialisation, set it in the *Properties* view, field *Specialization*.
4. Otherwise, leave the specialisation empty: the element has the default meaning of its type.

Several specialisations share one type: a Capability Group, a Service Group, a Capability Configuration, a Library and a Node are all Groupings. Give them different names, even when they cover the same area: Archi, which compares names within a type, would otherwise report them as possible duplicates. *Example.* `Reader Services` groups the reader capabilities (Capability Group); `Reader Service Offer` groups the reader services (Service Group).

> **Never** create relationships between your elements and the elements of `ArchiMate Metamodel` or `NAF Metamodel`, and never put those generic elements in your views. They document the meaning of the types, they are not architecture content. *Check Metamodel Links* reports any breach.

The Viewpoint and Concern elements of the Reference Libraries are an exception: they are shared references, and your Stakeholders may be associated with them (5.7).

## 5.4 Create a scope folder

Under `2 Domain`, `3 Programme` and `4 Project`, create one folder per domain, programme or project, each with the five grid-row folders.

- **With the script** *Create › New Scope Folder* (recommended): choose the level and type the name.
- **By hand**: create the folder and its five sub-folders `C Concepts`, `S Service Specifications`, `L Logical Specifications`, `P Physical Resource Specifications`, `A Architecture Foundation`, and document each folder.

`1 Enterprise` has no scope folder: its grid-row folders are directly below it.

## 5.5 Create a view

### With the script (recommended)

*Create › New View from Guide* asks for the viewpoint, the level, the scope, the subject, the architecture state and, when needed, the enterprise phase and the programme. It creates an **empty** view in the right folder, with its properties and the purpose of the guide as documentation ([chapter 8](08-scripts.md)).

### By hand

1. In `Views / Reference Libraries / NAF Viewpoint Guides / <row>`, right-click the guide, then *Duplicate* (Ctrl+D).
2. Move the copy to the grid-row folder of its level and scope.
3. In the copy, delete the Note, the Viewpoint element and all the elements of the metamodels **from the view** (select them in the diagram, then *Delete*). Never delete them from the Models Tree: they would disappear from the model and from every guide.
4. Rename the view and set its properties (below).

### Name and properties

A view is named `<code> <Subject>`: the code of its viewpoint, a space, then a short subject in Title Case. For example `C1 Library Capabilities`, `S2 Reader Services Structure`, `Pr Self-Service Lending Roadmap`.

| Property | Value | When |
|---|---|---|
| `NAF Viewpoint` | The code of the viewpoint, identical to the code in the name | Always |
| `Architecture State` | `As-Is`, `Transition` or `To-Be` | Always |
| `Enterprise Phase` | Name of the Plateau the view aims at | Transition and To-Be views |
| `Programme` | Name of the programme (its folder under `3 Programme`) | Project views that belong to a programme |
| `ArchiMate Viewpoint` | The ArchiMate viewpoint the guide refers to | Optional |

Leave the Archi field *Viewpoint* of the view on *None*: setting it would restrict the elements you can add. The property `ArchiMate Viewpoint` only documents the reference.

## 5.6 Follow a guide

Open the guide of your viewpoint next to your view. Its Note tells you:

| Section | What it tells you |
|---|---|
| Purpose | What the view is for |
| Concerns | Which stakeholder concerns it addresses |
| Scope | *Shall*: what the view must contain. *May*: what it can contain |
| Modelling rules | Which types, specialisations and relationships to use |
| Deviations from the NAF ArchiMate guide | Where the template chose differently, and why |
| View location | The folder where views of this viewpoint go |

A guide draws each pattern once. When a rule names "Business / Application / Technology Service", it applies to the three layers, even if the diagram shows only one of them.

## 5.7 Motivation: stakeholders and concerns

- A **Stakeholder** (Motivation) is a party with interests in the architecture. A **Business Role** (Business layer) is a responsibility in the operation of the enterprise. They are different perspectives: link them through a **Business Actor** that plays the role and is (or represents) the stakeholder.
- A **Concern** is a Driver specialised `Concern`. There are two kinds:
  - **Reference Concerns**, in `Motivation / Reference Libraries / Concerns`: the concerns that the viewpoints of NAF frame. Reuse them: associate your Stakeholders with them, never copy them. The association is your content (it is filed in `Relations / Architecture Repositories`); the Concern itself stays untouched, and the chain stakeholder → concern → viewpoint → view stays whole.
  - **Concerns of your enterprise**, in `Motivation / Architecture Repositories / Drivers / Concerns`: create one only when no reference Concern says what your stakeholder cares about. You may associate it with the closest reference Concern to keep the trace.

  *Example.* The `Library Director` of Example Library Network is associated with the reference Concern `Service Planning`. The branch librarians also care that readers never queue to return items: no reference Concern says this, so the instance has its own Concern `Readers Must Not Queue at Returns`, associated with `Service Planning`.
- A finding about the current situation is an **Assessment** linked to the Driver it concerns, never a Driver.

## 5.8 Relationships

- Use ArchiMate relationships strictly: Archi only lets you draw the relationships the language allows.
- Use the relationship the guide gives; where the template deviates from the NAF ArchiMate guide, the guide says so.
- Do not name relationships unless the name adds information.
- Some NAF concepts are relationships, not elements: a needline is an association specialised `Needline`, an operational flow and a resource flow are flows with a specialisation (see the guides L2, L3, L4 and P4).

## 5.9 Layout

Use the same layout in every view, so that readers find things where they expect them:

- active structure (actors, roles, components, nodes) on the **left**;
- behaviour (functions, processes, services, events) in the **centre**;
- passive structure (objects, artifacts, materials) on the **right**;
- Motivation elements on the right;
- Physical elements below Technology elements.

## 5.10 What goes where: the four levels

NAF ties the architecture levels to a **scope**, not to rows of the grid (NAF v4.1, ch. 2, § 2.14): enterprise architectures come from enterprise-level work, capability architectures from domain and programme work, and project architectures from project work. A middle level acts as a project for the level above it and as an enterprise for the level below it (§ 2.14.5). Any viewpoint can therefore be used at any level; what changes is the scope and the level of detail of the views.

To choose the viewpoints of a piece of work, use the tables NAF gives for each stage of its method: one series for the enterprise level (ch. 2, Tables 2.4 to 2.11) and one for the project level (Tables 2.12 to 2.19). Both series use viewpoints of every row of the grid.

| Level | Kind of architecture (NAF ch. 2, § 2.14) | Stage tables to use | Example Library Network |
|---|---|---|---|
| `1 Enterprise` | Enterprise architecture | Enterprise level | `C2 Library Network Vision`, `C1 Library Capabilities`, `S1 Library Services`, `A8 Library Standards` |
| `2 Domain` | Capability architecture | Enterprise level for its own scope; project level towards `1 Enterprise` | `S2 Reader Services Structure`, `L4 Reader Services Activities` |
| `3 Programme` | Capability architecture; in the template, the programme also holds the overall roadmap, the transitions shared by its projects and the shared components | As for a domain | `Cr Digital Library Roadmap`, `P1 Digital Library Shared Platforms` |
| `4 Project` | Project architecture | Project level | `L2 Self-Service Lending Context`, `P3 Self-Service Lending Connectivity`, `Pr Self-Service Lending Roadmap` |

The property `NAF Steps` of each guide lists the stages of the enterprise-level tables in which NAF recommends its viewpoint.

## 5.11 States of the architecture

- An **As-Is** view shows the architecture in operation today.
- A **To-Be** view shows the target of an enterprise phase; a **Transition** view shows an intermediate step. Both name the Plateau they aim at in `Enterprise Phase`.
- The same element may appear in an As-Is and a To-Be view. Its own lifecycle (planned, active, retired) is recorded in its property `Lifecycle Status` ([chapter 6](06-properties.md)), and the approval of the views is handled by Git ([chapter 7](07-version-control.md)).
