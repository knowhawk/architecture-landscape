---
title: Home
layout: home
nav_order: 1
permalink: /
---

# Architecture Landscape

An Archi template of an enterprise architecture landscape, inspired by the **NATO Architecture Framework (NAF) v4.1** for method and structure, and modelled in **ArchiMate 3.2** with [Archi](https://www.archimatetool.com/).
{: .fs-6 .fw-300 }

[Read the user guide](user-guide/index.md){: .btn .btn-primary .fs-5 .mb-4 .mb-md-0 .mr-2 }
[Download a release](https://github.com/knowhawk/architecture-landscape/releases){: .btn .fs-5 .mb-4 .mb-md-0 }

It is an original work: NAF and ArchiMate are its two sources of inspiration, not standards it claims to comply with. Every borrowing is cited (document and section) and every deviation is documented.

## What it contains

One Archi model, **Architecture Landscape**, organised along the four zones of the NAF architecture landscape (NAF v4.1, ch. 2, §§ 2.15–2.20):

| NAF zone | In the template |
|---|---|
| Workspace | Git working branches of your instance |
| Reference Libraries | ArchiMate and NAF metamodels, Viewpoints and Concerns, Reference Architectures, 44 NAF Viewpoint Guides |
| Architecture Repositories | The architecture content of your enterprise; approved content is on `main` |
| Registers | Reports written by the jArchi scripts |

- **NAF Viewpoint Guides**: one guide view per NAF viewpoint in scope, with its purpose, concerns, scope, modelling rules and deviations.
- **Specialisations**: NAF concepts are carried by Archi specialisations on the ArchiMate element or relationship whose meaning fits best.
- **jArchi scripts**: create views and scope folders, check the rules of the template, write registers.
- **Tools**: `compare_ids.py` checks that an instance can be updated from a release.

## Where to start

| You want to… | Read |
|---|---|
| Understand the template | [Introduction](user-guide/01-introduction.md) and [Concepts](user-guide/02-concepts.md) |
| Create your instance | [Getting started](user-guide/03-getting-started.md) and [Hosting an instance](user-guide/04-hosting-an-instance.md) |
| Model your architecture | [Modelling](user-guide/05-modelling.md) and [Properties](user-guide/06-properties.md) |
| Work in a team | [Version control](user-guide/07-version-control.md) |
| Check your model | [Scripts](user-guide/08-scripts.md) |
| Move to a new release | [Updating to a new release](user-guide/09-updating.md) |
| Get an overview in slides | [Presentations](presentations/index.md) |

The [CHANGELOG](https://github.com/knowhawk/architecture-landscape/blob/main/CHANGELOG.md) lists the changes of each release. Report problems and suggestions on the [issues page](https://github.com/knowhawk/architecture-landscape/issues); never attach a model that describes your organisation.
