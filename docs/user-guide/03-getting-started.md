---
title: "3. Getting started"
parent: User Guide
nav_order: 3
---

# 3. Getting started

This chapter takes you from a release of the template to a first checked view in your own instance.

## 3.1 Choose your starting file

Download the files from the [releases page](https://github.com/knowhawk/architecture-landscape/releases). Pick the model file according to what you want:

| You want… | Start from | Why |
|---|---|---|
| An architecture repository that will follow new releases of the template (recommended) | `Architecture_Landscape_<version>.archimate` | The identifiers of the template are kept, so a later release can be imported into your instance ([chapter 9](09-updating.md)). |
| A one-off model, a test, a training exercise | `Architecture_Landscape_<version>.architemplate` | Quick to start, but Archi gives every object a new identifier: the Reference Libraries cannot be updated by import later. |

> **Warning.** Do not save your instance as a template (*File › Save As Template…*) and start again from that template: Archi regenerates the identifiers again, and the link with the releases is lost.

## 3.2 Create an instance that follows the releases

1. In Archi, *File › Open…* and select `Architecture_Landscape_<version>.archimate`.
2. Immediately, *File › Save As…* under your own file name (for example `Example_Library_Network.archimate`). From now on, work only in this file; keep the downloaded file untouched.
3. Select the model in the Models Tree and, in the *Properties* view:
   - rename the model `<Organization> - Architecture Landscape` (for example `Example Library Network - Architecture Landscape`);
   - in the *Properties* tab, fill in `Organization` and `Model Owner`;
   - keep `Template Name`, `Template Version`, `Framework` and `License` as they are.
4. Save.

![Properties of a new instance: Template Name, Template Version, Framework, Organization, Model Owner and License](../assets/images/user-guide/03-model-properties.png)

If you will work with others or keep a history, put the instance under version control now ([chapter 4](04-hosting-an-instance.md)).

## 3.3 Create a stand-alone model

1. *File › New › New Model from Template…*; in the dialog, under *Templates*, click *Open…* and select `Architecture_Landscape_<version>.architemplate`.
2. Rename the model and fill in its properties as in 3.2, step 3.

The rest of this guide applies to a stand-alone model too, except [chapter 9](09-updating.md).

## 3.4 Install the scripts

The scripts need the jArchi plug-in (version 1.12 or later).

1. If jArchi is not installed: *Help › Manage Plug-ins…*, install jArchi, then restart Archi.
2. Unzip `Architecture_Landscape_<version>_scripts.zip` in a folder of your choice. It contains `scripts/` and `tools/`.
3. *Edit › Preferences… › Scripting*: set the scripts folder to the unzipped `scripts` folder, then *Apply and Close*.
4. Open the *Scripts Manager* view. You should see `Architecture Landscape` (with `Create`, `Check` and `Registers`) and `lib`, at the same level, with the licence and the README of the scripts. If you see `Check`, `Create` and `Registers` at the top, the scripts folder is one level too low: select the `scripts` folder itself.

![Scripts Manager: Architecture Landscape and lib at the same level](../assets/images/user-guide/03-scripts-manager.png)

Keep `lib` next to `Architecture Landscape`: every script loads its libraries from there.

## 3.5 First steps

This walk-through uses the fictitious Example Library Network.

### Create a scope folder

1. Select the model in the Models Tree.
2. In the Scripts Manager, run *Create › New Scope Folder*.
3. Choose the level `2 Domain`, then type the name `Reader Services`.

The script creates `Views / 2 Domain / Reader Services` with its five grid-row folders, each with its documentation.

### Create a first view

1. Run *Create › New View from Guide*.
2. Choose the viewpoint `C1 Capability Taxonomy`, the level `1 Enterprise`, the subject `Library Capabilities` and the state `As-Is`.

The script creates the empty view `C1 Library Capabilities` in `Views / 1 Enterprise / C Concepts`, sets its properties (`NAF Viewpoint`, `Architecture State`, `ArchiMate Viewpoint`) and copies the purpose of the guide into its documentation. Open the guide `C1 Capability Taxonomy` next to it: it tells you what the view shall and may contain.

### Model some content

1. From the palette, add three Capabilities to the view: `Lending`, `Collection Management` and `Reader Registration`.
2. In the Models Tree, Archi creates them at the root of the folder `Strategy`. Run *Create › Tidy Folders*: it moves them to `Strategy / Architecture Repositories / Capabilities`.
3. Give each element a short documentation.

> Archi always creates new elements at the root of their type folder. Move them into the `Architecture Repositories` zone, in the folder of their type (and of their specialisation, where there is a sub-folder for it). [Chapter 5](05-modelling.md) gives the rules.

![View C1 Library Capabilities with three capabilities, stored in Strategy / Architecture Repositories / Capabilities](../assets/images/user-guide/03-c1-view.png)

### Check

1. Run *Check › Run All Checks*.
2. The console ends with `Total: 0 error(s), 0 warning(s) - ready for a pull request.`

Run the Archi Validator as well (*Tools › Validate Model*). Both should be clean before you merge any change ([chapter 7](07-version-control.md)).

## 3.6 Next steps

- Put your instance under version control: [chapter 4](04-hosting-an-instance.md).
- Learn the modelling rules and the content of each level: [chapter 5](05-modelling.md).
- Record lifecycle, states and other facts as properties: [chapter 6](06-properties.md).
