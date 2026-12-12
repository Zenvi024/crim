#!/usr/bin/env python3
"""Build data/popcodal.js: verbatim text for article pop-ups that the reviewer's CODAL (Arts. 1-20, 48, 89-113) lacks.

Sources: the per-article mirror of the Supreme Court E-Library text (github.com/lexifina/philippines-law,
act/1932/3815 for the RPC and ra/1950/386 for the Civil Code), and RA 8353 (LawPhil) for Arts. 266-A to 266-D.
That text is the original enactment, so `n` notes flag later amendments.

Usage: python3 tools/build_popcodal.py /path/to/philippines-law
"""
import json, pathlib, re, sys

MIRROR = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/home/user/lexifina/philippines-law")
OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "popcodal.js"

RPC_BOOK1 = [n for n in range(21, 89) if n != 48]          # Arts. 1-20, 48, 89-113 are already in CODAL
RPC_BOOK2 = [114, 115, 116, 124, 134, 135, 136, 141, 142, 148, 155, 157, 158, 159, 160, 171, 186, 204, 217, 218,
             245, 246, 247, 248, 249, 263, 266, 268, 275, 280, 285, 294, 299, 304, 308, 309, 310, 313, 328, 329,
             332, 333, 344, 346, 353, 365]
CIVIL = [15, 29, 30, 31, 32, 33, 34, 35, 429, 559, 1157, 1161, 1231, 2176, 2177, 2180, 2202, 2204, 2206]

B2 = "Original 1930 text. Many Book Two penalties and fines were later amended (e.g., by RA 7659 and RA 10951), so check the current figure before citing one."
DEATH = "Moot: RA 9346 (2006) prohibits the imposition of the death penalty."
NOTES = {
 "RPC 25": "Death can no longer be imposed: RA 9346 (2006) prohibits it. Fines are classified under Art. 26, as amended by RA 10951.",
 "RPC 26": "As amended by RA 10951 (2017): a fine is afflictive if over ₱1,200,000; correctional if ₱40,000 to ₱1,200,000; light if below ₱40,000. The amounts below are the 1930 text.",
 "RPC 27": "As amended by RA 7659 (1993): reclusion perpetua is 20 years and 1 day to 40 years. The other durations are unchanged.",
 "RPC 29": "Rewritten by RA 6127, E.O. 214 and RA 10592 (2013). Today preventive imprisonment is credited in full if the detainee agrees in writing to abide by the rules for convicted prisoners, and four-fifths if he does not; recidivists, those previously convicted twice or more, and those who failed to surrender when summoned get no credit.",
 "RPC 39": "As amended by RA 10159 (2012): one day of subsidiary imprisonment for each amount equal to the highest minimum wage prevailing in the Philippines at the time of judgment, in place of the 1930 rate.",
 "RPC 47": "As amended by RA 7659 (1993). " + DEATH,
 "RPC 62": "RA 7659 (1993) added a rule after par. 1: when the offender took advantage of his public position, the penalty is imposed in its maximum regardless of mitigating circumstances, and the maximum is also imposed when the crime is committed by an organized or syndicated crime group.",
 "RPC 68": "Par. 1 is superseded by RA 9344, as amended by RA 10630 (a child 15 or below is exempt). Par. 2 (one degree lower) still applies to a child above 15 and below 18 who acted with discernment.",
 "RPC 80": "Superseded by P.D. 603 and now RA 9344 (automatic suspension of sentence for children in conflict with the law).",
 "RPC 81": "Amended by RA 7659 and RA 8177 (lethal injection). " + DEATH,
 "RPC 82": DEATH, "RPC 84": DEATH, "RPC 85": DEATH,
 "RPC 83": "As amended by RA 7659 (1993). " + DEATH,
 "RPC 114": "Penalty amended by RA 7659 (1993) and the fine by RA 10951. " + DEATH,
 "RPC 134": "Amended by RA 6968 (1990), which also added coup d'état as Art. 134-A.",
 "RPC 135": "Amended by RA 6968 (1990, adding coup d'état) and, as to fines, by RA 10951.",
 "RPC 136": "Amended by RA 6968 (1990) to cover coup d'état, and as to fines by RA 10951.",
 "RPC 246": "Penalty amended by RA 7659 (1993) to reclusion perpetua to death; death is now barred by RA 9346.",
 "RPC 248": "Penalty amended by RA 7659 (1993) to reclusion perpetua to death; death is now barred by RA 9346.",
 "RPC 294": "Amended by RA 7659 (1993). " + DEATH,
 "RPC 266": "This is slight physical injuries (fines adjusted by RA 10951). Rape is in Arts. 266-A to 266-D, added by RA 8353.",
 "RPC 344": "Rape is no longer covered here: RA 8353 (1997) made it a crime against persons (Arts. 266-A to 266-D; see Art. 266-C on marriage).",
 "RPC 299": "Value thresholds and penalties amended by RA 10951 (2017).",
 "RPC 309": "Value brackets and penalties amended by RA 10951 (2017).",
 "RPC 365": "Fines amended by RA 10951 (2017).",
 "CC 2206": "The ₱3,000 floor is long outdated; civil indemnity for death is now fixed by jurisprudence.",
}

