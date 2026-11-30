---
title: "8. Scripts"
parent: User Guide
nav_order: 8
---

# 8. Scripts

The template comes with jArchi scripts that create views and folders, check the rules of the template and produce registers. [Chapter 3](03-getting-started.md) explains how to install them.

## 8.1 Overview

| Folder | Script | Purpose | Changes the model |
|---|---|---|---|
| Create | New Scope Folder | Creates a domain, programme or project folder with its five grid-row folders | Yes |
| Create | New View from Guide | Creates an empty view from a guide, in the right folder, with its properties | Yes |
| Create | Tidy Folders | Moves the elements and relationships that Archi left at the root of their folders into the Architecture Repositories zone | Yes (moves only) |
| Check | Check Metamodel Links | Finds links between your content and the generic elements of the metamodels | No |
| Check | Check Views | Checks the name, folder and properties of your views | No |
| Check | Check Properties | Checks the properties of your elements and relationships | No |
| Check | Check Conventions | Checks where your elements are filed, their names and their documentation | No |
| Check | Run All Checks | Runs the four checks and prints a summary | No |
| Registers | Register Viewpoint Usage | Lists your views and the viewpoints in use | No |
| Registers | Register Lifecycle | Lists your content by lifecycle status and change reference | No |
| Registers | Register Standards | Lists the standards, profiles and protocols of your content | No |
| Registers | Relationship Matrix | Shows the relationships from the elements of one type to those of another | No |

Before running a script, select your model, or any object of it, in the Models Tree. The scripts read the structure of the template from the model itself (guides, grid-row and level folders): they keep working with later releases without change. If you rename the folders `Reference Libraries` or `NAF Viewpoint Guides`, they stop with a message.

The scripts that create or move objects can be undone with *Edit › Undo*, like any change made in Archi.

## 8.2 New Scope Folder

1. Choose the level: `2 Domain`, `3 Programme` or `4 Project` (the levels that hold scope folders).
2. Type the name of the domain, programme or project.

The script creates the folder, documented, with its five grid-row folders, each documented. It stops if a folder of that name already exists under the level.

## 8.3 New View from Guide

| Step | You choose or type | Notes |
|---|---|---|
| 1 | The viewpoint | The list is read from the guides |
| 2 | The level | `1 Enterprise` to `4 Project` |
| 3 | The scope | Only for `2 Domain`, `3 Programme` and `4 Project`; create the scope first with *New Scope Folder* |
| 4 | The subject | The view is named `<code> <Subject>` |
| 5 | The architecture state | `As-Is`, `Transition` or `To-Be` |
| 6 | The enterprise phase | Only for Transition and To-Be: choose a Plateau of your model, or type a name |
| 7 | The programme | Only for project views; leave empty if none |

The script creates an **empty** view in the grid-row folder of the viewpoint, sets `NAF Viewpoint`, `Architecture State`, `Enterprise Phase`, `Programme` and `ArchiMate Viewpoint`, copies the purpose of the guide into the documentation of the view, and opens it. It does not copy the diagram of the guide: build the view with your own content, following the guide. If the grid-row folder is missing, the script creates it; if a view of the same name exists, it asks before creating another one.

## 8.4 Tidy Folders

Archi creates every element at the root of its root folder (for example `Business`) and every relationship at the root of `Relations`, whatever the folders of the template. After modelling by hand, run *Create › Tidy Folders*:

- an element goes to the folder of its type in the Architecture Repositories zone, or to the sub-folder of its specialisation when there is one (for example `Business / Architecture Repositories / Business Actors / Organizations`);
- a relationship goes to `Relations / Architecture Repositories`.

The script first tells you how many elements and relationships it will move, and asks for confirmation; then it lists each move in the console. It moves only the content that is outside the Architecture Repositories zone, which *Check Conventions* reports as errors. It never touches the Reference Libraries, the views or the folders, and it creates or deletes nothing. An element filed in the zone but in another folder (a warning of *Check Conventions*) is left where it is: move it yourself if needed.

## 8.5 Checks

