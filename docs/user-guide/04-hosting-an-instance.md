---
title: "4. Hosting an instance"
parent: User Guide
nav_order: 4
---

# 4. Hosting an instance

An instance holds the architecture of your enterprise. Put it under version control in a Git repository of **your own organisation**, so that approved content, history and reviews are kept in one place.

## 4.1 Where to host it

The template is published on GitHub, but your instance can live on any Git hosting platform: GitHub, Azure DevOps Repos, GitLab or an internal Git server. coArchi only needs Git, and updates to new releases of the template go through *File › Import › Another Model…* with the release file ([chapter 9](09-updating.md)), not through a merge from the template's repository.

| Rule | Why |
|---|---|
| Use a **private** repository | Your architecture describes your enterprise: it is usually confidential. |
| Do **not fork** the template's repository | A fork would mix your content with the template's history and make it public on GitHub. Start a new repository from the `.archimate` of a release ([chapter 3](03-getting-started.md)). |
| One repository per instance | coArchi shares one model per repository. |

## 4.2 Share the instance with coArchi

1. Create an **empty** repository on your platform (no README, no licence file) and copy its HTTPS address.
2. In Archi, right-click your instance in the Models Tree, then *Collaboration › Add Model to Workspace…*. coArchi adds the model to its local workspace, as `model.archimate`, on the branch `main`.
3. *Collaboration › Commit Changes…* records the first version.
4. *Collaboration › Publish Changes…* sends it to the remote repository: give its HTTPS address and authenticate with a **personal access token** (see 4.4). coArchi creates the branch `main` on the platform.

<!-- screenshot: Collaboration menu of coArchi -->

From now on, work on branches ([chapter 7](07-version-control.md)): *Collaboration › Show in Branches* lists them, *Refresh Model* fetches the changes of others, *Publish Changes…* sends yours.

## 4.3 Protect the branch main

`main` holds the approved architecture: nobody should change it without a pull request. Set the protection with the tools of your platform:

| Platform | Where | Minimum settings |
|---|---|---|
| GitHub | *Settings › Rules › Rulesets*, a ruleset targeting `main` | Require a pull request before merging; block deletions and force pushes |
| Azure DevOps Repos | *Repos › Branches*, then *Branch policies* on `main` | Require a minimum number of reviewers (zero is allowed for a single architect); limit merge types if you wish |
| GitLab | *Settings › Repository › Protected branches* | Allowed to push: no one; allowed to merge: maintainers |

Menu names change with the versions of the platforms: check the documentation of yours.

## 4.4 Authentication

coArchi connects to the repository over HTTPS with a **personal access token** (PAT) instead of your password.

- Give the token only the rights it needs: read and write access to the content of this repository.
- Give it an expiry date, and renew it before it expires.
- Never write the token in the model, in a file of the repository or in a pull request.
- When a token leaks or is no longer used, revoke it on the platform.

## 4.5 Add the pull request template

The template's repository has a pull request template, `.github/pull_request_template.md`, with the checklist of [chapter 7](07-version-control.md). Copy it into your repository, at the place your platform reads it:

| Platform | Location |
|---|---|
| GitHub | `.github/pull_request_template.md` |
| Azure DevOps Repos | `.azuredevops/pull_request_template.md` |
| GitLab | `.gitlab/merge_request_templates/Default.md` |

The file must be on the default branch (`main`). Add it through a first pull request.

## 4.6 Keep the attribution

Your instance contains the template, licensed under CC BY 4.0. Keep the model properties `Template Name`, `Template Version` and `License`, and the documentation of the Reference Libraries. If you publish all or part of your instance, credit the template, for example:

> Based on *Architecture Landscape* (https://github.com/knowhawk/architecture-landscape), licensed under CC BY 4.0.

Your own architecture content is yours: choose its licence, or keep it private.