def art_file(folder, n):
    for f in (folder / f"art-{n:03d}.md", folder / f"art-{n:04d}.md"):
        if f.exists(): return f
    raise FileNotFoundError(f"{folder} art {n}")

def parse(path, n):
    lines = [l.strip() for l in path.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("# ")]
    first = re.sub(rf"^ART(?:ICLE)?\.?\s*{n}\.\s*", "", lines[0])
    m = re.match(r"(.{3,140}?)\.?\s*[—–]\s*(.*)$", first) or re.match(r"(.{3,140}?)\.-\s*(.*)$", first)
    if m:
        title, body0 = m.group(1).strip().rstrip("."), m.group(2).strip()
    else:
        title, body0 = "", first
    return title, [body0] + lines[1:]

RA8353 = {
 "266-A": ("Rape: When And How Committed", [
  "Rape is committed:",
  "1) By a man who shall have carnal knowledge of a woman under any of the following circumstances:",
  "a) Through force, threat, or intimidation;",
  "b) When the offended party is deprived of reason or otherwise unconscious;",
  "c) By means of fraudulent machination or grave abuse of authority; and",
  "d) When the offended party is under twelve (12) years of age or is demented, even though none of the circumstances mentioned above be present.",
  "2) By any person who, under any of the circumstances mentioned in paragraph 1 hereof, shall commit an act of sexual assault by inserting his penis into another person's mouth or anal orifice, or any instrument or object, into the genital or anal orifice of another person."],
  "Added by RA 8353 (1997). Par. 1(d) was amended by RA 11648 (2022), which raised the age from under 12 to under 16 years."),
 "266-B": ("Penalty", [
  "Rape under paragraph 1 of the next preceding article shall be punished by reclusion perpetua.",
  "Whenever the rape is committed with the use of a deadly weapon or by two or more persons, the penalty shall be reclusion perpetua to death.",
  "When by reason or on the occasion of the rape, the victim has become insane, the penalty shall become reclusion perpetua to death.",
  "When the rape is attempted and a homicide is committed by reason or on the occasion thereof, the penalty shall be reclusion perpetua to death.",
  "When by reason or on the occasion of the rape, homicide is committed, the penalty shall be death.",
  "The death penalty shall also be imposed if the crime of rape is committed with any of the following aggravating/qualifying circumstances:",
  "1) When the victim is under eighteen (18) years of age and the offender is a parent, ascendant, step-parent, guardian, relative by consanguinity or affinity within the third civil degree, or the common-law spouse of the parent of the victim;",
  "2) When the victim is under the custody of the police or military authorities or any law enforcement or penal institution;",
  "3) When the rape is committed in full view of the spouse, parent, any of the children or other relatives within the third civil degree of consanguinity;",
  "4) When the victim is a religious engaged in legitimate religious vocation or calling and is personally known to be such by the offender before or at the time of the commission of the crime;",
  "5) When the victim is a child below seven (7) years old;",
  "6) When the offender knows that he is afflicted with the Human Immuno-Deficiency Virus (HIV)/Acquired Immune Deficiency Syndrome (AIDS) or any other sexually transmissible disease and the virus or disease is transmitted to the victim;",
  "7) When committed by any member of the Armed Forces of the Philippines or para-military units thereof or the Philippine National Police or any law enforcement agency or penal institution, when the offender took advantage of his position to facilitate the commission of the crime;",
  "8) When by reason or on the occasion of the rape, the victim has suffered permanent physical mutilation or disability;",
  "9) When the offender knew of the pregnancy of the offended party at the time of the commission of the crime; and",
  "10) When the offender knew of the mental disability, emotional disorder and/or physical handicap of the offended party at the time of the commission of the crime.",
  "Rape under paragraph 2 of the next preceding article shall be punished by prision mayor.",
  "Whenever the rape is committed with the use of a deadly weapon or by two or more persons, the penalty shall be prision mayor to reclusion temporal.",
  "When by reason or on the occasion of the rape, the victim has become insane, the penalty shall be reclusion temporal.",
  "When the rape is attempted and a homicide is committed by reason or on the occasion thereof, the penalty shall be reclusion temporal to reclusion perpetua.",
  "When by reason or on the occasion of the rape, homicide is committed, the penalty shall be reclusion perpetua.",
  "Reclusion temporal shall be imposed if the rape is committed with any of the ten aggravating/ qualifying circumstances mentioned in this article."],
  "Added by RA 8353 (1997). " + DEATH + " Reclusion perpetua applies instead."),
 "266-C": ("Effect of Pardon", [
  "The subsequent valid marriage between the offended party shall extinguish the criminal action or the penalty imposed.",
  "In case it is the legal husband who is the offender, the subsequent forgiveness by the wife as the offended party shall extinguish the criminal action or the penalty: Provided, That the crime shall not be extinguished or the penalty shall not be abated if the marriage is void ab initio."],
  "Added by RA 8353 (1997). The published text reads “between the offended party”; it refers to the marriage between the offender and the offended party."),
 "266-D": ("Presumptions", [
  "Any physical overt act manifesting resistance against the act of rape in any degree from the offended party, or where the offended party is so situated as to render her/him incapable of giving valid consent, may be accepted as evidence in the prosecution of the acts punished under Article 266-A."],
  "Added by RA 8353 (1997)."),
}

