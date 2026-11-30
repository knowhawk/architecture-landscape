---
title: "A. Structure of the Model"
parent: User Guide
nav_order: 11
---

# Appendix A. Structure of the model

This appendix lists the folders of the template (version 0.7). Each folder carries a documentation text in the model.

## A.1 Element folders

Every root folder has the same two sub-folders:

```
<Root folder>
├── Reference Libraries          not modified in an instance
│   ├── ArchiMate Metamodel      one generic element per ArchiMate type
│   ├── NAF Metamodel            one element per element specialisation (56)
│   ├── (Viewpoints, Concerns)   see below
│   └── Reference Architectures  empty, for reference architectures you adopt
└── Architecture Repositories    your architecture content
    └── <one folder per element type>
        └── <one folder per specialisation, when the type has at least two>
```

`Viewpoints` is in `Business / Reference Libraries`, `Concerns` in `Motivation / Reference Libraries`, and `Viewpoints and Concerns` in `Relations / Reference Libraries`.

### Architecture Repositories, by root folder

Folders are listed in the order of the model: active structure, behaviour, passive structure. Sub-folders per specialisation are in brackets; an element without specialisation stays at the root of its type folder.

| Root folder | Type folders (specialisation sub-folders) |
|---|---|
| Strategy | Resources · Capabilities · Value Streams · Courses of Action |
| Business | Business Actors (Actors, Organizations, Persons) · Business Roles (Posts, Roles) · Business Collaborations · Business Interfaces · Business Processes (Architecture Methodologies, Correspondence Methods, Operational Activities) · Business Functions (Business Operations, Resource Functions) · Business Interactions · Business Events (Logical Events, Resource Events) · Business Services · Business Objects (Achieved Metrics, Architecture Description Elements, Contextual Data, Desired Metrics, Information Objects, Measures, Metadata, Service Function Parameters, Service Operation Parameters) · Contracts · Representations · Products (Architecture Descriptions, Service Groups) |
| Application | Application Components (Applications, Logical Applications) · Application Collaborations · Application Interfaces · Application Functions (Application Operations, Resource Functions) · Application Interactions · Application Processes · Application Events · Application Services · Data Objects |
| Technology & Physical | Nodes · Devices · System Software · Technology Collaborations · Technology Interfaces · Paths · Communication Networks · Technology Functions (Technology Operations, Resource Functions) · Technology Processes · Technology Interactions · Technology Events · Technology Services · Artifacts · Physical Elements: Equipment, Facilities, Distribution Networks, Materials (Energy, Logical Energy, Logical Materials) |
| Motivation | Stakeholders · Drivers (Concerns, Rationales) · Assessments · Goals · Outcomes · Principles · Requirements (Assessment Criteria, Effectiveness Criteria, Logical Specifications, Service Policies) · Constraints · Meanings · Values |
| Implementation & Migration | Work Packages · Implementation Events (Architecture Milestones, Milestones) · Deliverables · Plateaus · Gaps |
| Other | Locations · Groupings (Capability Configurations, Capability Groups, Libraries, Nodes) |
| Relations | No sub-folder: all your relationships |

Concerns specific to your enterprise are Drivers specialised `Concern`, in `Motivation / Architecture Repositories / Drivers / Concerns`.

## A.2 View folders

```
Views
├── 0 Read Me                       short reminder of the rules
├── Reference Libraries
│   ├── ArchiMate Metamodel         overview views of the generic elements, by layer
│   ├── NAF Metamodel               superstructure views, the list of specialisations and the relationship patterns
│   └── NAF Viewpoint Guides        44 guides, by grid row
│       ├── C Concepts
│       ├── S Service Specifications
│       ├── L Logical Specifications
│       ├── P Physical Resource Specifications
│       └── A Architecture Foundation
├── 1 Enterprise
│   └── C Concepts · S Service Specifications · L Logical Specifications ·
│       P Physical Resource Specifications · A Architecture Foundation
├── 2 Domain      / <Domain>    / the five grid-row folders
├── 3 Programme   / <Programme> / the five grid-row folders
└── 4 Project     / <Project>   / the five grid-row folders
```

The level folders contain no view in the template. Each grid-row folder of `1 Enterprise` lists, in its documentation, the viewpoints of its row. The cross-row viewpoints are filed in the row where NAF lists them: C1-S1 in S, L2-L3 in L, L4-P4 in P.

## A.3 Model properties

| Property | Value | Change it? |
|---|---|---|
| `Template Name` | Architecture Landscape | No |
| `Template Version` | Version of the template the instance follows | Only when you update ([chapter 9](09-updating.md)) |
| `Framework` | NAF v4.1 / ArchiMate 3.2 | No |
| `License` | CC BY 4.0 (licence of the template) | No |
| `Organization` | `<Organization>` in the template: your organisation | Yes, when you create the instance |
| `Model Owner` | `<Name>` in the template: owner of the instance | Yes |
