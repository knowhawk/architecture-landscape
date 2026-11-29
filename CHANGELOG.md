# Changelog

All notable changes to the Architecture Landscape template are documented here. Versions follow [Semantic Versioning](https://semver.org/): 0.x releases are initial development; 1.0 will cover the whole NAF grid in scope.

## [0.7] – 2026-11-29

### Added
- User guide (`docs/user-guide/`): introduction, concepts, getting started, hosting an instance, modelling, properties, version control, scripts, updating to a new release, troubleshooting, and an appendix on the structure of the model. Examples use Example Library Network, a fictitious organisation.
- Presentations (`docs/presentations/`, PDF): *NAF v4.1 in Architecture Landscape*, *ArchiMate in Architecture Landscape*, *Using Architecture Landscape*.
- Check Properties: Architecture Status must be one of Draft, For Review, Approved, Superseded, Withdrawn, and is set only on an Architecture Work Product (errors); a Change Reference left on Active or Retired content is reported (warning).
- Check Views: a grid-row folder still carrying a name changed by a release is reported with its new name (warning), instead of an error.
- Pull request template: checklist line on Architecture Status.

### Changed
- Grid row A renamed **A Architecture Foundation**, its name in NAF v4.1 (it was *A Architecture Meta-Data*, an earlier NAF name): folders, folder documentation, View location in the Notes of guides A1 to Ar, property NAF Grid Row, Read Me. The viewpoint A7 keeps its name, *A7 Architecture Metadata*.
- Read Me, section 5: Change Reference names the change in progress and is removed when the content becomes Active or Retired (the history is in Git); Architecture Status takes one of five values, on an Architecture Work Product only, and is set to Approved in the pull request.
- Read Me, section 7, and README: S6, L6 and P6 are on hold, as they call for sequence diagrams that Archi does not provide.
- Guide A5: list of Architecture Status values.
- README: Documentation section (user guide, presentations), three release files, links to the user guide, issues page, licence of the logo.
- Template Version 0.7; Read Me title.

### Fixed
- 0.6 notes below: the description of instances updated from 0.5 said that removed connections may remain; the test showed they are deleted.

### Notes
- Generated incrementally from 0.6: all identifiers of elements, relationships, views and folders are unchanged (checked with `tools/compare_ids.py`).
- **Instances updated from 0.6**: the import renames the row A folders of the template (guides and `1 Enterprise`). Rename by hand the folders `A Architecture Meta-Data` you created under your domain, programme and project folders; *Check Views* reports those that contain views.
- Scripts Check Conventions, Register Standards and Relationship Matrix are not in this release.

### Known issues
- The Archi Validator reports 29 unused relationships: the relationships of guides S2, S4 and P1 removed from their diagrams in 0.6 (rule kept in the guide notes). The warnings are harmless and already appeared in 0.6; to be fixed in 0.8.

## [0.6] – 2026-11-25

### Added
- jArchi scripts (`scripts/`, MIT licence): New View from Guide, New Scope Folder; Check Metamodel Links, Check Views, Check Properties, Run All Checks; Register Viewpoint Usage, Register Lifecycle (CSV and Markdown). Tested with Archi 5.11 and jArchi 1.12.
- `tools/compare_ids.py` (MIT licence): checks that an instance shares the identifiers of a release.
- Documentation of the Architecture Repositories zone: list of the viewpoints of each grid-row folder of 1 Enterprise, creation rules for views, rule on generic metamodel elements in the element folders.

### Changed
- Release files: each release now provides `Architecture_Landscape_<version>.archimate`, the model to open and save under your own name for an instance that can be updated by import, besides the `.architemplate` for a stand-alone model.
- Read Me, section 3 (How to start) and section 8 (Reference Libraries maintenance): update by **Import › Another Model** from the `.archimate` of a release, option *Update existing objects and folders* only.
- Guide C1-S1 moved to the folder S Service Specifications, where NAF lists it (same identifier).
- Readability of the 44 guide diagrams: visible loops for reflexive relationships, Viewpoint-to-Concern associations drawn as a comb, one routing lane per connection, wider gutters where needed.
- Guides S2, S4 and P1 draw each relationship pattern of their table once instead of all its combinations (45 connections removed from these diagrams; the relationships remain in the model and the rules in the guide notes).
- README: Getting started, updating an instance, scripts and tools; dual licence (CC BY 4.0 for the template, MIT for code).
- Template Version 0.6; Read Me title.

### Notes
- Generated incrementally from 0.5: all identifiers of elements, relationships, views and folders are unchanged; only the 45 diagram connections above are removed.
- Instances updated from 0.5 by import (*Update existing objects and folders*): guide diagrams are replaced by those of 0.6, including the removed connections and the move of C1-S1; checked with `tools/compare_ids.py` (100 % of identifiers kept, no duplicate other than same-name folders). (Corrected in 0.7.)

## [0.5] – 2026-11-23

### Added
- 8 NAF Viewpoint Guides completing row P: P2 Resource Structure, P3 Resource Connectivity, P4 Resource Functions, L4-P4 Activity to Function Mapping, P5 Resource States, P7 Data Model, P8 Resource Constraints and Pr Resource Roadmap (P6 is out of scope). The grid in scope is now complete: 44 guides.
- 8 Viewpoint elements and 36 Concern elements (139 Concerns in total), with their associations.
- Relationships between metamodel elements used by the new guides, including the specialised relationship Resource Flow.

### Changed
- Read Me, section 5: Attribute extended to data entities; new Physical Characteristic property; Protocol and Standard on Flow relationships; Readiness Level on the Milestone.
- Documentation of the Concerns shared by several viewpoints.
- Template Version 0.5; Read Me title.

### Notes
- Generated incrementally from 0.4: all existing identifiers, elements, relationships and views are unchanged.
- Row P guides are light guides: they draw a representative set of physical resources; the other types follow the same rules (P1).

## [0.4] – 2026-11-22

### Added
- 8 NAF Viewpoint Guides completing row L: L2 Logical Structure, L2-L3 Logical Concept, L3 Logical Interactions, L4 Logical Activities, L5 Logical States, L7 Information Model, L8 Logical Constraints and Lr Logical Roadmap (L6 is out of scope).
- 8 Viewpoint elements and 32 Concern elements (103 Concerns in total), with their associations.
- Relationships between metamodel elements used by the new guides, including the specialised relationships Needline and Operational Flow, and associations to relationships for conveyed resources.

### Changed
- Read Me, section 5: event rule for state transitions (triggering for a behaviour, association for an active resource) and Attribute property for information entities.
- Documentation of the Concerns shared by several viewpoints.
- Template Version 0.4; Read Me title.

### Notes
- Generated incrementally from 0.3: all existing identifiers, elements, relationships and views are unchanged.
- L4 is a light guide: traces to services and physical resources are allowed but not drawn.

## [0.3] – 2026-11-22

### Added
- 7 NAF Viewpoint Guides completing row S: S2 Service Structure, S3 Service Interfaces, S4 Service Functions, S5 Service States, S7 Service Interface Parameters, S8 Service Constraints and Sr Service Roadmap (S6 is out of scope).
- 7 Viewpoint elements and 17 Concern elements (71 Concerns in total), with their associations.
- Relationships between metamodel elements used by the new guides.
- Property convention for states, modes and transitions: repeated keys State, Initial State, Mode and State Transition ("<from> -> <to> [<event>]"), applied first in S5.

### Changed
- Read Me, section 5: property convention for states, modes and transitions.
- Read Me, section 8: procedure to update the Reference Libraries of an instance by import.
- Cr Capability Roadmap: NAF Steps corrected to AV, AD, AE, MP.
- Documentation of the Concerns shared by several viewpoints.
- Template Version 0.3; Read Me title.

### Notes
- Generated incrementally from 0.2: all existing identifiers, elements, relationships and views are unchanged.

## [0.2] – 2026-11-21

### Added
- 8 NAF Viewpoint Guides completing row C: C2 Enterprise Vision, C3 Capability Dependencies, C4 Standard Processes, C5 Effects, C7 Performance Criteria, C8 Planning Constraints, Cr Capability Roadmap, and C1-S1 Service to Capability Mapping.
- 8 Viewpoint elements and 16 Concern elements (54 Concerns in total), with their associations.
- 47 relationships between metamodel elements used by the new guides.

### Changed
- Documentation of the Concerns shared by several viewpoints (e.g. Capability Planning and Management, Service Planning).
- Template Version 0.2; Read Me title.

### Notes
- Generated incrementally from 0.1: all existing identifiers, elements, relationships and views are unchanged.

## [0.1] – 2026-11-20

First release.

### Added
- Single Archi model **Architecture Landscape**, structured along the four zones of the NAF v4.1 architecture landscape: Reference Libraries and Architecture Repositories in the model, Workspace as Git branches, Registers as jArchi reports.
- **Reference Libraries**
  - ArchiMate Metamodel: 60 generic elements (one per ArchiMate 3.2 type, default meaning of the type) and 139 relationships, with one overview view per layer and a complete view.
  - 60 specialisations (56 on elements, 4 on relationships) and a NAF Metamodel of 56 elements, one per element specialisation.
  - 13 Viewpoint elements and 38 Concern elements.
  - 13 NAF Viewpoint Guides: row A (A1–A8, Ar) and column 1 (C1, S1, L1, P1).
  - 3 superstructure views (active resources, behaviour, passive resources) and an overview of the NAF Metamodel.
  - Empty Reference Architectures folders.
- **Architecture Repositories**: element folders per type, with sub-folders per specialisation; view folders by level (1 Enterprise, 2 Domain, 3 Programme, 4 Project) and by NAF grid row.
- View **0 Read Me**: purpose, structure, how to start, modelling rules, properties, version control, adaptations of NAF, maintenance of the Reference Libraries.
- Model properties: Template Name, Template Version, Framework, Organization, Model Owner, License.

### Known limitations
- Layout of generated diagrams, especially relationships, to be improved progressively.
- 31 NAF Viewpoint Guides remain to be written (rows C, S, L, P, columns 2 to r).
- jArchi controls and reports not yet provided.
