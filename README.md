# Architecture Landscape

An Archi template of an enterprise architecture landscape, inspired by the **NATO Architecture Framework (NAF) v4.1** for method and structure, and modelled in **ArchiMate 3.2** with [Archi](https://www.archimatetool.com/).

It is an original work: NAF and ArchiMate are its two sources of inspiration, not standards it claims to comply with. Every borrowing is cited (document and section) and every deviation is documented.

> Status: **1.0**. The NAF grid in scope is complete, jArchi scripts are provided, a user guide and three presentations document the template, also published as a [website](https://knowhawk.github.io/architecture-landscape/), and the steps Establish Architecture Landscape and Architecture Vision have been modelled with it on a fictitious example. From 1.0, releases follow a [versioning policy](docs/user-guide/09-updating.md#97-versioning-policy). See [CHANGELOG.md](CHANGELOG.md).

## What it contains

One Archi model, **Architecture Landscape**, organised along the four zones of the NAF architecture landscape (NAF v4.1, ch. 2, §§ 2.15–2.20):

| NAF zone | In this template |
|---|---|
| Workspace | Git working branches |
| Reference Libraries | Zone of the model: ArchiMate Metamodel (one generic element per type), NAF Metamodel (one element per element specialisation), Viewpoints and Concerns, Reference Architectures, NAF Viewpoint Guides |
| Architecture Repositories | Zone of the model: the architecture content of the enterprise; approved content is on `main` |
| Registers | jArchi reports (`scripts/`): viewpoint usage, lifecycle |

- **Specialisations**: NAF concepts are carried by Archi specialisations on the ArchiMate element or relationship whose meaning fits best. A specialisation is set only when it changes the meaning.
- **NAF Viewpoint Guides**: one guide view per NAF viewpoint, named by its code (C1, A2, P1…), with its purpose, concerns, scope, modelling rules and deviations. The template contains the whole grid in scope: rows C, S, L, P and A, with C1-S1, L2-L3 and L4-P4 (44 guides; S6, L6 and P6 are on hold).
- **Views**: by architecture level (1 Enterprise, 2 Domain, 3 Programme, 4 Project), then by NAF grid row (C Concepts, S Service Specifications, L Logical Specifications, P Physical Resource Specifications, A Architecture Foundation). The template contains documented folders only: you create your views from the guides.
- **jArchi scripts** ([scripts/](scripts/README.md)): create a view from its guide or a domain, programme or project folder; check the rules of the template (metamodel links, views, properties); write the registers.
- **Tools** ([tools/](tools/README.md)): `compare_ids.py` checks that an instance can be updated from a release.

The view **0 Read Me** inside the model gives the rules in short: structure, properties, version control and adaptations of NAF.

## Documentation

- **Website**: [knowhawk.github.io/architecture-landscape](https://knowhawk.github.io/architecture-landscape/), the user guide and the presentations, with search.
- **[User guide](docs/user-guide/index.md)**: concepts, getting started, hosting an instance, modelling, properties, version control, scripts, updating and troubleshooting.
- **Presentations** (PDF):
  - [NAF v4.1 in Architecture Landscape](docs/presentations/NAF%20v4.1%20in%20Architecture%20Landscape.pdf): where each notion of NAF lives in the template;
  - [ArchiMate in Architecture Landscape](docs/presentations/ArchiMate%20in%20Architecture%20Landscape.pdf): how the template models NAF with ArchiMate 3.2 in Archi;
  - [Using Architecture Landscape](docs/presentations/Using%20Architecture%20Landscape.pdf): from a release to an approved baseline, and on to the next release.

## Getting started

Each release provides three files:

| File | Use |
|---|---|
| `Architecture_Landscape_<version>.archimate` | **Instance kept up to date (recommended).** Open it in Archi (5.11 or later), then *File › Save As* immediately under your own file name. Identifiers are kept, so later releases can be imported. |
| `Architecture_Landscape_<version>.architemplate` | **Stand-alone model.** *File › New › New Model from Template…* Archi regenerates all identifiers: the model cannot be updated by import later. |
| `Architecture_Landscape_<version>_scripts.zip` | The jArchi scripts and the tools (MIT licence). |

Then:
1. Rename the model `<Organization> - Architecture Landscape` and fill in the model properties.
2. Create one sub-folder per domain, programme or project under the view folders `2 Domain`, `3 Programme` or `4 Project`.
3. Create each view from its guide in **Views › Reference Libraries › NAF Viewpoint Guides** (copy the guide, or use the jArchi script provided).

The [user guide](docs/user-guide/03-getting-started.md) walks through these steps.

To put your instance under version control, share it with coArchi (Archi's collaboration plug-in) in a **private repository of your own organisation**. Do not fork this repository. See [Hosting an instance](docs/user-guide/04-hosting-an-instance.md).

### Updating the Reference Libraries of an instance

On a dedicated branch of your instance: **File › Import › Another Model…** with the `.archimate` of the new release (Archi cannot import an `.architemplate`), option **Update existing objects and folders** only. Then set the model property *Template Version* by hand, run the Validator and merge. This works only for instances created from an `.archimate` file of a release. The import never deletes: objects removed by a release are deleted by hand, as its CHANGELOG notes explain. Details, including folders renamed by a release, are in [Updating to a new release](docs/user-guide/09-updating.md).

From 1.0, versions follow a [versioning policy](docs/user-guide/09-updating.md#97-versioning-policy): a major release may need a manual migration, a minor release only adds, a patch only corrects, and nothing is removed without a deprecation in an earlier minor release.

`tools/compare_ids.py` checks that an instance shares the identifiers of a release (see [tools/README.md](tools/README.md)).

## Adaptations of NAF

- Viewpoints S6, L6 and P6 (sequences) are on hold: they call for sequence diagrams, as drawn by UML or BPMN tools, which Archi does not provide.
- States, modes, transitions, standards, profiles, protocols, readiness levels and architecture status are element properties, not elements. Architecture Status takes one of five values chosen by the template (NAF gives no list).
- Architecture versions and baselines are Git commits and tags, not elements.
- Where NAF turns a relationship into an element (needline, operational flow, resource flow, element correspondence), the template uses an ArchiMate relationship with a specialisation.

## Why not TOGAF?

This template draws on two sources only: NAF v4.1 for method and repository structure, and the ArchiMate 3.2 modelling language. The TOGAF® Standard was deliberately not used as a source, for three reasons:

1. **All rights reserved** – The copyright notice of The Open Group publications forbids reproducing any part without the copyright owners' prior permission. This is incompatible with an openly licensed (CC BY 4.0) work.
2. **No licence path for an individual open work** – The TOGAF Standard, 10th Edition, requires a Commercial License for commercial use. The free Non-Commercial License is offered to corporate and academic institutions; individuals are not listed.
3. **Generative AI restrictions** – Without written permission, The Open Group publications may not be used or incorporated for training or developing generative AI systems, nor in connection with using such tools to generate or synthesize content. This template is developed with AI assistance.

Sources: copyright notice of The Open Group publications; https://www.opengroup.org/legal/licensing ; https://www.opengroup.org/licensing-commercial-and-non-commercial (consulted 2026-11-16).

The terms *architecture landscape*, *reference libraries* and *architecture repositories* are used in their NAF sense, where the landscape contains the repositories.

## What about ArchiMate?

ArchiMate is used as a modelling language, as implemented by the open-source Archi tool. The ArchiMate Specification carries the same copyright notice as TOGAF, including an explicit AI use restriction. Therefore no text from it is reproduced, paraphrased or summarized in this template: ArchiMate concepts are only named and referenced by specification chapter.

The template stays on ArchiMate 3.2. For ArchiMate 4, The Open Group offers a free Non-Commercial License open to individuals, alongside an Annual Commercial License; in both cases, the AI use restriction of the copyright notice still applies unless written permission is granted.

## Contributing

Changes go through pull requests to `main`, with Archi Validator reporting no warning. See [.github/pull_request_template.md](.github/pull_request_template.md). Report problems and suggestions on the [issues page](https://github.com/knowhawk/architecture-landscape/issues); never attach a model that describes your organisation.

## Licence and trademarks

Architecture Landscape template – Copyright © 2026 Olivier Sabbe.

This template, its user guide and its presentations are licensed under the [Creative Commons Attribution 4.0 International](LICENCE) licence (CC BY 4.0).

The tools in `tools/` and the jArchi scripts in `scripts/` are licensed under the MIT licence (see the `LICENCE` file in each folder).

NAF concepts remain the property of NATO; the NAF v4.1 documents are cited by reference. ArchiMate® and TOGAF® are registered trademarks of The Open Group. Archi® is a registered trademark of Phillip Beauvoir.

The Knowhawk logo, shown in the presentations and on the website, is the property of Olivier Sabbe and is not covered by the CC BY 4.0 licence or the MIT licence.
