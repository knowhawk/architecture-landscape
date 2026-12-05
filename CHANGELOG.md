# Changelog

All notable changes to the Architecture Landscape template are documented here. Versions follow [Semantic Versioning](https://semver.org/), applied to what an instance depends on: see the [versioning policy](docs/user-guide/09-updating.md#97-versioning-policy). 0.x releases were initial development.

## [1.0] – 2026-12-05

### Added
- User guide: section 9.7 *Versioning policy* (what makes a major, minor or patch release; stable identifiers; deprecation before removal); section 6.9 *Properties of your organisation*; personal access token settings for GitHub, Azure DevOps and GitLab (4.4).

### Changed
- User guide: an empty repository must be created without any file, and the first *Publish Changes…* fails otherwise (4.2, 10.4); platform folders such as `.azuredevops/` sit next to the model (4.5); the import never deletes (9.2); introduction to versions (1.5).
- User guide: six screenshots (3.2, 3.4, 3.5, 4.2, 7.3, 9.2); 3.4 says how to recognise a scripts folder set one level too low; 3.5 uses *Tidy Folders* to store the new capabilities.
- Read Me: section 8 says that the import never deletes, and what a version number promises; title v1.0.
- Presentations: up to date with 0.8, 0.9 and 1.0 (Check Conventions, Tidy Folders, the four registers, mapping figures, hosting, updating).
- Template Version 1.0.

## [0.9] – 2026-11-30

Release candidate. The template was validated by modelling a fictitious example (a network of public libraries) with it: the 20 views recommended by NAF v4.1 for the steps Establish Architecture Landscape (AL) and Architecture Vision (AV), at enterprise level, without changing the template. The changes below come from that validation.

### Added
- Script *Create › Tidy Folders*: moves the elements and relationships that Archi creates at the root of their folders into the Architecture Repositories zone (folder of the type or of the specialisation; `Relations / Architecture Repositories`). The C1 message of *Check Conventions* points to it.
- Sub-folder `Service Groups` in `Other / Architecture Repositories / Groupings`.
- User guide: section 8.4 *Tidy Folders*; section 9.3 *What a release removes*, with the steps to follow after importing 0.9 and a checklist (also in the pull request template), since the checks cannot see what a migration leaves behind; distinct names for the Groupings of different specialisations (5.3); concerns of reference and concerns of the enterprise, with an example (5.7); meaning of an element without `Lifecycle Status` (6.3).

### Changed
- The specialisation `Service Group` is a Grouping instead of a Product, as `Capability Group`: NAF v4.1 ch. 5 defines both concepts alike, and the NAF ArchiMate Implementation Guide gives no reason for the Product (§ 13.2-13.3). New element in `Other / Reference Libraries / NAF Metamodel / Groupings`; guide S1 updated, with the deviation documented in its note; views *S1 Service Taxonomy* and *00 NAF Specialisations* updated.
- `Business / Architecture Repositories / Products` has no specialisation sub-folder any more: Products carry only *Architecture Description*.
- Guide P1: assigning a physical resource to a resource function of its layer is optional (it was required for every resource, which is heavy at enterprise level).
- Read Me: an element without `Lifecycle Status` is Active (section 5); reuse the reference Concerns (section 4); run *Tidy Folders* after modelling by hand (section 4); title v0.9.
- *Check Conventions*: a specialisation is checked with its concept type (C6); articles, conjunctions and prepositions such as *between*, *under*, *over*, *without* may stay in lower case (C5).
- User guide: applies to 0.9 and later; appendix A (folders of Products and Groupings); 9.6 (specialisations are matched by name and type; removed objects are not removed from an instance).
- Pull request template: checklist for a template update in an instance.
- Template Version 0.9.

### Removed
- The Product element `Service Group` of the NAF Metamodel, its four relationships and its specialisation.
- The sub-folders `Architecture Descriptions` and `Service Groups` of `Business / Architecture Repositories / Products`.

### Notes
- Instances: the import adds and updates but never deletes. After importing 0.9, follow the user guide, section 9.3 *What a release removes*: delete the old Product `Service Group` of the NAF Metamodel, convert your own service groups to Groupings (*Set Concept Type*), delete the old specialisation, and empty and delete the two sub-folders of Products. *Check Conventions* reports the service groups still using the old specialisation.

## [0.8] – 2026-11-30

### Added
- Documentation website (GitHub Pages, built by Jekyll from `docs/` with the theme Just the Docs): https://knowhawk.github.io/architecture-landscape/ — home page, user guide with search, presentations.
- View *01 NAF Relationship Patterns* (Views / Reference Libraries / NAF Metamodel): the 22 NAF Metamodel relationships that the viewpoint guides state in their notes without drawing them.
- Script *Check Conventions*, also run by *Run All Checks*: elements and relationships outside the Architecture Repositories zone (error); elements outside the folder of their type or specialisation; empty names (error); names not in Title Case; elements, views and folders without documentation; specialisations not defined by the template.
- Script *Register Standards*: standards, standard groups, profiles and protocols of the architecture content (viewpoint A8), in CSV and Markdown.
- Script *Relationship Matrix*: relationships from the elements of one type to those of another, optionally limited to a level or scope folder, in CSV and Markdown.

### Changed
- *99 Complete Metamodel* now shows all the relationships between the generic elements, as its documentation says: the 7 Serving relationships between services are added; the reflexive connections of the three services get a visible loop.
- *Check Views* reports a grid-row folder renamed by a release once per folder, including empty folders (in 0.7, only through the views it contained).
- Specialisation sub-folders added where a type carries two specialisations, as for the other types: `Business Roles` (Posts, Roles) and `Drivers` (Concerns, Rationales). Enterprise-specific concerns now go to `Motivation / Architecture Repositories / Drivers / Concerns`.
- User guide: chapter 5 (concerns), chapter 8 (new scripts and messages), chapter 9 (renamed folders), appendix A (NAF Metamodel views, new sub-folders); it applies to 0.8 and later.
- View *0 Read Me*: section 2 says that the NAF Metamodel holds one element per element specialisation; section 8 adds *Check › Run All Checks* after an update.

### Fixed
- The Archi Validator no longer reports unused relationships (known issue of 0.7).

### Notes
- **Instances updated from 0.7**: the import adds the new sub-folders. *Check Conventions* then reports the Business Roles specialised Post or Role, and the Drivers specialised Concern or Rationale, that are still at the root of their type folder: move them to their sub-folder.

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
