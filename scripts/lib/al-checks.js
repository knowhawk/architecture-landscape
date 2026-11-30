// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Olivier Sabbe
// Architecture Landscape - checks of the jArchi scripts (requires al-common.js).
// https://github.com/knowhawk/architecture-landscape
//
// Each check reads the model and fills a report; it never modifies the model (principle J1).
// Only the architecture content is checked: the Reference Libraries are left aside.

var ALChecks = (function () {
    "use strict";

    var EVENT_TYPES = ["business-event", "application-event", "technology-event"];
    var BEHAVIOUR = /(-process|-function|-interaction|-service|-event|value-stream)$/;
    var SINGLE = ["Lifecycle Status", "Change Reference", "Initial State", "Standard Group", "Profile",
        "Readiness Level", "Architecture Status"];
    var KNOWN = SINGLE.concat(["State", "Mode", "State Transition", "Standard", "Protocol",
        "Attribute", "Physical Characteristic"]);

    // Grid-row folders renamed by a release of the template (old name -> new name).
    var LEGACY_ROWS = { "A Architecture Meta-Data": "A Architecture Foundation" };
    var TIDY = " (Create > Tidy Folders moves it)";
    var SPEC_HINT = " (a release may have changed its type: see the CHANGELOG)";

    var genericCache = {};
    function generic(o) {
        if (!(o.id in genericCache)) genericCache[o.id] = AL.isGeneric(o);
        return genericCache[o.id];
    }
    var refCache = {};
    function inRef(o) {
        if (!(o.id in refCache)) refCache[o.id] = AL.isInReferenceLibraries(o);
        return refCache[o.id];
    }
    function contentOf(selector) {
        var out = [];
        $(selector).each(function (o) { if (!inRef(o)) out.push(o); });
        return out;
    }

    // ---------- Placement rules (shared by Check Conventions and Tidy Folders) ----------
    // Folders are read from the model: no folder name is hard-coded (principle J2).
    function placement() {
        function chain(o) {                       // folders containing o, top-level folder first
            var out = [], p = $(o).parent("folder").first();
            while (p) { out.unshift(p); p = $(p).parent("folder").first(); }
            return out;
        }

        // Specialisations of the template = those used in the Reference Libraries, per concept type.
        var templateSpecs = {}, specNames = {};
        $("concept").each(function (o) {
            if (inRef(o) && o.specialization) { templateSpecs[o.type + "|" + o.specialization] = true; specNames[o.specialization] = true; }
        });
        var specKeys = Object.keys(specNames).map(AL.singular);

        // Folders of each Architecture Repositories zone, by root folder name.
        var zone = {}, zoneRoot = {};
        $("folder").each(function (f) {
            if (f.name !== AL.REPOS) return;
            var ch = chain(f);
            if (ch.length !== 1) return;
            var list = [];
            (function walk(parent, depth) {
                $(parent).children("folder").each(function (c) { list.push({ folder: c, depth: depth }); walk(c, depth + 1); });
            })(f, 1);
            zone[ch[0].name] = list;
            zoneRoot[ch[0].name] = f;
        });
        function typeFolder(rootName, type) {
            var label = AL.singular(AL.typeLabel(type));
            var hits = (zone[rootName] || []).filter(function (x) { return AL.singular(x.folder.name) === label; });
            hits.sort(function (a, b) { return a.depth - b.depth; });
            return hits.length ? hits[0].folder : null;
        }
        function specFolder(tf, spec) {
            var want = AL.singular(spec);
            return $(tf).children("folder").filter(function (c) { return AL.singular(c.name) === want; }).first() || null;
        }
        // Folder where a concept belongs: specialisation folder, else type folder, else the zone itself.
        function target(o, rootName) {
            if (/-relationship$/.test(o.type)) return zoneRoot[rootName] || null;
            var tf = typeFolder(rootName, o.type);
            if (!tf) return zoneRoot[rootName] || null;
            var sf = o.specialization ? specFolder(tf, o.specialization) : null;
            return sf || tf;
        }
        return { chain: chain, typeFolder: typeFolder, specFolder: specFolder, target: target, zoneRoot: zoneRoot,
                 templateSpecs: templateSpecs, specKeys: specKeys };
    }

    // ---------- 3. Metamodel links ----------
    function metamodelLinks(report) {
        var C = "Metamodel Links";
        $("relationship").each(function (r) {
            var s = generic(r.source), t = generic(r.target);
            if (s !== t) {
                var g = s ? r.source : r.target;
                report.error(C, r, "relationship between architecture content and the generic element '" +
                    g.name + "' (" + AL.pathOf(g) + "); use an element with the specialisation instead");
            }
        });
        contentOf("archimate-diagram-model").forEach(function (v) {
            $(v).find().each(function (o) {
                var c = o.concept;
                if (c && generic(c)) report.error(C, v, "the view shows the generic " +
                    (c.type.indexOf("relationship") >= 0 ? "relationship" : "element") + " '" + c.name + "'");
            });
        });
    }

    // ---------- 4. Views ----------
    function views(report) {
        var C = "Views";
        var rows = AL.rows();
        var guides = {};
        AL.guides().forEach(function (g) { guides[g.code] = g; });
        var plateaus = contentOf("plateau").map(function (p) { return p.name; });
        var programmeLevel = AL.levels().filter(function (l) { return /Programme$/.test(l.name); })[0];
        var programmes = [];
        if (programmeLevel) $(programmeLevel).children("folder").each(function (f) { programmes.push(f.name); });
        var seen = {};

        // Grid-row folders still carrying a name changed by a release: reported once per folder,
        // whether or not they contain views.
        AL.levels().forEach(function (l) {
            $(l).find("folder").each(function (f) {
                if (LEGACY_ROWS[f.name] && rows.indexOf(LEGACY_ROWS[f.name]) >= 0)
                    report.warning(C, f, "folder '" + f.name + "' was renamed '" + LEGACY_ROWS[f.name] + "' in template 0.7: rename it");
            });
        });

        contentOf("archimate-diagram-model").forEach(function (v) {
            var path = AL.folderPath(v);
            if (path.length === 1 && v.name === "0 Read Me") return;
            var row = path[path.length - 1];
            var levelName = path.length > 1 ? path[1] : "";
            if (rows.indexOf(row) < 0) {
                if (!(LEGACY_ROWS[row] && rows.indexOf(LEGACY_ROWS[row]) >= 0))   // renamed folder: reported above
                    report.error(C, v, "not in a grid-row folder (" + rows.join(", ") + ")");
            }

            var key = path.join("/") + "/" + v.name;
            if (seen[key]) report.warning(C, v, "another view has the same name in this folder");
            seen[key] = true;

            var n = AL.parseViewName(v.name);
            var code = v.prop("NAF Viewpoint");
            if (!n) report.error(C, v, "name is not '<code> <Subject>'");
            if (!code) report.error(C, v, "property NAF Viewpoint is missing");
            else {
                if (n && n.code !== code) report.error(C, v, "code in the name (" + n.code + ") differs from NAF Viewpoint (" + code + ")");
                var g = guides[code];
                if (!g) report.error(C, v, "NAF Viewpoint '" + code + "' is not the code of a guide");
                else if (rows.indexOf(row) >= 0 && g.row !== row) report.error(C, v, code + " belongs in grid row '" + g.row + "', not '" + row + "'");
            }

            var state = v.prop("Architecture State");
            var phase = v.prop("Enterprise Phase");
            if (!state) report.error(C, v, "property Architecture State is missing");
            else if (AL.STATES.indexOf(state) < 0) report.error(C, v, "Architecture State '" + state + "' is not one of " + AL.STATES.join(", "));
            else if (state !== "As-Is" && !phase) report.error(C, v, "property Enterprise Phase is required for a " + state + " view");
            if (phase) {
                if (state === "As-Is") report.warning(C, v, "Enterprise Phase is set on an As-Is view");
                if (plateaus.indexOf(phase) < 0) report.warning(C, v, "Enterprise Phase '" + phase + "' is not the name of a Plateau");
            }

            var prog = v.prop("Programme");
            if (prog) {
                if (!/Project$/.test(levelName)) report.warning(C, v, "property Programme is meant for project views");
                if (programmes.indexOf(prog) < 0) report.warning(C, v, "Programme '" + prog + "' has no folder under " + (programmeLevel ? programmeLevel.name : "the programme level"));
            }
        });
    }

    // ---------- 5. Properties ----------
    function properties(report) {
        var C = "Properties";
        var events = {};
        EVENT_TYPES.forEach(function (t) {
            contentOf(t).forEach(function (e) { (events[e.name] = events[e.name] || []).push(e); });
        });

        function checkObject(o, isRel) {
            var keys = AL.propKeys(o);
            keys.forEach(function (k) {
                var base = k.replace(/[ _-]?\d+$/, "");
                if (base !== k && KNOWN.indexOf(base) >= 0) report.warning(C, o, "numbered key '" + k + "': repeat the key '" + base + "' instead");
                var vals = AL.props(o, k);
                if (SINGLE.indexOf(k) >= 0 && vals.length > 1) report.error(C, o, "'" + k + "' must have a single value");
                if (KNOWN.indexOf(k) >= 0) vals.forEach(function (x) {
                    if (/[;\n]/.test(x) || (/^(State|Mode|Protocol)$/.test(k) && /,/.test(x)))
                        report.warning(C, o, "'" + k + "' value '" + x + "' looks like a list: one value per key");
                });
            });

            // Lifecycle Status and Change Reference
            var ls = AL.props(o, "Lifecycle Status");
            if (ls.length) {
                if (AL.LIFECYCLE.indexOf(ls[0]) < 0) report.error(C, o, "Lifecycle Status '" + ls[0] + "' is not one of " + AL.LIFECYCLE.join(", "));
                else if (AL.NEEDS_CHANGE_REF.indexOf(ls[0]) >= 0 && !AL.props(o, "Change Reference").length)
                    report.error(C, o, "Change Reference is required when Lifecycle Status is " + ls[0]);
                else if (AL.NEEDS_CHANGE_REF.indexOf(ls[0]) < 0 && AL.props(o, "Change Reference").length)
                    report.warning(C, o, "Change Reference is set on " + ls[0] + " content: remove it once the change is done");
            }

            if (isRel) {
                ["Protocol", "Standard"].forEach(function (k) {
                    if (AL.props(o, k).length && o.type !== "flow-relationship")
                        report.error(C, o, "'" + k + "' is set on a relationship only when it is a Flow");
                });
                return;
            }

            // States, modes and transitions
            var states = AL.props(o, "State");
            var stateNames = states.concat(states.map(function (s) { var p = AL.parseNameValue(s); return p ? p.value : s; }));
            AL.props(o, "Initial State").forEach(function (s) {
                if (stateNames.indexOf(s) < 0) report.error(C, o, "Initial State '" + s + "' is not a declared State");
            });
            AL.props(o, "State Transition").forEach(function (s) {
                var t = AL.parseTransition(s);
                if (!t) { report.error(C, o, "State Transition '" + s + "' is not '<From> -> <To> [<Event>]'"); return; }
                [t.from, t.to].forEach(function (x) {
                    if (stateNames.indexOf(x) < 0) report.error(C, o, "State Transition '" + s + "': '" + x + "' is not a declared State");
                });
                if (t.event) {
                    var ev = events[t.event];
                    if (!ev) { report.error(C, o, "State Transition '" + s + "': no Event element named '" + t.event + "'"); return; }
                    var expected = BEHAVIOUR.test(o.type) ? "triggering-relationship" : "association-relationship";
                    var linked = ev.some(function (e) {
                        return $(e).rels(expected).filter(function (r) { return r.source.id === o.id || r.target.id === o.id; }).size() > 0;
                    });
                    if (!linked) report.warning(C, o, "event '" + t.event + "' is not linked to this element by " +
                        (expected === "triggering-relationship" ? "triggering" : "association"));
                }
            });

            // Attributes and physical characteristics
            AL.props(o, "Attribute").forEach(function (s) {
                if (!AL.parseNameValue(s)) report.error(C, o, "Attribute '" + s + "' is not '<name>: <type>'");
            });
            if (AL.props(o, "Attribute").length) {
                if (o.type === "business-object" && o.specialization !== "Information Object")
                    report.warning(C, o, "Attribute is meant for an Information Object (Business Object specialised) or a Data Object");
                else if (o.type !== "business-object" && o.type !== "data-object")
                    report.error(C, o, "Attribute is set only on an Information Object or a Data Object");
            }
            AL.props(o, "Physical Characteristic").forEach(function (s) {
                if (!AL.parseNameValue(s)) report.error(C, o, "Physical Characteristic '" + s + "' is not '<name>: <value>'");
            });
            if (AL.props(o, "Physical Characteristic").length && o.type !== "data-object")
                report.error(C, o, "Physical Characteristic is set only on a Data Object");

            // Architecture Status (closed list, on an Architecture Work Product only)
            var as = AL.props(o, "Architecture Status");
            if (as.length) {
                if (AL.ARCHITECTURE_STATUS.indexOf(as[0]) < 0)
                    report.error(C, o, "Architecture Status '" + as[0] + "' is not one of " + AL.ARCHITECTURE_STATUS.join(", "));
                if (!(o.type === "deliverable" && o.specialization === "Architecture Work Product"))
                    report.error(C, o, "Architecture Status is set only on an Architecture Work Product (Deliverable specialised)");
            }

            // Readiness Level
            if (AL.props(o, "Readiness Level").length && !(o.type === "implementation-event" && o.specialization === "Milestone"))
                report.error(C, o, "Readiness Level is set only on a Milestone (Implementation Event specialised)");
        }

        contentOf("element").forEach(function (e) { checkObject(e, false); });
        contentOf("relationship").forEach(function (r) { checkObject(r, true); });
    }

    // ---------- 6. Conventions ----------
    // C1 element or relationship outside the Architecture Repositories zone (error);
    // C2 element outside the folder of its type, or of its specialisation (warning);
    // C3 element, view or folder without documentation (warning); C4 empty name (error);
    // C5 name not in Title Case (warning); C6 specialisation not defined by the template (warning).
    // Folders are read from the model: no folder name is hard-coded (principle J2).
    function conventions(report) {
        var C = "Conventions";

        var place = placement();
        var chain = place.chain, typeFolder = place.typeFolder, specFolder = place.specFolder;
        var templateSpecs = place.templateSpecs, specKeys = place.specKeys;
        function where(f) { return AL.pathOf(f) + " / " + f.name; }
        function nameRules(o, name) {
            if (!String(name || "").trim()) { report.error(C, o, "name is empty"); return; }
            var bad = AL.titleCaseProblems(name);
            if (bad.length) report.warning(C, o, "name is not in Title Case ('" + bad.join("', '") + "')");
        }
        function documented(o, what) {
            if (!String(o.documentation || "").trim()) report.warning(C, o, what + " has no documentation");
        }

        contentOf("element").forEach(function (o) {
            var ch = chain(o), names = ch.map(function (f) { return f.name; });
            if (names[1] !== AL.REPOS) {
                report.error(C, o, "not in the Architecture Repositories zone: move it to '" + names[0] + " / " + AL.REPOS + "'" + TIDY);
            } else if (o.type !== "junction") {
                var ids = ch.map(function (f) { return f.id; });
                var tf = typeFolder(names[0], o.type);
                if (tf && ids.indexOf(tf.id) < 0) {
                    report.warning(C, o, "not in the folder of its type: move it to '" + where(tf) + "'");
                } else if (tf && o.specialization) {
                    var sf = specFolder(tf, o.specialization);
                    if (sf && ids.indexOf(sf.id) < 0)
                        report.warning(C, o, "not in the folder of its specialisation: move it to '" + where(sf) + "'");
                } else if (tf) {
                    var below = ch.slice(ids.indexOf(tf.id) + 1).filter(function (f) { return specKeys.indexOf(AL.singular(f.name)) >= 0; });
                    if (below.length)
                        report.warning(C, o, "has no specialisation but is in the folder '" + below[0].name + "' of a specialisation");
                }
            }
            if (o.specialization && !templateSpecs[o.type + "|" + o.specialization])
                report.warning(C, o, "specialisation '" + o.specialization + "' is not defined by the template for the type " +
                    AL.typeLabel(o.type) + SPEC_HINT);
            if (o.type === "junction") return;
            nameRules(o, o.name);
            documented(o, "element");
        });

        contentOf("relationship").forEach(function (r) {
            var names = chain(r).map(function (f) { return f.name; });
            if (names[1] !== AL.REPOS)
                report.error(C, r, "not in the Architecture Repositories zone: move it to '" + names[0] + " / " + AL.REPOS + "'" + TIDY);
            if (r.specialization && !templateSpecs[r.type + "|" + r.specialization])
                report.warning(C, r, "specialisation '" + r.specialization + "' is not defined by the template for the type " +
                    AL.typeLabel(r.type) + SPEC_HINT);
        });

        contentOf("archimate-diagram-model").forEach(function (v) {
            var path = AL.folderPath(v);
            if (path.length === 1 && v.name === "0 Read Me") return;
            var n = AL.parseViewName(v.name);
            nameRules(v, n ? n.subject : v.name);
            documented(v, "view");
        });

        contentOf("folder").forEach(function (f) { documented(f, "folder"); });
    }

    function runAndPrint(name, fn) {
        var r = new AL.Report(name);
        fn(r);
        r.print();
        return r;
    }

    return {
        metamodelLinks: metamodelLinks, views: views, properties: properties, conventions: conventions,
        placement: placement, contentOf: contentOf, runAndPrint: runAndPrint
    };
})();
