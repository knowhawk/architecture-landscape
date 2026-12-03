---
title: "10. Troubleshooting"
parent: User Guide
nav_order: 10
---

# 10. Troubleshooting

## 10.1 Instance and updates

| Symptom | Cause | What to do |
|---|---|---|
| *Import › Another Model* fails with an error when you select the `.architemplate` | Archi cannot import an `.architemplate` file (it is an archive) | Import the `.archimate` file of the release ([chapter 9](09-updating.md)) |
| After an import, the model has the name and properties of the template | The option *Update model information and top-level folders* was ticked | On your branch, *Collaboration › Discard Uncommitted Changes*, or set the name and properties back by hand; import again with *Update existing objects and folders* only |
| `compare_ids.py` shows close to **0 %** of identifiers kept | The instance was created with *New Model from Template*, or saved as a template and recreated | The instance cannot be updated by import. Keep it as a stand-alone model, or start a new instance from the `.archimate` of a release and move your content into it (not tested: plan it as a migration project) |
| Elements, views or specialisations appear twice after an import | The import was made into a model whose identifiers differ from the release (see above) | Do not merge the branch: *Discard Uncommitted Changes*, or delete the branch |
| Some *Missing* objects in `compare_ids.py` | Objects of the Reference Libraries were deleted or recreated in the instance | Import the release again on a branch: missing objects are added back |

## 10.2 Modelling

| Symptom | Cause | What to do |
|---|---|---|
| A new element is at the root of `Strategy`, `Business`… | Archi always creates new elements there | Move it to its folder in the Architecture Repositories zone ([chapter 5](05-modelling.md)) |
| A relationship from an element to itself is invisible in a view | Archi draws it with no bendpoint | Select the connection and drag its middle to create bendpoints, so that it forms a loop |
| The palette proposes only some elements in a view | The Archi field *Viewpoint* of the view is set | Set it back to *None*; record the reference in the property `ArchiMate Viewpoint` ([chapter 5](05-modelling.md)) |
| You deleted an element of a guide from the Models Tree | It is deleted from the model and from every guide | *Edit › Undo* at once; otherwise import the release again on a branch ([chapter 9](09-updating.md)) |

## 10.3 Scripts

| Symptom | Cause | What to do |
|---|---|---|
| The *Scripts Manager* is empty or does not show `Architecture Landscape` | The scripts folder of jArchi points elsewhere | *Edit › Preferences… › Scripting*: set the folder to the unzipped `scripts` folder, then refresh |
| A script fails at once with an error on `load` or on `AL` | The folder `lib` is not next to `Architecture Landscape`, or comes from another release | Restore the structure of the zip: `scripts/lib` and `scripts/Architecture Landscape` side by side, same release |
| "Select a model … first" | No model is selected | Select the model, or any object of it, in the Models Tree |
| "No folder 'NAF Viewpoint Guides' found" | The model is not an instance of the template, or its folders were renamed | Run the script on an instance; restore the folder names of the template |
| *New View from Guide* stops with "No folder under 2 Domain…" | The level has no scope folder yet | Run *New Scope Folder* first |
| A register opens in a single column in Excel | Excel expects another separator with your regional settings | Open it with *Data › From Text/CSV* |
| A script error mentions `TypeError` or `undefined` | A situation the scripts do not handle | Note the message and the script, then report it on the [issues page](https://github.com/knowhawk/architecture-landscape/issues) |

## 10.4 Version control

| Symptom | Cause | What to do |
|---|---|---|
| The first *Publish Changes…* of a new instance fails | The repository is not empty: the platform created a first commit (README, licence, `.gitignore`) | Delete the repository and create it again without any file ([chapter 4](04-hosting-an-instance.md), section 4.2), or ask its administrator to do so |
| *Publish Changes…* is rejected on `main` | `main` is protected: it changes only through pull requests | Create a branch from `main` and move your work there ([chapter 7](07-version-control.md)) |
| *Publish Changes…* asks for credentials again, or fails to authenticate | The personal access token has expired or lacks rights | Create a new token with the settings of your platform ([chapter 4](04-hosting-an-instance.md), section 4.4) |
| coArchi reports a conflict | Two branches changed the same object | Resolve it in the dialog of coArchi, then run the Validator and *Run All Checks* again; keep branches short to avoid conflicts ([chapter 7](07-version-control.md)) |
| Your branch does not contain changes merged into `main` since you created it | Branches do not follow `main` on their own | Switch to your branch, right-click `main` in the *Branches* view, *Merge Branch into Current Branch…* |

## 10.5 Reporting a problem or a suggestion

Use the [issues page](https://github.com/knowhawk/architecture-landscape/issues) of the template's repository. Give the version of the template, of Archi and of jArchi, the steps to reproduce the problem and, for a script, the text of the console. Never attach your instance: it describes your organisation.