The checks never change the model. They look at your architecture content only: the Reference Libraries are left aside. Each message is printed in the jArchi console:

```
ERROR [Properties] 'Self-Service Kiosk' (application-component, Application / Architecture Repositories / Application Components): Change Reference is required when Lifecycle Status is Planned
```

- **ERROR** (red): a rule of the template is broken. Fix it before a pull request.
- **WARNING** (orange): something to review. It does not block a pull request.

The object is given by its name (or *source -> target* for an unnamed relationship), its type and its folder: use them to find it in the Models Tree.

*Run All Checks* ends with `Total: <n> error(s), <n> warning(s)` and, when there is no error, `ready for a pull request`.

### Check Metamodel Links

| Message | Level | How to fix |
|---|---|---|
| relationship between architecture content and the generic element '…' | Error | Delete the relationship; relate your element to an element of your own, with the right specialisation ([chapter 5](05-modelling.md)) |
| the view shows the generic element '…' (or relationship) | Error | Delete the object from the view (*Delete* in the diagram, not in the Models Tree) |

### Check Views

| Message | Level | How to fix |
|---|---|---|
| not in a grid-row folder (…) | Error | Move the view to the grid-row folder of its level and scope |
| folder '…' was renamed '…' in template … : rename it | Warning | Rename your grid-row folder as the release did ([chapter 9](09-updating.md)) |
| another view has the same name in this folder | Warning | Rename one of the views |
| name is not '\<code\> \<Subject\>' | Error | Rename the view: code, one space, subject |
| property NAF Viewpoint is missing | Error | Add the property with the code of the viewpoint |
| code in the name (…) differs from NAF Viewpoint (…) | Error | Correct the name or the property |
| NAF Viewpoint '…' is not the code of a guide | Error | Use the code of a viewpoint in scope (see the guides) |
| … belongs in grid row '…', not '…' | Error | Move the view to the grid-row folder of its viewpoint |
| property Architecture State is missing / is not one of … | Error | Set `As-Is`, `Transition` or `To-Be` |
| property Enterprise Phase is required for a … view | Error | Set the name of the Plateau the view aims at |
| Enterprise Phase is set on an As-Is view | Warning | Remove it, or change the state of the view |
| Enterprise Phase '…' is not the name of a Plateau | Warning | Create the Plateau, or correct the name |
| property Programme is meant for project views | Warning | Remove it from views that are not under `4 Project` |
| Programme '…' has no folder under 3 Programme | Warning | Create the programme with *New Scope Folder*, or correct the name |

### Check Properties

| Message | Level | How to fix |
|---|---|---|
| numbered key '…': repeat the key '…' instead | Warning | Rename the key without its number ([chapter 6](06-properties.md)) |
| '…' must have a single value | Error | Keep one line for this key |
| '…' value '…' looks like a list: one value per key | Warning | Split the value into several lines of the same key |
| Lifecycle Status '…' is not one of … | Error | Use one of the five values |
| Change Reference is required when Lifecycle Status is … | Error | Add the identifier of the change |
| Change Reference is set on Active (or Retired) content | Warning | Remove it: the change is done |
| '…' is set on a relationship only when it is a Flow | Error | Move `Protocol` or `Standard` to a Flow, or to the element |
| Initial State '…' is not a declared State | Error | Declare it as `State`, or correct it |
| State Transition '…' is not '\<From\> -> \<To\> [\<Event\>]' | Error | Correct the format (spaces around `->`) |
| State Transition '…': '…' is not a declared State | Error | Declare the state as `State` |
| State Transition '…': no Event element named '…' | Error | Create the event, or correct its name |
| event '…' is not linked to this element by triggering (or association) | Warning | Add the relationship ([chapter 6](06-properties.md), section 6.4) |
| Attribute '…' is not '\<name\>: \<type\>' | Error | Correct the format |
| Attribute is meant for an Information Object… | Warning | Set the specialisation `Information Object` on the Business Object |
| Attribute is set only on an Information Object or a Data Object | Error | Move the attribute to the right element |
| Physical Characteristic '…' is not '\<name\>: \<value\>' / is set only on a Data Object | Error | Correct the format or the element |
| Architecture Status '…' is not one of … | Error | Use one of the five values |
| Architecture Status is set only on an Architecture Work Product | Error | Move it to the work product |
| Readiness Level is set only on a Milestone | Error | Move it to the Milestone that defines the level |