# Hand-checked overrides where the 1930 source text is garbled or predates a key amendment.
FIX = {
 "RPC 25": ("Penalties which may be imposed", [
  "The penalties which may be imposed, according to this Code, and their different classes, are those included in the following:",
  "Scale", "Principal Penalties",
  "Capital punishment:", "Death.",
  "Afflictive penalties:", "Reclusion perpetua,", "Reclusion temporal,", "Perpetual or temporary absolute disqualification,", "Perpetual or temporary special disqualification,", "Prision mayor.",
  "Correctional penalties:", "Prision correccional,", "Arresto mayor,", "Suspension,", "Destierro.",
  "Light penalties:", "Arresto menor,", "Public censure.",
  "Penalties common to the three preceding classes:", "Fine, and", "Bond to keep the peace.",
  "Accessory Penalties",
  "Perpetual or temporary absolute disqualification,", "Perpetual or temporary special disqualification,", "Suspension from public office, the right to vote and be voted for, the profession or calling,", "Civil interdiction,", "Indemnification,", "Forfeiture or confiscation of instruments and proceeds of the offense,", "Payment of costs."], None),
 "RPC 21": ("Penalties that may be imposed", ["No felony shall be punishable by any penalty not prescribed by law prior to its commission."], None),
 "RPC 70": ("Successive service of sentence", [
  "When the culprit has to serve two or more penalties, he shall serve them simultaneously if the nature of the penalties will so permit; otherwise, the following rules shall be observed:",
  "In the imposition of the penalties, the order of their respective severity shall be followed so that they may be executed successively or as nearly as may be possible, should a pardon have been granted as to the penalty or penalties first imposed, or should they have been served out.",
  "For the purpose of applying the provisions of the next preceding paragraph the respective severity of the penalties shall be determined in accordance with the following scale:",
  "1. Death,", "2. Reclusion perpetua,", "3. Reclusion temporal,", "4. Prision mayor,", "5. Prision correccional,", "6. Arresto mayor,", "7. Arresto menor,", "8. Destierro,", "9. Perpetual absolute disqualification,", "10. Temporal absolute disqualification,", "11. Suspension from public office, the right to vote and be voted for, the right to follow a profession or calling, and", "12. Public censure.",
  "Notwithstanding the provisions of the rule next preceding, the maximum duration of the convict's sentence shall not be more than three-fold the length of time corresponding to the most severe of the penalties imposed upon him. No other penalty to which he may be liable shall be inflicted after the sum total of those imposed equals the same maximum period.",
  "Such maximum period shall in no case exceed forty years.",
  "In applying the provisions of this rule the duration of perpetual penalties (pena perpetua) shall be computed at thirty years."],
  "As amended by Com. Act No. 217 (1936), which added the three-fold rule and the 40-year cap."),
 "RPC 71": ("Graduated scales", [
  "In the case in which the law prescribes a penalty lower or higher by one or more degrees than another given penalty, the rules prescribed in Article 61 shall be observed in graduating such penalty.",
  "The lower or higher penalty shall be taken from the graduated scale in which is comprised the given penalty.",
  "The courts, in applying such lower or higher penalty, shall observe the following graduated scales:",
  "Scale No. 1", "1. Death,", "2. Reclusion perpetua,", "3. Reclusion temporal,", "4. Prision mayor,", "5. Prision correccional,", "6. Arresto mayor,", "7. Destierro,", "8. Arresto menor,", "9. Public censure,", "10. Fine.",
  "Scale No. 2", "1. Perpetual absolute disqualification,", "2. Temporary absolute disqualification,", "3. Suspension from public office, the right to vote and be voted for, the right to follow a profession or calling,", "4. Public censure,", "5. Fine."],
  "Death can no longer be imposed (RA 9346), so reclusion perpetua tops Scale No. 1 in practice."),
 "RPC 76": ("Legal period of duration of divisible penalties", [
  "The legal period of duration of divisible penalties shall be considered as divided into three parts, forming three periods, the minimum, the medium, and the maximum in the manner shown in the following table:",
  "Reclusion temporal: entire, 12 years and 1 day to 20 years; minimum, 12 years and 1 day to 14 years and 8 months; medium, 14 years, 8 months and 1 day to 17 years and 4 months; maximum, 17 years, 4 months and 1 day to 20 years.",
  "Prision mayor, absolute disqualification and special temporary disqualification: entire, 6 years and 1 day to 12 years; minimum, 6 years and 1 day to 8 years; medium, 8 years and 1 day to 10 years; maximum, 10 years and 1 day to 12 years.",
  "Prision correccional, suspension and destierro: entire, 6 months and 1 day to 6 years; minimum, 6 months and 1 day to 2 years and 4 months; medium, 2 years, 4 months and 1 day to 4 years and 2 months; maximum, 4 years, 2 months and 1 day to 6 years.",
  "Arresto mayor: entire, 1 month and 1 day to 6 months; minimum, 1 to 2 months; medium, 2 months and 1 day to 4 months; maximum, 4 months and 1 day to 6 months.",
  "Arresto menor: entire, 1 to 30 days; minimum, 1 to 10 days; medium, 11 to 20 days; maximum, 21 to 30 days."],
  "The statutory table is shown here row by row."),
}
HEAD = re.compile(r"^(SECTION|Section|CHAPTER|Chapter|TITLE|Title|BOOK)\b.{0,160}$")

