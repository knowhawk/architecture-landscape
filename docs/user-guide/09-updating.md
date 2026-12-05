---
title: "9. Updating to a new release"
parent: User Guide
nav_order: 9
---

# 9. Updating to a new release

New releases of the template improve the Reference Libraries: guides, metamodels, specialisations, viewpoints, concerns, folder documentation and the view **0 Read Me**. This chapter explains how to bring them into your instance without touching your architecture content.

This works only for an instance created from the `.archimate` file of a release ([chapter 3](03-getting-started.md)). A model created from the `.architemplate` has its own identifiers and cannot be updated by import.

## 9.1 Before you start

1. Read the [CHANGELOG](https://github.com/knowhawk/architecture-landscape/blob/main/CHANGELOG.md) of every release between your version (model property `Template Version`) and the new one. Note any change that affects your content: renamed specialisations, new rules, moved guides.
2. Download `Architecture_Landscape_<version>.archimate` of the new release. Do not open it in Archi: you only need the file.
3. Make sure `main` of your instance is up to date and that no pull request is waiting.

Update one release at a time, in order. Jumping several releases should work, because the identifiers are stable from one release to the next, but it has not been tested.

## 9.2 Import the new release

1. Create a branch `baseline/template-<version>` from `main` and switch to it ([chapter 7](07-version-control.md)).
2. Select your instance in the Models Tree, then *File › Import › Another Model…*.
3. Select `Architecture_Landscape_<version>.archimate`. Archi cannot import an `.architemplate` file.
4. In the import options:
   - tick **Update existing objects and folders**;
   - leave **Update model information and top-level folders** unticked, otherwise the name and the properties of your model are replaced by those of the template.
5. Run the import.

![Import options: Update existing objects and folders ticked, Update model information and top-level folders unticked](../assets/images/user-guide/09-import-options.png)

Archi merges the objects by identifier: an object of the release that already exists in your instance is updated, a new one is added, and nothing is duplicated. The import **never deletes**: objects that the release removed stay in your instance until you delete them (section 9.3, *What a release removes*). Guide diagrams are replaced by those of the release, including connections removed or objects moved by the release (checked from 0.5 to 0.6).

## 9.3 Check the result

1. Set the model property `Template Version` to the new version, by hand.
2. Run the checker, from the folder where you unzipped the scripts and tools:
   ```
   python3 tools/compare_ids.py Architecture_Landscape_<version>.archimate <your instance>.archimate
   ```
   The last line, *Reference identifiers kept in target*, must be **100 %**. Duplicates of folders with the same name are expected; duplicates of elements, views or specialisations are not (see `tools/README.md`).
3. Run the Archi Validator and *Check › Run All Checks*. A new release may bring new rules: fix the errors they report in your content, on the same branch or in a following change.
4. Look at a few guides you use often, and at the view **0 Read Me**.

### Renamed folders

A release may rename folders of the template; the import renames them in the Reference Libraries and in `1 Enterprise`. The grid-row folders you created yourself under your scope folders keep their old name: rename them by hand. *Check Views* reports each of them with a warning, even when it is empty. Template 0.7 renamed `A Architecture Meta-Data` to `A Architecture Foundation`.

### What a release removes

The import adds and updates; it never deletes. When a release removes or replaces an object of the template, the old object stays in your instance: delete it by hand, as the CHANGELOG of the release says. *Check Conventions* reports your content that still uses a specialisation the template no longer defines for that type.

Template 0.9 moved the specialisation `Service Group` from Product to Grouping (the NAF defines a service group as it defines a capability group). After the import of 0.9:

1. In `Business / Reference Libraries / NAF Metamodel / Products`, delete the element `Service Group` (a Product): the views of the release now use the Grouping `Service Group` of `Other / Reference Libraries / NAF Metamodel / Groupings`. Its relationships are deleted with it.
2. Convert each of your own service groups (a Product specialised `Service Group`): select it in the Models Tree, right-click › *Set Concept Type* › *Grouping*. Archi replaces it by a Grouping with the same name, documentation and properties, in the same views and with the same relationships (any relationship that would become invalid is turned into an association, after a warning); the specialisation is not kept. Set the specialisation `Service Group` on the new Grouping, then run *Create › Tidy Folders* to file it in `Other / Architecture Repositories / Groupings / Service Groups`.
3. In *Tools › Specializations Manager…*, delete the specialisation `Service Group` of type *Business Product*: Archi accepts it once no element uses it.
4. Template 0.9 also removed the sub-folders `Architecture Descriptions` and `Service Groups` of `Business / Architecture Repositories / Products`: move your Architecture Descriptions to `Products`, then delete the empty sub-folders.

Run the Validator and *Run All Checks* again: no unused element or relationship, and no warning on `Service Group`, should remain.

The checks do not see everything a migration leaves behind: an element converted without its specialisation, an old specialisation no element uses any more, an old specialisation sub-folder. Before the pull request, tick this list (it is also in the pull request template):

- [ ] Every element the CHANGELOG asks you to convert is converted, **with** its specialisation set again, and filed by *Tidy Folders*.
- [ ] The specialisations the release removed are deleted (*Tools › Specializations Manager…*).
- [ ] The folders the release removed are emptied and deleted.
- [ ] The objects the release removed from the Reference Libraries are deleted.
- [ ] Validator and *Run All Checks*: no error, no warning.

## 9.4 Update the scripts

Replace the `scripts` and `tools` folders by those of `Architecture_Landscape_<version>_scripts.zip`, then refresh the *Scripts Manager*. Keep your own adapted scripts in a separate folder ([chapter 8](08-scripts.md)).

## 9.5 Merge

Commit, publish and open a pull request titled `Update the template to <version>`. In the description, list the changes of the CHANGELOG that matter to your content and the result of `compare_ids.py`. Merge, then tag `main` if your organisation treats a template update as a baseline ([chapter 7](07-version-control.md)).

## 9.6 What an update changes, and what it does not

| Changed by the import | Not changed by the import |
|---|---|
| Elements, relationships and views of the Reference Libraries | Your architecture content in the Architecture Repositories zone |
| Specialisations (matched by name and type) | The name and the properties of your model (option unticked) |
| Documentation of the template's folders | Your scope folders and your views |
| The view **0 Read Me** | Your Git history and branches |
| | Objects that the release removed from the template: delete them by hand (see *What a release removes*) |

Because the import replaces the Reference Libraries, any change you made to them in your instance is lost. This is why they are never modified in an instance ([chapter 2](02-concepts.md)).

## 9.7 Versioning policy

From 1.0, the version number of the template tells you what an update asks of your instance. It follows [Semantic Versioning](https://semver.org/), applied to what an instance depends on.

### What an instance depends on

| | Item | Why it matters |
|---|---|---|
| 1 | The **identifiers** of the objects and folders of the template | The import merges objects by identifier (9.2). |
| 2 | The **specialisations**, by name and concept type | Archi matches them by name and type (9.6). |
| 3 | The **folders** of the Architecture Repositories zone and the view folders | Your content is stored there; *Tidy Folders* and *Check Conventions* use them. |
| 4 | The **property keys** and their **allowed values** | Your content carries them; *Check Properties* checks them. |
| 5 | The rules checked as **errors** by the scripts | An error blocks the pull request. |
| 6 | The **release files** and the import procedure | This chapter relies on them. |

### Major, minor and patch releases

| Release | When | Examples |
|---|---|---|
| **Major** (2.0) | An item above is removed, renamed or changes meaning: your instance needs a manual migration. | Removing or renaming a specialisation; changing the concept type of a specialisation; removing a property key or an allowed value; moving or renaming a folder of the Architecture Repositories zone; moving to a new major version of ArchiMate. |
| **Minor** (1.1) | The template is extended; content that was valid stays valid. | New specialisation, reference element, guide or concern; new optional property or value; new folder; new script; new warning; a guide rule made optional; a deprecation (below). |
| **Patch** (1.1.1) | Nothing above changes. | Corrections of documentation, of the view **0 Read Me** or of the layout of guide views; a script fix that adds no error. |

A new **error** in a check is a minor change when it enforces a rule already written in this guide or in the view **0 Read Me**: the content it reports was already not conform. Any other new error is a major change.

### Identifiers

- The identifier of an object or folder of the template never changes while the object exists, across major releases too.
- The identifier of a removed object is never reused.
- Update one release at a time, in order (section 9.1), and follow the *Notes* of each release in the CHANGELOG.

### Deprecation and removal

- Nothing is removed without notice. An object to be removed is first **deprecated** in a minor release: it stays in the template, the CHANGELOG lists it under *Deprecated* with its replacement, and its documentation starts with *Deprecated in 1.x: use … instead. Removed in 2.0.*
- It is **removed** only in the next major release: the CHANGELOG lists it under *Removed*, and section 9.3 gives the migration steps.
- A specialisation has no documentation in Archi: its deprecation is announced in the CHANGELOG and in this guide only.

### Version numbers and files

- The model property `Template Version` holds the version of the release: `1.1` for a major or minor release, `1.1.1` for a patch.
- Every release, patches included, provides the three files of [section 1.5](01-introduction.md), all with the same version number.
- Only the latest release is maintained: corrections are not brought back to earlier releases.
