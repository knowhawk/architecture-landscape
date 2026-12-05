---
title: "6. Properties"
parent: User Guide
nav_order: 6
---

# 6. Properties

The template records several NAF concepts as **properties** of elements, relationships and views instead of separate elements: states, attributes, standards, lifecycle… This chapter gives the exact format of each property. The script *Check Properties* checks most of them ([chapter 8](08-scripts.md)).

## 6.1 General rules

- Properties are set in the *Properties* view of the selected object, tab *Properties*.
- Key names are written exactly as below, including capitals and spaces.
- **One value per key.** A property that can have several values is a **repeated key**: one line per value, all with the same key. Never put a list in one value, and never number the keys (`State 1`, `State 2`).
- Properties can be set on relationships too: Archi shows them in the *Properties* tab of the relationship.

| ✔ Right | ✘ Wrong |
|---|---|
| `State` = `Open` | `State` = `Open, Closed` |
| `State` = `Closed` | `State 2` = `Closed` |

To show a property on a diagram, use a label expression (*Properties* view, tab *Label*). `${property:<key>}` shows the first value; `${properties:<separator>:<key>}` shows every value of a repeated key.

## 6.2 View properties

| Key | Values | Required | Example |
|---|---|---|---|
| `NAF Viewpoint` | Code of the viewpoint, identical to the code in the view name | Always | `C1` |
| `Architecture State` | `As-Is`, `Transition`, `To-Be` | Always | `To-Be` |
| `Enterprise Phase` | Name of the Plateau the view aims at | Transition and To-Be views | `Digital Library 2028` |
| `Programme` | Name of the programme of a project view | Optional | `Digital Library` |
| `ArchiMate Viewpoint` | Name of the ArchiMate viewpoint of reference | Optional | `Capability Map` |

*New View from Guide* sets these properties for you; *Check Views* checks them.

## 6.3 Lifecycle

| Key | Values | Carried by |
|---|---|---|
| `Lifecycle Status` | `Planned`, `In Implementation`, `Active`, `Phasing Out`, `Retired` (one value) | Any element or relationship |
| `Change Reference` | Identifier of the change request or initiative (one value) | Content whose status is `Planned`, `In Implementation` or `Phasing Out` (required); removed when the content becomes `Active` or `Retired` |

An element or relationship **without** `Lifecycle Status` is `Active`: set the property only where the lifecycle matters to your stakeholders, for example on the applications that a programme replaces.

`Change Reference` names the change **in progress** on the content, not its history: the history is in Git (the commits and pull requests of `main`). When no change is in progress, the property is empty.

The lifecycle follows the approval of changes ([chapter 7](07-version-control.md)):

1. A change is approved (merged into `main`): new content is `Planned`, content to remove is `Phasing Out`, both with their `Change Reference`.
2. Work starts: `In Implementation`.
3. Go-live: `Active` (new content) or `Retired` (removed content), and the `Change Reference` is removed; `main` is tagged.
4. Clean-up: `Retired` content that no view needs any more is deleted.

*Example.* The application *Self-Service Kiosk* of Example Library Network, approved through the change request `CR-042`: `Lifecycle Status` = `Planned`, `Change Reference` = `CR-042`.

## 6.4 States, modes and transitions

States are recorded on the element whose states they are: a service (viewpoint S5), a logical active resource (L5) or a physical active resource (P5). Modes are recorded on the function or activity that works in that mode.

| Key | Repeated | Value | Example |
|---|---|---|---|
| `State` | Yes | Name of a state, optionally prefixed by a mode: `[<Mode>: ]<State>` | `Available` · `Maintenance: Off-line` |
| `Initial State` | No | One of the declared `State` values | `Available` |
| `Mode` | Yes | Name of a mode of operation | `Normal` · `Maintenance` |
| `State Transition` | Yes | `<From> -> <To> [<Event>]` | `Available -> Out of Service [Kiosk Failure]` |

Rules:

1. Both states of a transition are declared as `State`.
2. The text between brackets is **exactly the name of an Event element** of your model. The event is linked to the element: by a **triggering** relationship when the element is a behaviour (service, function), by an **association** when it is an active resource (an event cannot trigger a structure element).
3. Use a mode prefix only when the element has several modes; declare the mode as `Mode`.
4. A physical resource uses the state names of the logical resource it implements.

