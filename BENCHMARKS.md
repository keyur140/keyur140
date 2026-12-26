# KP26 Research Lab — Benchmarks (all 17 projects)

Author: KEYUR SHAILESHKUMAR PATEL, KP26 Research Lab (independent) · ORCID [0009-0008-5261-043X](https://orcid.org/0009-0008-5261-043X)

Checked 25 December 2026; the rows of KP26 Method and KP26 Shrink again on 26 December 2026. Facts only. Every number is labelled by how it was obtained; numbers from different labels are never added together as if they were the same kind of evidence.

## Labels

| Label | Meaning |
|---|---|
| **Registered** | Protocol frozen on OSF before the run; result reported against that protocol, including misses. |
| **Preregistered — pending** | Protocol frozen; the registered run has not happened yet. No result is claimed. |
| **Exploratory** | Measured without a frozen protocol, or on generated/small inputs. Not a confirmatory result. |
| **Device** | Tried on a real device by the author. One device, one user: a smoke test, not a trial. |
| **Software checks** | Automatic tests/checks in the repository. They test the code, not the science. |
| **Not measured** | No benchmark exists yet. Stated plainly rather than left blank. |

## Totals (25 December 2026)

| Count | Value | Source |
|---|---:|---|
| Projects in this table | 17 | Profile atlas |
| Projects with a completed registered result | 5 | Registered-results table below |
| OSF registrations | 17 | Profile |
| ORCID works | 43 | ORCID record, after adding KP26 Shrink v1.2.1 DOI |
| Papers under review | 7 | Profile |
| Papers held (not submitted) | 1 | Profile |
| KP26 Shrink release | v1.3.1 (Latest, without the Android app); v1.2.1 is the last one with the Android app | GitHub releases, 26 December 2026 |
| KP26 Shrink Zenodo version DOI | v1.3.1: 10.5281/zenodo.25660806; v1.2.1: 10.5281/zenodo.25637455 | Zenodo records |
| KP26 Shrink Zenodo all-versions DOI | 10.5281/zenodo.25616747 | Zenodo record |
| KP26 Shrink APK SHA-256 (v1.2.1) | `d304032d629d519903f302918f5950df8f21f57bca9fd8edf9e9fbb2d6c7611b` | Release asset digest |

## All 17 projects

| # | Project | Label | Benchmark / status (exact) | Registration / DOI |
|---:|---|---|---|---|
| 1 | KP26 Method | Software checks | Method v1.2.6; kp26kit 415 tests, 107 adversarial; break-it evaluation 28 of 34 attacks detected, 6 missed | OSF osf.io/xte3m; Zenodo v1.2.6 10.5281/zenodo.25662229; PyPI kp26kit 1.2.6 |
| 2 | EARLY-ACT — food-price early warning | Registered | Stage A on hidden years (2020-01 to 2026-11): 11.3% less error than “no change” three months ahead over 516,400 forecasts in 81 countries; 80% ranges held the real price 80.9% of the time; H1a, H1b, H2, H3 supported, H4 (rainfall) not; red warnings are weak | OSF (see profile) |
| 3 | MEWS — migration early warning | Registered (study 1) + Preregistered (study 2) | Study 1 locked years (2019 onward, run 15 Dec 2026): three months ahead main model beat baseline on 6 of 6 routes by 29% to 66%, significant on 5 of 6; 8-in-10 ranges held 90% of the time; H1 and H4 supported, H2, H3, H5 not. Study 2 registered, scored on 12 sealed 2027 months | OSF (see profile) |
| 4 | Regional Opportunity Finder | Registered | Run once (19 Dec 2026): 25 comparisons — 4 supported, 13 not supported, 6 uninformative, 2 not testable; ML beat classic formula for country exports (mean AUC 0.756 vs 0.691) and Indian talukas (0.683 vs 0.675); AI re-ranker did not beat ML in any judgeable group; known-answer checks 76 of 78 | OSF (see profile) |
| 5 | Vidya Open | Registered + Exploratory audits | Registered fact-check run once (18 Dec 2026): checker wrongly confirmed 2 of 1,405 planted false facts and 0 of 349 sealed false science answers, so safety hypothesis P1 holds (p = 0.030); confirmed 0 of 818 HaluEval and 0 of 242 PubHealth false claims, and 36 of 378 true facts; P2, H3, H5 not run yet | OSF (see profile) |
| 6 | KeyurTattva Orchestra | Registered | Full run, 1,152 pieces: MIDI route 3 of 4 hypotheses supported, dynamics accuracy +0.92, dynamic range +22.2 dB; prompt-only text-to-audio (MusicGen, Stable Audio) 0 of 4 | OSF (see profile) |
| 7 | Discovery Horizon | Preregistered — confirmatory run in progress | 46,469 of 76,431 answers (24 Dec 2026); no registered result yet | OSF (see profile) |
| 8 | Logic × AI | Preregistered — confirmatory run started | No registered result yet | OSF (see profile) |
| 9 | Meaning Translator | Preregistered — pending | No registered result yet | OSF (see profile) |
| 10 | Monoculture Alarm | Preregistered + Exploratory pilot | Pilot null; no registered result yet | OSF (see profile) |
| 11 | Wake-up Engine | Preregistered — confirmatory test running | No registered result yet | OSF (see profile) |
| 12 | Replication Oracle | Preregistered — forecasts locked before outcomes | No registered result yet | OSF (see profile) |
| 13 | AI-to-learner ECG age | Preregistered — pending | No registered result yet | OSF (see profile) |
| 14 | Charter-Eval | Preregistered + Exploratory development runs | Development runs reported; no registered result yet | OSF (see profile) |
| 15 | FS-AI-OPEN | Exploratory (synthetic-validated) + Software checks | Synthetic-validated; 194 integrity checks per profile benchmark suite | Zenodo (see profile) |
| 16 | AI AUDIT ACT KP26 | Exploratory / frozen public | Release v1.0.1; no registered result claimed in profile | OSF + Zenodo (see profile) |
| 17 | KP26 Shrink | Exploratory + Device + Software checks | v1.2.1: 207 automatic tests on five Python versions; all measurements exploratory (few, generated test files); registered test OSF 10.17605/OSF.IO/SBDA3 not yet run; browser app tried in Chromium, Android app on virtual phones (Android 9, 11, 14, 16), not Safari/Firefox and not a real phone for v1.2.1; earlier app version device-tested by the author on a Galaxy S25 Ultra (24 December 2026) — Device label, one device | Zenodo 10.5281/zenodo.25637455 (v1.2.1); all versions 10.5281/zenodo.25616747 |

## Registered results (the five)

| Project | Registered result | Honest limit |
|---|---|---|
| EARLY-ACT | 11.3% less error than “no change”, 516,400 forecasts, 81 countries | H4 not supported; red warnings weak |
| MEWS study 1 | Beat baseline 6 of 6 routes by 29–66%, significant 5 of 6 | H2, H3, H5 not supported |
| Regional Opportunity Finder | 4 of 25 comparisons supported | 13 not supported, 6 uninformative, 2 not testable |
| Vidya Open | Wrongly confirmed 2 of 1,405 planted false facts; P1 holds (p = 0.030) | P2, H3, H5 not run yet |
| KeyurTattva Orchestra | MIDI 3 of 4 hypotheses; prompt-only 0 of 4 | Structure helps only when score is controlled |

## Corrections on record

- KP26 Shrink: the v1.1.0 report claim “adaptive wins 3/3” did not hold and is corrected in the [Shrink wiki benchmarks page](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence).
- Source for every row above: the profile README registered-results and project-atlas tables, cross-checked 25 December 2026; each project's own repository is linked from the profile atlas.

## Links

- [Profile README](README.md) · [Website](https://keyur140.github.io/keyur140/) · [KP26 Shrink](https://github.com/keyur140/kp26-shrink) · [Shrink benchmarks wiki](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence)

Conducted independently; not an official Brunel University London project.
