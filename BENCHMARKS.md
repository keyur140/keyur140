# KP26 Research Lab — Benchmarks (all 17 projects)

Author: KEYUR SHAILESHKUMAR PATEL, KP26 Research Lab (independent) · ORCID [0009-0008-5261-043X](https://orcid.org/0009-0008-5261-043X)

Checked 25 December 2026. Facts only. Every number is labelled by how it was obtained; numbers from different labels are never added together as if they were the same kind of evidence.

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
| KP26 Shrink release | v1.2.1 (Latest) | GitHub release, 25 December 2026 |
| KP26 Shrink Zenodo version DOI | 10.5281/zenodo.25637455 | Zenodo record |
| KP26 Shrink Zenodo all-versions DOI | 10.5281/zenodo.25616747 | Zenodo record |
| KP26 Shrink APK SHA-256 | `d304032d629d519903f302918f5950df8f21f57bca9fd8edf9e9fbb2d6c7611b` | Release asset digest |

## All 17 projects

| # | Project | Label | Benchmark / status (exact) | Registration / DOI |
|---:|---|---|---|---|
| 1 | KP26 Method | Exploratory | 324 software tests (kp26kit); registered benchmark run not yet done | OSF 10.17605/OSF.IO/7XK9A |
| 2 | EARLY — AI safety early warning | Registered | AUPRC 0.984 vs 0.980 baseline, n=24 held-out model–hazard pairs, CI includes zero; misses reported | OSF 10.17605/OSF.IO/BWFK5 |
| 3 | KP26 MEWS | Registered | 0.947 AUROC vs 0.922, n=1,405 patient admissions, single-site retrospective, CI includes zero | OSF 10.17605/OSF.IO/HW2CN |
| 4 | KP26 Regional MEWS | Registered | External: 0.922 → 0.938 AUROC on eICU, CI includes zero; regional transfer failed for 4 of 6 units; one region n=23 | OSF 10.17605/OSF.IO/5MXJD |
| 5 | KP26 Vidya | Registered | 0.948 AUROC vs 0.935, n=1,405 patient admissions, single-site retrospective, CI includes zero. Note: the profile atlas elsewhere says n=1,397; the registered-results table says 1,405 — discrepancy flagged, not resolved here | OSF 10.17605/OSF.IO/4S2BK |
| 6 | KP26 Orchestra | Exploratory | 11 of 21 planned registered metrics measured so far; registered run pending | OSF 10.17605/OSF.IO/EXF2R |
| 7 | KP26 Discovery | Preregistered — pending | No registered result yet; paper held | OSF 10.17605/OSF.IO/NZJPA |
| 8 | KP26 Logic | Exploratory | Synthetic/symbolic data only; no registered result yet | OSF 10.17605/OSF.IO/JX6R9 |
| 9 | KP26 Meaning | Exploratory | Synthetic/symbolic data only; no registered result yet | OSF 10.17605/OSF.IO/62M9A |
| 10 | KP26 Monoculture | Preregistered — pending | No registered result yet | OSF 10.17605/OSF.IO/Y8P5Z |
| 11 | KP26 Wake | Preregistered — pending | No registered result yet | OSF 10.17605/OSF.IO/GQJX4 |
| 12 | KP26 Replication | Preregistered — pending | No registered result yet | OSF 10.17605/OSF.IO/5D2X8 |
| 13 | KP26 ECG | Registered | Paper under review; result reported in the paper, not restated here | OSF 10.17605/OSF.IO/9U8H3 |
| 14 | KP26 Charter | Exploratory | Protocol/audit artefact; no outcome benchmark claimed | OSF 10.17605/OSF.IO/2D8K5 |
| 15 | FS-AI | Software checks | 194 integrity checks; zero dependencies | OSF 10.17605/OSF.IO/R3M2H |
| 16 | KP26 AI Audit | Not measured | No benchmark published yet | OSF 10.17605/OSF.IO/M5H6F |
| 17 | KP26 Shrink | Exploratory + Device + Software checks | v1.2.1: 207 automatic tests on five Python versions; all measurements exploratory (few, generated test files); registered test OSF 10.17605/OSF.IO/SBDA3 not yet run; browser app tried in Chromium, Android app on virtual phones (Android 9, 11, 14, 16), not Safari/Firefox and not a real phone for v1.2.1; earlier app version device-tested by the author on a Galaxy S25 Ultra (24 December 2026) — Device label, one device | Zenodo 10.5281/zenodo.25637455 (v1.2.1); all versions 10.5281/zenodo.25616747 |

## Registered results (the five)

| Project | Registered result | Honest limit |
|---|---|---|
| EARLY | AUPRC 0.984 vs 0.980, n=24 | CI includes zero |
| MEWS | 0.947 vs 0.922 AUROC, n=1,405 | Single-site retrospective; CI includes zero |
| Regional MEWS | 0.922 → 0.938 AUROC (eICU) | CI includes zero; 4 of 6 units failed transfer; one region n=23 |
| Vidya | 0.948 vs 0.935 AUROC, n=1,405 | Single-site retrospective; CI includes zero; n discrepancy flagged above |
| ECG | Reported in paper under review | Not restated here |

## Corrections on record

- KP26 Shrink: the v1.1.0 report claim “adaptive wins 3/3” did not hold and is corrected in the [Shrink wiki benchmarks page](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence).
- Vidya sample size is stated as both 1,397 and 1,405 in the profile; flagged above until the source record is checked.

## Links

- [Profile README](README.md) · [Website](https://keyur140.github.io/keyur140/) · [KP26 Shrink](https://github.com/keyur140/kp26-shrink) · [Shrink benchmarks wiki](https://github.com/keyur140/kp26-shrink/wiki/Benchmarks-and-Evidence)

Conducted independently; not an official Brunel University London project.
