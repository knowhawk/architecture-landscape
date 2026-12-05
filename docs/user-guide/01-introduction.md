---
title: "1. Introduction"
parent: User Guide
nav_order: 1
---

# 1. Introduction

## 1.1 What the template is

Architecture Landscape is an **Archi model template** for the architecture landscape of an enterprise. It gives you, ready to use:

- a **structure**: folders for elements and views, organised along the four zones of the NAF architecture landscape, four architecture levels and the five rows of the NAF viewpoint grid;
- **reference libraries**: a generic element for each ArchiMate element type, a specialised element for each NAF concept the template uses, the viewpoints and their concerns;
- **44 viewpoint guides**: one guide view per NAF viewpoint in scope, telling you what a view of that viewpoint shall and may contain, and how to model it in ArchiMate;
- **conventions**: names, properties, layout and version control;
- **jArchi scripts** that create views, check the rules of the template and produce registers, and a **tool** that checks whether an instance can be updated from a release.

Creating an instance of the template is the first step of the NAF method, *Establish Architecture Landscape* (NAF v4.1, ch. 2): it gives the enterprise a place where its architecture descriptions are kept, approved and reused.

## 1.2 What the template is not

- **Not an implementation of NAF or ArchiMate.** It is an original work. NAF and ArchiMate are its two sources of inspiration, not standards it claims to comply with. Every borrowing is cited (document and section), and every deviation is documented, in the guide concerned or in the view **0 Read Me**.
- **Not an example.** The template contains no architecture content: its Architecture Repositories zone holds documented folders only. The examples of this guide (Example Library Network) are fictitious and are not part of the model.
- **Not a course.** It does not teach NAF or ArchiMate. Use the official publications and certified training to learn them.
- **Not based on TOGAF.** The README explains why.

## 1.3 Sources

| Source | Used for |
|---|---|
| NATO Architecture Framework (NAF) v4.1 | Method (steps), architecture levels, architecture landscape, viewpoint grid and content of each viewpoint (NAF information model) |
| NAF v4.1 ArchiMate Implementation Guide | Input to the template's own correspondence between NAF concepts and ArchiMate |
| ArchiMate 3.2, as implemented by Archi | Modelling language: each NAF concept is represented by the ArchiMate element or relationship whose meaning fits best ("strict ArchiMate") |
| ISO/IEC/IEEE 42010, 42020, 42030 | Cited by reference only |

NAF content is paraphrased and cited, never reproduced. ArchiMate definitions are never reproduced: the template refers to the sections of the specification.

## 1.4 What you need

- **Archi** 5.11 or later.
- **coArchi** 2, the collaboration plug-in of Archi, to put your instance under version control in a Git repository.
- **jArchi** 1.12 or later, the scripting plug-in of Archi, to use the scripts.
- **Python** 3.8 or later, only for `tools/compare_ids.py`.
- A **Git hosting platform** for your instance: GitHub, Azure DevOps Repos, GitLab or an internal server ([chapter 4](04-hosting-an-instance.md)).

## 1.5 Releases and files

Each release of the template, on the [releases page](https://github.com/knowhawk/architecture-landscape/releases), provides three files:

| File | Use |
|---|---|
| `Architecture_Landscape_<version>.archimate` | The model to start an **instance that will follow new releases** (recommended). Open it, then save it under your own name: the identifiers of the template are kept, so later releases can be imported. |
| `Architecture_Landscape_<version>.architemplate` | An Archi template to start a **stand-alone model**. Archi gives every object a new identifier: the model cannot be updated by import later. |
| `Architecture_Landscape_<version>_scripts.zip` | The jArchi scripts and the tools (MIT licence). |

From 1.0, the version number tells you what an update asks of your instance: a major release (2.0) may need a manual migration, a minor release (1.1) only adds, a patch (1.1.1) only corrects ([chapter 9](09-updating.md), section 9.7). The [CHANGELOG](https://github.com/knowhawk/architecture-landscape/blob/main/CHANGELOG.md) lists the changes of each release.

## 1.6 Licences

| Part | Licence |
|---|---|
| The template (model, documentation, presentations) | [CC BY 4.0](https://github.com/knowhawk/architecture-landscape/blob/main/LICENCE): you may share and adapt it, including commercially, provided you give appropriate credit |
| Scripts (`scripts/`) and tools (`tools/`) | MIT (see the `LICENCE` file in each folder) |

An instance you create from the template is your own model. Keep the attribution of the template in it: the model properties `Template Name`, `Template Version` and `License` already carry it. Add your own licence for your architecture content if you publish it.