out = {}
rpc = MIRROR / "act/1932/3815"
for n in RPC_BOOK1 + RPC_BOOK2:
    t, p = parse(art_file(rpc, n), n)
    p = [x for x in p if not HEAD.match(x)]
    k = f"RPC {n}"
    if n == 61:
        i4 = next(i for i, x in enumerate(p) if x.startswith("4. "))
        i5 = next(i for i, x in enumerate(p) if x.startswith("5. "))
        p = p[:i4 + 1] + ["[The Code's illustrative table applying rules 1 to 4 is omitted here.]"] + p[i5:]
    if k in FIX:
        t, p, fn = FIX[k]
        if fn: NOTES.setdefault(k, fn)
    out[k] = {"l": f"Art. {n}", "t": t, "p": p}
    if k in ("RPC 70", "RPC 71"): out[k]["src"] = "Act No. 3815, as amended by Com. Act No. 217"
    if k in NOTES: out[k]["n"] = NOTES[k]
    elif n >= 114: out[k]["n"] = B2
for a, (t, p, note) in RA8353.items():
    out[f"RPC {a}"] = {"l": f"Art. {a}", "t": t, "p": p, "n": note, "src": "RA 8353"}
cc = MIRROR / "ra/1950/386"
for n in CIVIL:
    t, p = parse(art_file(cc, n), n)
    p = [x for x in p if not HEAD.match(x)]
    k = f"CC {n}"
    out[k] = {"l": f"Civil Code, Art. {n}", "t": t, "p": p}
    if k in NOTES: out[k]["n"] = NOTES[k]

bad = [k for k, v in out.items() if not v["p"] or any(re.search(r"Ã|Â|�", x) for x in v["p"] + [v["t"]])]
if bad: sys.exit(f"encoding or parse problem: {bad}")
OUT.write_text("// Article pop-ups: verbatim text of provisions cited in the reviewer that CODAL does not hold.\n"
               "// Generated by tools/build_popcodal.py from the Supreme Court E-Library text (original enactments) and RA 8353.\n"
               "// n = amendment note. Keys: \"RPC <art>\" and \"CC <art>\".\n"
               "window.POPCODAL = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
print(len(out), "provisions,", OUT.stat().st_size // 1024, "KB")
