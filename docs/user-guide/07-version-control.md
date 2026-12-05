---
title: "7. Version control"
parent: User Guide
nav_order: 7
---

# 7. Version control

Your instance is a Git repository managed with coArchi ([chapter 4](04-hosting-an-instance.md)). Git carries the approval of your architecture; properties carry its state in time.

## 7.1 Principles

| Principle | In practice |
|---|---|
| `main` holds the **approved** architecture | Nobody changes `main` directly: every change goes through a pull request (`main` is protected, [chapter 4](04-hosting-an-instance.md)). |
| A **baseline** is a tag of `main` | At each go-live, tag `main`: the tag is the approved architecture at that date. |
| Work in progress lives on **branches** | The working branches are the *Workspace* of the NAF architecture landscape ([chapter 2](02-concepts.md)). |
| Approval = **merge** into `main` | A pull request is the place where a change is reviewed and approved. |

## 7.2 Kinds of branches

| Branch | Use it to… | Example Library Network |
|---|---|---|
| `baseline/<topic>` | document or reconcile what already exists and is approved (As-Is), without changing it | `baseline/reader-services`: describe the current reader services |
| `change/<CR-id>` | carry out one change request, small and incremental | `change/CR-042`: add the self-service kiosks |
| `initiative/<name>` | run a whole architecture cycle (vision, alternatives, target, migration plan) | `initiative/digital-library-2028` |

Names are in lower case, words separated by hyphens; `<CR-id>` is the identifier of the change request in your change management (it is also the value of the property `Change Reference`, [chapter 6](06-properties.md)).

Keep branches **short-lived**: the longer a branch lives, the more it diverges from `main` and the harder the merge.

## 7.3 Working on a branch with coArchi

All commands are in the context menu of the model in the Models Tree (*Collaboration › …*) or in the *Branches* view (*Collaboration › Show in Branches*).

1. **Start from an up-to-date `main`.** In the *Branches* view, `main` must be the current branch; run *Collaboration › Refresh Model* to fetch the latest approved content.
2. **Create the branch.** In the *Branches* view, right-click `main`, then *Add New Branch to this Branch…*, and type its name (for example `change/CR-042`). Then right-click the new branch, *Switch to this Branch*.
3. **Model.** Work as described in chapters 5 and 6.
4. **Record your work.** *Collaboration › Commit Changes…*, with a short message in English describing what changed (for example `Add self-service kiosks to Reader Services (CR-042)`). Commit often.
5. **Share it.** *Collaboration › Publish Changes…* sends your commits to the remote repository. The branch then appears on the platform.

![Branches view: change/CR-042 is the current branch, not yet published](../assets/images/user-guide/07-branches.png)

> **Refresh or merge?** *Refresh Model* updates the **current** branch with what has been published on that same branch (by you from another computer, or by a colleague). To bring into your branch the changes merged into `main` in the meantime, switch to your branch, run *Refresh Model*, then in the *Branches* view right-click `main` and choose *Merge Branch into Current Branch…*.
>
> **Never merge into `main` with coArchi**: `main` is protected and is changed only by pull requests on the platform (7.4).

## 7.4 Pull request

1. **Check before you ask.** On your branch:
   - run the Archi Validator (*Tools › Validate Model*): no warning;
   - run *Check › Run All Checks*: no error ([chapter 8](08-scripts.md));
   - set `Architecture Status` to `For Review` on the work products you submit ([chapter 6](06-properties.md));
   - *Commit Changes…*, then *Publish Changes…*.
2. **Open the pull request** on the platform, from your branch to `main`. Give it a clear title (not just the branch name), for example `Add self-service kiosks to Reader Services (CR-042)`.
3. **Fill in the template**: summary and reason, kind of change, references, checklist ([chapter 4](04-hosting-an-instance.md) explains where the template lives).
4. **Review.** The reviewer reads the views in Archi (*Switch to this Branch*, then *Refresh Model*) and comments on the pull request. Changes requested: the author commits and publishes again on the same branch.
5. **Approve.** Before the merge, the author sets `Architecture Status` to `Approved` on the approved work products, commits and publishes.
6. **Merge** with *Squash and merge* (or the equivalent on your platform): one commit per change on `main`, with the title of the pull request.
7. **Clean up.** Delete the branch on the platform, then in Archi: switch to `main`, *Refresh Model*, and in the *Branches* view, *Delete Branch* on the merged branch.

## 7.5 Status and approval

| Moment | `Lifecycle Status` | `Change Reference` | `Architecture Status` (work products) | Git |
|---|---|---|---|---|
| Modelling the change | `Planned` (new content), `Phasing Out` (content to remove) | The change request, e.g. `CR-042` | `Draft` | Working branch |
| Review | unchanged | unchanged | `For Review` | Pull request open |
| Approval | unchanged | unchanged | `Approved` | Merge into `main` |
| Implementation | `In Implementation` | unchanged | `Approved` | Small `change/` branch |
| Go-live | `Active` (new), `Retired` (removed) | removed | `Approved`, or `Superseded` for the replaced work products | Merge, then tag (7.6) |

## 7.6 Go-live and baselines

When a change goes live:

1. On a branch (for example `change/CR-042-go-live`), set the statuses: `Active` for the new content, `Retired` for the removed content; remove the `Change Reference` of content that is now `Active` or `Retired`.
2. Merge through a pull request.
3. **Tag `main`** on the platform. A recommended name is `baseline-<yyyy-mm-dd>` (for example `baseline-2027-03-15`). The tag is the approved architecture at that date; *Collaboration › Show in Tags* lists the tags in Archi.
4. Later, delete the `Retired` content that no view needs any more, through a pull request of its own.

The tag name is a recommendation of this guide: use the convention of your organisation if it has one.

## 7.7 Governance

Architecture governance (decisions, contracts, compliance, dispensations) is kept **outside Archi**, in your governance log or tool. Link both ways:

- the pull request refers to the entry of the governance log (section *References* of the template);
- the governance log cites the merge commit or the tag.

## 7.8 Avoiding conflicts

coArchi merges at the level of model objects. A conflict occurs when two branches change the same object differently. To avoid them:

- keep branches short and focused on one change;
- run *Refresh Model* on `main` often, and bring `main` into your branch before opening a pull request;
- do not let two people change the same view at the same time;
- never change the Reference Libraries in an instance (they are updated only by import, [chapter 9](09-updating.md)).

If coArchi reports a conflict, resolve it in the dialog it shows, then run the Validator and *Run All Checks* again before you publish.