### Check Conventions

Folders are read from the model: the check follows the folders of your release of the template.

| Message | Level | How to fix |
|---|---|---|
| not in the Architecture Repositories zone: move it to '…' (Create > Tidy Folders moves it) | Error | Run *Create › Tidy Folders*, or move the element or relationship from the root folder, where Archi creates it, to the Architecture Repositories zone ([chapter 5](05-modelling.md)) |
| not in the folder of its type: move it to '…' | Warning | Move the element to the folder of its type |
| not in the folder of its specialisation: move it to '…' | Warning | Move the element to the sub-folder of its specialisation |
| has no specialisation but is in the folder '…' of a specialisation | Warning | Set the specialisation, or move the element to the folder of its type |
| specialisation '…' is not defined by the template for the type … | Warning | Use a specialisation of the template, on the type the template gives it; keep your own only if your organisation decided so. A release may move a specialisation to another type: follow the CHANGELOG (template 0.9 moved `Service Group` from Product to Grouping, [chapter 9](09-updating.md)) |
| name is empty | Error | Name the element or the view |
| name is not in Title Case ('…') | Warning | Start each word with a capital letter. Articles, conjunctions and prepositions may stay in lower case except as first word: *a, about, above, across, after, against, along, among, an, and, around, as, at, before, behind, below, beneath, beside, between, beyond, but, by, despite, during, except, for, from, in, inside, into, near, nor, of, off, on, onto, or, outside, over, past, per, since, the, through, to, toward, towards, under, until, upon, via, vs, with, within, without*. Words starting with a digit or a sign are accepted |
| element (view, folder) has no documentation | Warning | Add a short documentation text |

Junctions are only checked for their folder. Relationships are not checked for their names: they stay unnamed unless the name adds information. The singular form of names is not checked: review it yourself.

## 8.6 Registers

Registers are the *Registers* zone of the architecture landscape ([chapter 2](02-concepts.md)). Each register script asks for an output folder and writes two files named with the date of the day:

| Script | CSV file (one line per…) | Markdown file |
|---|---|---|
| Register Viewpoint Usage | `viewpoint-usage-<date>.csv`: view, with level, scope, grid row, viewpoint, state, phase, programme | Matrix level and scope × viewpoint, with the number of views per state (A, T, B) |
| Register Lifecycle | `lifecycle-<date>.csv`: element or relationship with a `Lifecycle Status`, with its change reference, type, specialisation, folder and number of views | Count by status, and portfolio of changes (change reference × status) |
| Register Standards | `standards-<date>.csv`: object and value of `Standard`, `Standard Group`, `Profile` or `Protocol` (Flow relationships included), with type, specialisation, folder, lifecycle status and number of views | Objects per standard, profile or protocol (viewpoint A8); then, for information only, the Active elements without any standard |
| Relationship Matrix | `relationship-matrix-<source>-<target>-<date>.csv`: one line per source element, one column per target element, the relationship types in the cells | The same matrix, then the sources and targets without any relationship in it |

*Relationship Matrix* first asks for the source type and the target type (a specialisation counts as a type, for example *Logical Application (Application Component)*), then whether to limit the matrix to the elements shown in the views of one level or scope folder. Relationships are read from source to target only.

The CSV files are UTF-8, comma-separated. If Excel shows a register in a single column (for example with French or Belgian regional settings), open it with *Data › From Text/CSV* instead of a double-click.

Keep the registers outside the model: they are snapshots of a version of the model. Produce them on `main`, for example at each baseline ([chapter 7](07-version-control.md)).

## 8.7 Licence and changes

The scripts are licensed under the MIT licence (`scripts/LICENCE`). You may adapt them to your organisation. Keep your changes in a separate folder: a new release of the template replaces the scripts of the template.
