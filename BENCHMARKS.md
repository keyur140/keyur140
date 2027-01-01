# KP26 Research Lab — Benchmarks (all 18 projects)

Author: KEYUR SHAILESHKUMAR PATEL, KP26 Research Lab (independent) · ORCID [0009-0008-5261-043X](https://orcid.org/0009-0008-5261-043X)

Checked 25 December 2026; the rows of KP26 Method and KP26 Shrink again on 26 December 2026; counts, Vidya Open, Discovery Horizon, KP26 Shrink and KP26 World Ledger refreshed 29 December 2026; every registered result and every running study compared with its repository again on 1 January 2027 (no new registered result; five stand). Facts only. Every number is labelled by how it was obtained; numbers from different labels are never added together as if they were the same kind of evidence.

## Labels

| Label | Meaning |
|---|---|
| **Registered** | Protocol frozen on OSF before the run; result reported against that protocol, including misses. |
| **Preregistered — pending** | Protocol frozen; the registered run has not happened yet. No result is claimed. |
| **Exploratory** | Measured without a frozen protocol, or on generated/small inputs. Not a confirmatory result. |
| **Device** | Tried on a real device by the author. One device, one user: a smoke test, not a trial. |
| **Software checks** | Automatic tests/checks in the repository. They test the code, not the science. |
| **Not measured** | No benchmark exists yet. Stated plainly rather than left blank. |

## Totals (29 December 2026)

| Count | Value | Source |
|---|---:|---|
| Projects in this table | 18 | Profile atlas |
| Projects with a completed registered result | 5 | Registered-results table below |
| OSF registrations | 18 | Profile |
| ORCID works | 43 | ORCID record (count before the next ORCID refresh) |
| Papers under review | 10 | Profile |
| Papers held (not submitted) | 1 | Profile |
| KP26 Shrink release | v1.4.0 (Latest, with the signed Android app) | GitHub releases |
| PyPI packages | 4 (kp26kit, kp26-shrink, ai-audit-act-kp26, kp26-world-ledger) | PyPI |
| KP26 World Ledger release | v0.1.3 | GitHub releases |
| KP26 World Ledger Zenodo DOI | all versions: 10.5281/zenodo.25768572 | Zenodo record |
| KP26 Shrink Zenodo all-versions DOI | 10.5281/zenodo.25616747 | Zenodo record |

## All 18 projects

| # | Project | Label | Benchmark / status (exact) | Registration / DOI |
|---:|---|---|---|---|
| 1 | KP26 Method | Software checks | Method v1.2.6; kp26kit 415 tests, 107 adversarial; break-it evaluation 28 of 34 attacks detected, 6 missed | OSF osf.io/xte3m; Zenodo v1.2.6 10.5281/zenodo.25662229; PyPI kp26kit 1.2.6 |
| 2 | EARLY-ACT — food-price early warning | Registered | Stage A on hidden years (2020-01 to 2026-11): 11.3% less error than “no change” three months ahead over 516,400 forecasts in 81 countries; 80% ranges held the real price 80.9% of the time; H1a, H1b, H2, H3 supported, H4 (rainfall) not; red warnings are weak | OSF (see profile) |
| 3 | MEWS — migration early warning | Registered (study 1) + Preregistered (study 2) | Study 1 locked years (2019 onward, run 15 Dec 2026): three months ahead main model beat baseline on 6 of 6 routes by 29% to 66%, significant on 5 of 6; 8-in-10 ranges held 90% of the time; H1 and H4 supported, H2, H3, H5 not. Study 2 registered, scored on 12 sealed 2027 months | OSF (see profile) |
| 4 | Regional Opportunity Finder | Registered | Run once (19 Dec 2026): 25 comparisons — 4 supported, 13 not supported, 6 uninformative, 2 not testable; ML beat classic formula for country exports (mean AUC 0.756 vs 0.691) and Indian talukas (0.683 vs 0.675); AI re-ranker did not beat ML in any judgeable group; known-answer checks 76 of 78 | OSF (see profile) |
| 5 | Vidya Open | Registered + Exploratory audits | v0.2.0 registered results (27 Dec 2026): P1 holds — checker wrongly confirmed 2 of 1,405 planted false facts and 0 of 349 sealed false science answers (p = 0.030), 0 of 818 HaluEval and 0 of 242 PubHealth false claims, 36 of 378 true facts; P2 holds — 0 of 481 genuine lines rejected, 2,010 of 2,023 planted errors caught; H5 mixed — supported for 2 of 4 small models, not 2 of 4; FLORES-200 H5a supported 14 of 16 languages (p = 0.000076), H5b 0 of 13,603 accepted sentences lost a number or sign; lessons 28,614 exist, 10,186 learner-openable; no learner testing, native-speaker check Gujarati/Hindi/English only | OSF (see profile) |
| 6 | KeyurTattva Orchestra | Registered | Full run, 1,152 pieces: MIDI route 3 of 4 hypotheses supported, dynamics accuracy +0.92, dynamic range +22.2 dB; prompt-only text-to-audio (MusicGen, Stable Audio) 0 of 4 | OSF (see profile) |
| 7 | Discovery Horizon | Preregistered — confirmatory run in progress | 75,625 of 76,431 rows, 69 of 70 models (31 Dec 2026); no registered result yet | OSF (see profile) |
| 8 | Logic × AI | Preregistered — confirmatory run started | No registered result yet | OSF (see profile) |
| 9 | Meaning Translator | Preregistered — pending | No registered result yet | OSF (see profile) |
| 10 | Monoculture Alarm | Preregistered + Exploratory pilot | Pilot null; no registered result yet | OSF (see profile) |
| 11 | Wake-up Engine | Preregistered — confirmatory test running | No registered result yet | OSF (see profile) |
| 12 | Replication Oracle | Preregistered — forecasts locked before outcomes | No registered result yet | OSF (see profile) |
| 13 | AI-to-learner ECG age | Preregistered — pending | No registered result yet | OSF (see profile) |
| 14 | Charter-Eval | Preregistered + Exploratory development runs | Development runs reported; no registered result yet | OSF (see profile) |
| 15 | FS-AI-OPEN | Exploratory (synthetic-validated) + Software checks | Synthetic-validated; 194 integrity checks per profile benchmark suite | Zenodo (see profile) |
| 16 | AI AUDIT ACT KP26 | Exploratory / frozen public | Release v1.0.1, Python package 0.1.3; real duties 37/40, testability 8/37, author agreement 6/10, EU–UK 10/74/26 model-labelled; OSF results deposit, not preregistration; no registered result claimed | OSF + Zenodo (see profile) |
| 17 | KP26 Shrink | Exploratory + Device + Software checks | v1.4.0: 240 automatic tests; all measurements exploratory (few, generated test files); registered test OSF 10.17605/OSF.IO/SBDA3 not yet run; earlier app version device-tested by the author on a Galaxy S23 Ultra (24 December 2026, 6 files, Smart mode, perceptual, not bit-exact: 139.18 MB → 5.93 MB, ×23.47) — Device label, one device; real-phone testing of v1.4.0 not done | Zenodo all versions 10.5281/zenodo.25616747; PyPI kp26-shrink 1.4.0 |
| 18 | KP26 World Ledger | Preregistered + Exploratory | v0.1.3 public; 249 country entries, sealed study snapshot 296 entities × 12 series, 120,593 values, 47.77% missing; exploratory Run A no-change baseline best 54/60 cells vs drift 5 (honest null), Run B till 2026 reported; probabilities issued 0; first monthly data read on 1 January 2027 (478,771 World Bank values, 1,178 projects; nothing changed against December); no registered result yet | OSF 10.17605/OSF.IO/EJZV4; Zenodo all versions 10.5281/zenodo.25768572; PyPI kp26-world-ledger 0.1.3 |

## Registered results (the five)

| Project | Registered result | Honest limit |
|---|---|---|
| EARLY-ACT | 11.3% less error than “no change”, 516,400 forecasts, 81 countries | H4 not supported; red warnings weak |
| MEWS study 1 | Beat baseline 6 of 6 routes by 29–66%, significant 5 of 6 | H2, H3, H5 not supported |
| Regional Opportunity Finder | 4 of 25 comparisons supported | 13 not supported, 6 uninformative, 2 not testable |
| Vidya Open | P1 holds (2 of 1,405 planted false facts confirmed, p = 0.030); P2 holds (0 of 481 genuine lines rejected; 2,010 of 2,023 planted errors caught); FLORES-200 H5a 14 of 16 languages | H5 mixed (2 of 4 small models); no learner testing; native-speaker check Gujarati/Hindi/English only |
| KeyurTattva Orchestra | MIDI 3 of 4 hypotheses; prompt-only 0 of 4 | Structure helps only when score is controlled |

## Corrections on record

- KP26 Shrink: the v1.1.0 report claim “adaptive wins 3/3” did not hold and is corrected in the [Shrink wiki benchmarks page](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence).
- Source for every row above: the profile README registered-results and project-atlas tables, cross-checked 25 December 2026 and refreshed 29 December 2026 for counts, Vidya Open, Discovery Horizon, KP26 Shrink and KP26 World Ledger, and compared with every repository again on 1 January 2027; each project's own repository is linked from the profile atlas.

## Links

- [Profile README](README.md) · [Website](https://keyur140.github.io/keyur140/) · [KP26 Shrink](https://github.com/keyur140/kp26-shrink) · [Shrink benchmarks wiki](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence)

Conducted independently; not an official Brunel University London project.