To show the states on a diagram, use this label:

```
${name}
States: ${properties:, :State}
```

*Example.* The service *Self-Service Lending*: `State` = `Available`, `State` = `Out of Service`, `Initial State` = `Available`, `State Transition` = `Available -> Out of Service [Kiosk Failure]`, `State Transition` = `Out of Service -> Available [Kiosk Repaired]`; the Business Events *Kiosk Failure* and *Kiosk Repaired* trigger the service.

## 6.5 Attributes and physical characteristics

| Key | Repeated | Value | Carried by | Example |
|---|---|---|---|---|
| `Attribute` | Yes | `<name>: <type>` | Information Object (viewpoint L7), Data Object (P7) | `Loan Due Date: Date` |
| `Physical Characteristic` | Yes | `<name>: <value>` | Data Object (P7) | `Encoding: UTF-8` |

Attributes, their types and physical characteristics are not elements. Label: `${properties:, :Attribute}`.

## 6.6 Standards, profiles and protocols

| Key | Repeated | Carried by | Example |
|---|---|---|---|
| `Standard` | Yes | Any element that conforms to the standard; the Flow relationship of a resource interaction (P3) | `ISO 28560-2` |
| `Standard Group` | No | Any element that conforms to a group of standards | `Library Interoperability` |
| `Profile` | No | Any element that follows a profile (a selection of standards and options) | `Library RFID Profile` |
| `Protocol` | Yes | The active resource that implements the protocol (System Software, Device, Communication Network…); the Flow relationship of a resource interaction (P3) | `HTTPS` |

The viewpoint A8 shows the elements with their standards (label `${property:Standard}`); the guide P3 explains protocols on flows.

## 6.7 Readiness level and architecture status

| Key | Repeated | Carried by | Meaning |
|---|---|---|---|
| `Readiness Level` | No | A Milestone (Implementation Event specialised `Milestone`) of a roadmap (Cr, Sr, Lr, Pr) | The readiness level the milestone defines; the elements that reach it are associated with the milestone |
| `Architecture Status` | No | An Architecture Work Product (Deliverable specialised `Architecture Work Product`, viewpoints A5 and Ar) | Its usability and approval status: one of the values below |

`Architecture Status` takes one of five values. NAF gives no list (NAF v4.1, ch. 3, A5): this list is a choice of the template, consistent with approval by Git ([chapter 7](07-version-control.md)).

| Value | Meaning | In Git |
|---|---|---|
| `Draft` | Being written, not usable yet | On a working branch |
| `For Review` | Submitted for review | Pull request open |
| `Approved` | Approved and usable | Set in the pull request, just before the merge into `main` |
| `Superseded` | Replaced by a newer work product, kept for history | Merged into `main` |
| `Withdrawn` | Withdrawn without replacement, no longer to be used | Merged into `main` |

*Example.* The architecture work product *Digital Library Target Architecture* of Example Library Network is submitted for review: `Architecture Status` = `For Review`. The reviewer approves it; the author sets `Approved` in the pull request, which is then merged.

## 6.8 Summary of checks

| Rule | Checked by |
|---|---|
| View name, `NAF Viewpoint`, folder, `Architecture State`, `Enterprise Phase`, `Programme` | *Check Views* |
| `Lifecycle Status` values, `Change Reference` required (error) or left on `Active` and `Retired` content (warning) | *Check Properties* |
| `State`, `Initial State`, `State Transition` format, declared states, existing and linked events | *Check Properties* |
| `Attribute` and `Physical Characteristic` format and carriers | *Check Properties* |
| `Readiness Level` on Milestones only; `Protocol` and `Standard` on Flow relationships only | *Check Properties* |
| `Architecture Status` values, on Architecture Work Products only | *Check Properties* |
| Numbered keys, values that look like lists | *Check Properties* (warnings) |

## 6.9 Properties of your organisation

You may add your own properties, for example a link to the configuration management database: `CMDB Link` = `https://cmdb.example.org/ci/12345`. The checks ignore them.

- Do not reuse a key name of the template.
- Do not end a key with a number: *Check Properties* reports `Standard 2` as a numbered key.
- Set them only on the content of the Architecture Repositories, never on objects of the Reference Libraries: the Reference Libraries are not modified in an instance ([chapter 9](09-updating.md), section 9.6).
