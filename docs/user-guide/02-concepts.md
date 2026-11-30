---
title: "2. Concepts"
parent: User Guide
nav_order: 2
---

# 2. Concepts

This chapter gives the big picture. The details are in the following chapters and in the view **0 Read Me** of the model.

## 2.1 The architecture landscape and its four zones

NAF describes the architecture landscape of an enterprise as four zones (NAF v4.1, ch. 2, §§ 2.15–2.20). The template gives each zone a concrete mechanism:

| NAF zone | Purpose (paraphrased) | In the template |
|---|---|---|
| **Workspace** | Where architects work on descriptions that are not approved yet | Git working branches of your instance: `baseline/<topic>`, `change/<CR-id>`, `initiative/<name>` ([chapter 7](07-version-control.md)) |
| **Architecture Repositories** | The approved architecture descriptions of the enterprise | Zone of the model: the folders `Architecture Repositories` and the view folders `1 Enterprise` to `4 Project`; approved content is on the branch `main`, and a baseline is a tag of `main` |
| **Reference Libraries** | Reusable reference material that architectures conform to | Zone of the model: the folders `Reference Libraries` (metamodels, viewpoints, concerns, reference architectures, viewpoint guides) |
| **Registers** | Lists and indexes that help find and manage architecture content | Reports produced by jArchi scripts ([chapter 8](08-scripts.md)), outside the model |

Every root folder of the model (Strategy, Business, Application, Technology & Physical, Motivation, Implementation & Migration, Other, Relations, Views) is split in the same way: a sub-folder `Reference Libraries` and a sub-folder `Architecture Repositories` (for views: the four level folders).

> **Rule.** The Reference Libraries are not modified in an instance. They are replaced by those of each new release ([chapter 9](09-updating.md)). Your architecture content goes in the Architecture Repositories zone only.

## 2.2 The four architecture levels

The template uses the architecture levels of NAF (NAF v4.1, ch. 2). Each level is a view folder:

| Level | Scope | Example Library Network |
|---|---|---|
| `1 Enterprise` | The whole enterprise: vision, capabilities, enterprise-wide services and standards | The library network as a whole |
| `2 Domain` | A part of the enterprise: a business domain or a shared technical domain | The domain *Reader Services* |
| `3 Programme` | A set of related projects: overall roadmap, common transitions, shared components | The programme *Digital Library* |
| `4 Project` | A single project or solution | The project *Self-Service Lending* |

`1 Enterprise` holds one set of views. Under the three other levels, you create one sub-folder per domain, programme or project (a *scope folder*). A project view may name its programme in the property `Programme`.

## 2.3 The viewpoint grid

NAF organises its viewpoints in a grid (NAF v4.1, ch. 3). Each **row** is a subject; each **column** is a kind of question.

| Row | Subject |
|---|---|
| **C** Concepts | Capabilities, vision, effects: what the enterprise needs |
| **S** Service Specifications | Services, independently of who provides them |
| **L** Logical Specifications | Logical activities, nodes, roles and information: the solution in principle |
| **P** Physical Resource Specifications | Organisations, applications, technology, equipment: the solution in fact |
| **A** Architecture Foundation | The architecture description itself: products, stakeholders, standards, compliance |

Row A is named *Architecture Foundation*, as in NAF v4.1; earlier versions of NAF and of the template called it *Architecture Meta-Data*.

| Column | Question |
|---|---|
| 1 Taxonomy | What are the things, and how are they classified? |
| 2 Structure | How are they organised? |
| 3 Connectivity | How are they connected? |
| 4 Processes | What do they do? |
| 5 States | Which states do they go through? |
| 6 Sequences | In which order do things happen? (out of scope of the template) |
| 7 Information | What information do they use? |
| 8 Constraints | Which rules apply? |
| r Roadmap | How do they evolve over time? |

A viewpoint is named by its row and column: **C1** is Capability Taxonomy, **L4** is Logical Activities, **Pr** is Resource Roadmap. A few viewpoints cross two rows: **C1-S1**, **L2-L3** and **L4-P4**; the template files each of them in the row where NAF lists it (S, L and P).

The template covers **44 viewpoints**: the whole grid except S6, L6 and P6 (sequences). These viewpoints call for sequence diagrams, as drawn by UML or BPMN tools, which Archi does not provide; they are on hold for this technical reason. This adaptation of NAF is listed in the view **0 Read Me** (section 7).

## 2.4 Viewpoint guides

For each viewpoint in scope, the template has a **guide view** in `Views / Reference Libraries / NAF Viewpoint Guides / <row>`, named after the viewpoint (for example `C1 Capability Taxonomy`). A guide shows:

- the **elements and relationships** a view of that viewpoint uses, drawn with the elements of the NAF Metamodel;
- a **Viewpoint element** associated with the **Concern elements** the viewpoint addresses;
- a **Note** with the purpose, the concerns, the scope (*Shall*: what a view must contain; *May*: what it can contain), the modelling rules, the deviations from the NAF ArchiMate guide, and the folder where views of this viewpoint go.

A guide diagram draws each pattern of relationships once. When a rule says "Business / Application / Technology Service", the same rule applies to the three layers even if the diagram draws only one of them.

Your views follow the guides, but are not copies of them: they show your architecture content, not the elements of the metamodels ([chapter 5](05-modelling.md)).

## 2.5 Generic elements and specialisations

The template uses ArchiMate 3.2 as implemented by Archi, strictly: every NAF concept is represented by the ArchiMate element or relationship whose meaning fits best.

- When the meaning of the ArchiMate type is enough, the element has **no specialisation**: it has the default meaning of its type. A Capability is a capability; a Business Service is a business service.
- When NAF needs a more precise meaning, the template sets an Archi **specialisation** on the type: for example, a Business Process specialised `Operational Activity`, or a Grouping specialised `Node`. The template defines 60 specialisations, visible in *Tools › Specializations Manager*.

The Reference Libraries hold one **generic element** per ArchiMate type (`ArchiMate Metamodel`, 60 elements) and one **specialised element** per element specialisation (`NAF Metamodel`, 56 elements; the 4 relationship specialisations, such as `Needline`, have no element). They document the meaning and are drawn in the guides.

> **Rule.** Never relate your architecture content to these generic elements, and never put them in your views. Create your own elements, with the specialisation that fits. The script *Check Metamodel Links* reports any breach ([chapter 8](08-scripts.md)).

## 2.6 Properties instead of elements

Some NAF concepts are not elements in the template but **properties** of the element they describe: states, modes and state transitions; standards, standard groups, profiles and protocols; readiness levels; lifecycle status and change references. Views carry properties too: viewpoint, architecture state, enterprise phase, programme. [Chapter 6](06-properties.md) gives the exact format of each property.

## 2.7 Architecture states and versions

- A view shows the architecture **As-Is**, in **Transition** or **To-Be** (property `Architecture State`). Transition and To-Be views name the enterprise phase they aim at (property `Enterprise Phase`, the name of a Plateau).
- Each element is modelled once, whatever the state of the views showing it. Its own lifecycle is in the property `Lifecycle Status` (Planned, In Implementation, Active, Phasing Out, Retired).
- Approval and versions are handled by Git, not by elements: the branch `main` holds the approved content, a baseline is a tag of `main`, and every change is merged through a pull request ([chapter 7](07-version-control.md)).
