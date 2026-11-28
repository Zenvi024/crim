(()=>{const {CH,S,P,K,TR,DS,EX,C,V,CO,RQ,UL,TB,EXAM,DR,G}=window.RH;
const PEN=()=>{window.TOPICS[window.TOPICS.length-1].pen=true;};

// ═══════════════════════ 14 · ART. 12 ═══════════════════════
CH("a12","14","Art. 12 · Exempting circumstances","Crime, but no criminal liability",
"Under Art. 12 the act <b>is</b> a crime, but the actor is not criminally liable because one of the conditions of voluntariness is missing: <b>intelligence</b> (insanity, minority), <b>freedom</b> (irresistible force, uncontrollable fear) or <b>intent or negligence</b> (accident, insuperable cause). Civil liability usually remains.",
["Explain why each paragraph exempts, by naming the missing element of voluntariness","State every requisite and apply it to facts","Distinguish exempting from justifying circumstances, and instigation from entrapment"],
[
S("a12-1","The provision and its logic",CO("12"),
 P("Justifying circumstances (Art. 11) make the <b>act</b> lawful. Exempting circumstances leave the act wrongful but excuse the <b>actor</b>, because a felony by dolo needs freedom, intelligence and intent, and a felony by culpa needs freedom and intelligence (Art. 3)."),
 TB(["Paragraph","What is missing","Civil liability?"],[
  ["12(1) Insanity, imbecility","Intelligence","Yes (Art. 101)"],
  ["12(2)–(3) Minority (now RA 9344)","Intelligence (discernment)","Yes"],
  ["12(4) Accident","Intent and negligence","No"],
  ["12(5) Irresistible force","Freedom","Yes: the person using force, primarily"],
  ["12(6) Uncontrollable fear","Freedom","Yes: the person causing fear, primarily"],
  ["12(7) Lawful or insuperable cause","Intent","No"]]),
 K("Burden","Exempting circumstances are affirmative defenses: the accused admits the act and must prove the circumstance by clear and convincing evidence.")),
S("a12-2","Requisites at a glance",
 RQ("Accident (Art. 12(4))",[["Performing a lawful act","The act itself must be lawful when the injury happens."],["With due care","No negligence; otherwise the liability is for culpa."],["Causes injury by mere accident","An unforeseen result."],["Without fault or intention","No dolo and no culpa."]]),
 RQ("Irresistible force (Art. 12(5))",[["Physical force","Compulsion by violence, not by words."],["Irresistible","It reduces the actor to a mere instrument."],["From a third person","Not from the actor's own passions."]]),
 RQ("Uncontrollable fear (Art. 12(6))",[["Uncontrollable fear exists","Duress of the mind."],["Real and imminent","Not speculative or future."],["Injury feared ≥ injury caused","An equal or greater evil."]]),
 RQ("Lawful or insuperable cause (Art. 12(7))",[["Act required by law","A legal duty to act."],["Failure to perform it","An omission."],["Due to a lawful or insuperable cause","A valid legal reason, or an obstacle that cannot be overcome."]]))
],[EXAM("“The accused is exempt under Art. 12(__) because the act, though a felony, was done without [intelligence / freedom / intent], as shown by …”")]);

// ═══════════════════════ 15 · ART. 13 ═══════════════════════
CH("a13","15","Art. 13 · Mitigating circumstances","Lowering the penalty",
"Mitigating circumstances do not erase liability; they show <b>less perversity</b> or a diminished degree of freedom, intelligence or intent, so the penalty is reduced. Know which are <b>privileged</b> (cannot be offset) and the requisites of each.",
["Distinguish ordinary from privileged mitigating circumstances","State the requisites of provocation, vindication, passion, surrender, plea of guilty and illness","Know which circumstances cannot be credited together"],
[
S("a13-1","The provision",CO("13"),
 RQ("Two kinds",[["Ordinary","Offset by a generic aggravating circumstance; if not offset, the penalty goes to its minimum period (Art. 64)."],["Privileged","Never offset; lowers the penalty by one or two degrees (Arts. 68, 69)."]]),
 TR("Same facts, one circumstance","Provocation, vindication and passion or obfuscation cannot all be credited when they arise from the same facts; credit only one."))
],[EXAM("“The penalty is mitigated by Art. 13(__): [requisite 1] because …; [requisite 2] because ….”")]);

// ═══════════════════════ 16 · ART. 14 ═══════════════════════
CH("a14","16","Art. 14 · Aggravating circumstances","Raising the penalty",
"Aggravating circumstances show <b>greater perversity</b> in the offender, in the means used, the place, the time or the victim. Know the five kinds, which ones <b>qualify</b> a crime, and the requisites the cases keep testing: treachery, evident premeditation, dwelling, nighttime and ignominy.",
["Classify aggravating circumstances as generic, specific, qualifying, inherent or special","State the requisites of treachery, evident premeditation, recidivism and reiteración","Spot when a circumstance is absorbed or inherent"],
[
S("a14-1","The provision",CO("14"),
 K("Pleading rule","Qualifying and aggravating circumstances must be <b>alleged in the information</b> to be appreciated (Rules of Criminal Procedure, Rule 110, Secs. 8–9)."))
],[EXAM("“The killing is qualified by treachery because (1) the victim … could not defend himself, and (2) the accused consciously adopted … .”")]);

// ═══════════════════════ 17 · ART. 15 ═══════════════════════
CH("a15","17","Art. 15 · Alternative circumstances","Relationship, intoxication, education",
"Alternative circumstances aggravate or mitigate depending on the <b>nature and effects of the crime</b>. The syllabus case is on intoxication.",
["Name the three alternative circumstances","Apply the intoxication rule: habitual or intentional aggravates; otherwise it mitigates"],
[
S("a15-1","The provision",CO("15"),
 TB(["Circumstance","Usually mitigating in","Usually aggravating in"],[
  ["Relationship","Crimes against property (for theft, swindling and malicious mischief, Art. 332 even exempts certain relatives)","Crimes against persons where the offended party is a relative of a higher degree than the offender, or of the same level (unless relationship is already an element, as in parricide), and crimes against chastity"],
  ["Intoxication","Not habitual and not subsequent to the plan","Habitual or intentional"],
  ["Degree of instruction","Low instruction, when it shows the offender could not grasp the wrongfulness of the act (not in crimes any person knows are wrong, such as killing, theft or rape)","High instruction, when the offender used his education to commit the crime"]]))
],[]);

// ═══════════════════════ 18 · ARTS. 16–20 ═══════════════════════
CH("a16","18","Arts. 16–20 · Persons criminally liable","Principals, accomplices, accessories",
"Who answers, and for how much. Principals take the full penalty; accomplices one degree lower; accessories two degrees lower. The line between a principal by indispensable cooperation and an accomplice is the most tested distinction.",
["State who is liable for grave, less grave and light felonies","Distinguish the three kinds of principals, accomplices and accessories","Apply Art. 20's exemption and its one exception"],
[
S("a16-1","The provisions",CO("16"),CO("17"),CO("18"),CO("19"),CO("20"),
 TB(["Participant","When they act","Penalty"],[["Principal","Before or during, with an indispensable or direct role","The penalty for the felony"],["Accomplice","Before or during, with a dispensable role","One degree lower (Art. 52)"],["Accessory","After the crime, with knowledge","Two degrees lower (Art. 53)"]]))
],[EXAM("“X is a principal by indispensable cooperation, not an accomplice, because (1) he shared the criminal resolution … and (2) without his act … the crime would not have been accomplished.”")]);

// ═══════════════════════ 19 · COMPLEX AND CONTINUED CRIMES (penalties area) ═══════════════════════
CH("cx","19","Art. 48 · Complex and continued crimes","One penalty for several offenses",
"Art. 48 imposes a <b>single</b> penalty, the most serious crime's in its maximum period, when one act produces several grave or less grave felonies (compound crime) or one offense is a necessary means to commit another (complex crime proper). A continued crime is a single crime made of several acts from one criminal resolution.",
["Distinguish a compound crime, a complex crime proper, a special complex crime and a continued crime","State the requisites of each form under Art. 48"],
[
S("cx-1","The provision",CO("48"),
 RQ("Compound crime",[["A single act","One act, not several."],["Two or more grave or less grave felonies","Light felonies are not complexed."]]),
 RQ("Complex crime proper",[["At least two offenses","Each a distinct felony."],["One is a necessary means to commit the other","Necessary, not indispensable."],["Both punished under the same statute","Only RPC felonies can be complexed."]]))
],[]);PEN();

// ═══════════════════════ 20 · APPLICATION OF PENALTIES (penalties area) ═══════════════════════
CH("apen","20","Application of penalties","How the cases read the penalty rules",
"The syllabus pairs the penalty articles with three cases on how courts apply them. Computation is not examined; focus on the principle each case states.",
["State the principle of each syllabus case on the application of penalties"],
[
S("apen-1","What this chapter covers",
 P("Penalties are graduated by degrees and periods (Arts. 61–77), and mitigating and aggravating circumstances move the penalty within that scale (Arts. 63–64, 68–69). The cases in this chapter are read for their principle, not for arithmetic."))
],[]);PEN();

// ═══════════════════════ 21 · CHILDREN IN CONFLICT WITH THE LAW (penalties area) ═══════════════════════
CH("cicl","21","Children in conflict with the law","RA 9344, as amended by RA 10630",
"RA 9344 replaced Art. 12's age rules and set a separate track for children: exemption at 15 and below, discernment for those above 15 and below 18, and automatic suspension of sentence.",
["Apply the age thresholds and the discernment rule","Know what Declarador v. Gubaton held on suspension of sentence"],
[
S("cicl-1","The age rules",
 RQ("RA 9344, Sec. 6 (as amended)",[["15 years old or below","Exempt from criminal liability; subject to an intervention program."],["Above 15 but below 18","Exempt unless he acted with discernment; if so, proceeded against under the Act."],["Civil liability","Not covered by the exemption."]]),
 K("Age is reckoned at the time of the offense","Not at the time of trial or judgment (Sec. 6)."))
],[]);PEN();

// ═══════════════════════ 22 · DEATH PENALTY (penalties area) ═══════════════════════
CH("death","22","The death penalty","RA 7659, RA 9346 and the debate",
"The 1987 Constitution bars the death penalty unless Congress reimposes it for heinous crimes. RA 7659 (1993) did so; RA 9346 (2006) prohibited it again. The syllabus pairs Echegaray with two foreign readings on whether the death penalty can be squared with human dignity.",
["Trace the death penalty's legal history from 1987 to RA 9346","State the argument of Echegaray, Blackmun's Callins dissent and Makwanyane"],
[
S("death-1","The legal timeline",
 TB(["Year","Law or event","Effect"],[
  ["1987","Constitution, Art. III, Sec. 19(1)","Death penalty not to be imposed unless Congress provides for it for compelling reasons involving heinous crimes"],
  ["1993","RA 7659 (Heinous Crimes Law)","Reimposed death for listed heinous crimes"],
  ["2006","RA 9346","Prohibited the imposition of death; reclusion perpetua (or life imprisonment) imposed instead, without eligibility for parole"],
  ["2007","Second Optional Protocol to the ICCPR","The Philippines ratified the treaty aiming at abolition"]]))
],[]);PEN();

// ═══════════════════════ 23 · PROBATION (penalties area) ═══════════════════════
CH("prob","23","Probation","PD 968, as amended by RA 10707",
"Probation is a privilege, not a right: the court suspends the execution of sentence and releases a qualified offender under supervision. RA 10707 now allows an application after an appeal that brings the penalty down to a probationable one.",
["State who is disqualified from probation","Explain Colinares and how RA 10707 codified it","Explain Suyan on revocation"],
[
S("prob-1","The basics",
 UL(["Probation must be applied for <b>within the period to appeal</b>; filing the application is a waiver of the right to appeal.","Disqualified (Sec. 9, as amended): those sentenced to a maximum term of imprisonment of <b>more than six years</b>; those convicted of crimes against national security; those previously convicted by final judgment of an offense punished by imprisonment of more than six months and one day and/or a fine of more than ₱1,000; those once on probation; those already serving sentence when the Decree became applicable.","Under RA 10707, when a judgment of conviction imposing a non-probationable penalty is appealed and the appellate court imposes a probationable one, the accused may apply for probation."]))
],[]);PEN();

// ═══════════════════════ 24 · EXTINCTION (ARTS. 89–99) ═══════════════════════
CH("a89","24","Arts. 89–99 · Extinction of criminal liability","Total and partial",
"Criminal liability ends totally through death, service of sentence, amnesty, absolute pardon, prescription of the crime or of the penalty, and marriage of the offended party in the cases the law allows. It ends partially through conditional pardon, commutation and good conduct allowances.",
["List the causes of total and partial extinction","Distinguish amnesty from pardon","Apply the prescription periods and the rules on when they start and stop","State the Bayotas rules on death pending appeal"],
[
S("a89-1","Total extinction",CO("89"),CO("90"),CO("91"),CO("92"),CO("93")),
S("a89-2","Partial extinction",CO("94"),CO("95"),CO("96"),CO("97"),CO("98"),CO("99"))
],[]);

// ═══════════════════════ 25 · CIVIL LIABILITY (ARTS. 100–113) ═══════════════════════
CH("a100","25","Arts. 100–113 · Civil liability","Every person criminally liable is civilly liable",
"A crime injures society and the victim. The civil liability ex delicto rides with the criminal action, includes restitution, reparation and indemnification, and in some cases falls on persons who committed no crime at all.",
["State who is civilly liable, including exempt persons and employers","Explain what civil liability includes","State how civil liability is extinguished"],
[
S("a100-1","Who is liable",CO("100"),CO("101"),CO("102"),CO("103")),
S("a100-2","What it includes and how it ends",CO("104"),CO("105"),CO("106"),CO("107"),CO("108"),CO("109"),CO("110"),CO("111"),CO("112"),CO("113"))
],[]);
})();
