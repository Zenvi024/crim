# Finals build plan (Crim 1, Prof. Gutierrez)

**Exam:** Monday, 14 December 2026, 2:00–5:00 p.m. Cumulative (Arts. 1–113). 10 problems + 2 objective questions, about 15 minutes each, IRAC.

**Standard:** same as the midterm site. Verbatim codal with cloze marks; every element and requisite explained; Reyes synthesis; every case checked against its original decision (`cases/`), placed inline; digests used to see what the class stresses; no source or reviewer attribution in the published page.

## Scope decisions (from Zen, 28 Nov)

- Build everything on the syllabus, including penalties-area material.
- Add a **"Hide penalties" toggle at the top** of the site. It hides the whole penalties block (and its drill cards) in case it is excluded.
- For now, treat these as **not** penalties (always shown): complex crimes, continued crime, application of penalties, children in conflict with the law (RA 9344), death penalty.
- Probation: uncertain. Build it, and put it **inside** the toggle.
- Special laws and penalty computation are not examined: cover RA 9344, PD 1612, PD 1829, RA 9346/7659 and PD 968/RA 10707 only as far as the syllabus cases need them; no computation drills.

## Sources

| What | Where |
| --- | --- |
| 58 finals decisions (LawPhil, plain text) | `cases/` (index in `README.md`) |
| Callins v. Collins, State v. Makwanyane, Second Optional Protocol | `other/` |
| Full block digests (all topics, through Carpio v. Doroja) | `digests/b30_digests_full.txt` |
| RPC (Act 3815) for verbatim codal, special laws | `laws/` |
| Reyes, Book I (through Art. 113) | repo root PDF; text in the session scratchpad `raw/reyes.txt` (regenerate with `pdftotext -layout`) |
| Finals reviewers (Art. 12 to PD 1829; penalties) | `OneDrive_2026-11-02.zip` → `Finals Reviewer.pdf`; `00 Law 109 B28 Finals Reviewer.pdf` |

Digests cover Navarro and Torrefiel (Court of Appeals, not online). Undigested, so digest from the original: Enrile v. Salazar, Napolis, Toling, Simon, Declarador, Echegaray, Callins, Makwanyane, Colinares, Suyan, Castro v. Bustos, Bayotas (and check Valdez, De Leon, Ducosin, Formigones).

## Batches (each ends with build + test + commit + push)

