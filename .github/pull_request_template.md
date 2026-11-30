## Summary

<!-- What does this pull request change, and why? -->

## Type of change

- [ ] Template: Reference Libraries (metamodels, specialisations, viewpoint guides, Viewpoints, Concerns)
- [ ] Template: structure (folders, Read Me, properties)
- [ ] Documentation only (README, CHANGELOG)
- [ ] Instance: `baseline/<topic>` – documentation or reconciliation of the approved content
- [ ] Instance: `change/<CR-id>` – incremental change
- [ ] Instance: `initiative/<name>` – architecture cycle

## References

<!-- Governance log entry, change request or initiative; NAF document and section for any concept borrowed. -->

## Checklist

- [ ] Archi Validator reports no warning.
- [ ] Every new element, relationship, folder and view carries an English documentation text (no ArchiMate definition reproduced or paraphrased).
- [ ] Names are singular, in Title Case; specialisations in Title Case without "#".
- [ ] A specialisation is set only where it changes the meaning.
- [ ] No relationship between architecture content and the generic elements of the metamodels.
- [ ] Views are named `<code> <Subject>` and carry the property NAF Viewpoint (and Architecture State where relevant).
- [ ] Lifecycle Status and Change Reference are set on planned content (instances).
- [ ] Architecture Status is set to Approved for the architecture work products approved by this pull request (instances).
- [ ] Any deviation from NAF is documented in the guide concerned.
- [ ] CHANGELOG updated (template changes).

### Template update in an instance (`Update the template to <version>`)

- [ ] Imported from `Architecture_Landscape_<version>.archimate`, option "Update existing objects and folders" only; Template Version set by hand.
- [ ] `tools/compare_ids.py` reports 100 %.
- [ ] Converted elements carry their specialisation again and are filed (Create > Tidy Folders).
- [ ] Specialisations, folders and Reference Libraries objects removed by the release are deleted (user guide, section 9.3).