1. ✅ **Codal and structure** (done 28 Nov: `codal_finals.js`, `elements_finals.js`, `reviewer_finals.js`, toggle in header; chapter keys a12, a13, a14, a15, a16, cx, apen, cicl, death, prob, a89, a100; `pen:true` on cx, apen, cicl, death, prob). Verbatim Arts. 12–20 and 89–113 from `laws/rpc_act3815.txt` into `codal.js` (cloze marks, RA 10951 amounts where they apply); requisite lists for every paragraph into `ELEMENTS`; the penalties toggle (UI + a `pen:true` flag on chapters, cases and cards); chapter shells.
2. ✅ **Art. 12 (19 cases) + instigation/entrapment** (done 28 Nov: `cases_finals.js` with `SHORT_FIN`; Chapter 14 rewritten with 8 sections; finals ids checked in build.py — add each batch's ids to `fin`). Cases into `cases_finals.js` (same fields as `cases.js`), checked against originals; reviewer chapter with inline cases and visuals.
3. ✅ **Arts. 13–15 (16 cases)** (done 28 Nov: Chapters 15–17 rewritten; Rodil re-fetched, as the first fetch was Rodil v. Garcia, a bail case, now in `cases/_alt/`; all other fetched titles checked against the syllabus). Mitigating, aggravating, alternative; reviewer chapters.
4. ✅ **Arts. 16–19 (10 cases)**, then **complex crimes, continued crime, application of penalties (8)** (done 28 Nov: Chapters 18–20 rewritten; Salvilla re-placed under complex crimes; the digests' "People v. Valdez (2000)" is a different case, so the 1999 original was used; Doble, Enrile, Napolis, Toling, Ducosin and Simon digested from the originals).
5. ✅ **CICL, death penalty, probation (toggle), extinction (Arts. 89–99), civil liability (Arts. 100–113)** (done 28 Nov: 9 cases from the originals, Callins and Makwanyane from the uploaded texts; Chapters 21–25 rewritten).
6. ✅ **Finals practice** (done 28 Nov: `samplex_final.js` Final mock C with 15-minute timers; 15 finals maxims in 4 new groups; Chapter 0, header, Today plan and countdown set for 14 Dec; artifact republished). cumulative mock exams in the new format (10 problems + 2 objective, IRAC model answers, mixing midterm and finals doctrines); finals maxims; Today-tab countdown to 14 Dec; full test at 400/1280 px, light/dark; republish the artifact.

## Expansion pass (from 7 Dec)

Goal: rewrite the finals chapters in the midterm textbook style (prose that explains every requisite, Reyes illustrations and extra cases as doctrine in the text, distinctions, traps), cross-checked against three new sources:

- `reviewers/h28_finals_reviewer.txt`: the 28H finals reviewer (Arts. 12–113, including the general penalty articles, Arts. 21–88). Useful doctrine; some citation slips (e.g., wrong G.R. numbers), so cite cases only after checking `cases/` or Reyes.
- `reviewers/reyes_study_notes.txt`: a summary of Reyes, article by article. Never named on the site. Typos exist; Reyes itself (repo root PDF; regenerate `raw/reyes.txt` with `pdftotext -layout`) controls.
- `digests/b30_digests_v2.txt`: the updated block digests. New digests: Doble, Enrile, Ducosin, Simon, Declarador, Callins, Suyan, Castro v. Bustos, Bayotas. Revised: Salvilla, Talingdan, Valdez (2000, still the wrong Valdez).

Batches:
- R1 ✅ Art. 12 (Chapter 14): 9 sections; insanity tests and proof, disorders table, minority table, accident illustrations, duress limits, lawful cause, absolutory causes, complete defenses.
- R2 ✅ Art. 13 (Chapter 15): 11 sections; ordinary vs. privileged, incomplete justification table, praeter intentionem rules, provocation, vindication, passion (with comparison table), surrender and plea, illness, analogous circumstances (Reyes pairings), personal nature.
- R3 ✅ Arts. 14–15 (Chapters 16–17): all 21 paragraphs in 14 sections (pleading rule, Art. 62 rules, dwelling table, alternative nighttime tests, band vs. superior strength, four forms of repetition, fire outcomes, premeditation and different victim, treachery rules and absorption, cruelty vs. ignominy, entry vs. breaking); Art. 15 relationship table, intoxication, instruction. Corrections: nighttime tests are alternative, not cumulative; ignominy needs a living victim (Carmina), contrary to 28H; affinity is covered by relationship, contrary to 28H.
- R4 ✅ Arts. 16–20 (Chapter 18): 8 sections; light-felony rules, active/passive subject, conspiracy limits table (De la Cerna, Timbol, parricide, treachery knowledge, negligence), three kinds of responsibility, inducement (forcing vs. inducing, Caimbre, Tamayo, proposal table, acquittal rule), cooperation by negligence, conspirator vs. accomplice, Art. 19 modes table, Art. 20 exception. Doble and Talingdan match the new digests.
- R5 ✅ Penalties area (Chapters 19–23, all under the toggle): Art. 48 rewritten (kinds table, act-counting table with the class bullet rule vs. Reyes/Buyco, necessary vs. indispensable, Bersabal, RA 8294, absorption, plurality, continued crime); Chapter 20 retitled "Arts. 21–88 · Penalties and their application" and absorbs the general principles (Arts. 21–24, classification and durations with RA 10951 fines, accessory penalties, Arts. 29/36/39, degree table, Arts. 49/59/60, Arts. 62–69, three-fold rule, ISL exclusions, execution); CICL (Sec. 7 presumption, RA 10630 Sec. 20-A, diversion table, Sec. 38/51, Declarador vs. Sarcia); death penalty (timeline, Arts. 47/83 as amended, arguments table, Protocol); probation (RA 10707 proviso, Sec. 9 as amended, Sec. 14, revocation, Suyan's due process holding).
- R6 ✅ Extinction (Chapter 24, 7 sections: nature and civil-liability table, death and the four Bayotas rules with Rule 111 Sec. 4, service/amnesty/pardon with Salle and recidivism, Arts. 90–91 with Act 3326 and RA 10951 boundary, Arts. 92–93 with Infante, marriage under Arts. 344 and 266-C, partial extinction with RA 10592 allowances and conditional pardon vs. parole) and civil liability (Chapter 25, 6 sections: basis and Rule 111, Art. 101 table, Arts. 102–103 with Art. 103 vs. Art. 2180, Arts. 104–107 with damages for death and Jugueta amounts, Arts. 108–111 apportionment, Arts. 112–113). Bayotas, Castro and Carpio match the new digests (the new Doroja digest mislabels the case as People v. Doroja (2000); it is Carpio v. Doroja, 1989). Final pass: RA 9344 Secs. 39, 40, 42 and 51 corrected in Chapter 21; mock answers, element cards and the penalties toggle re-checked; every rewritten chapter checked at phone width; republished.
