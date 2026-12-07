(()=>{const {CH,S,P,K,TR,DS,EX,C,V,CO,RQ,UL,TB,EXAM,DR,G}=window.RH;
const PEN=()=>{window.TOPICS[window.TOPICS.length-1].pen=true;};

// ═══════════════════════ 14 · ART. 12 ═══════════════════════
CH("a12","14","Art. 12 · Exempting circumstances","Crime, but no criminal liability",
"Under Art. 12 the act <b>is</b> a crime, but the actor is not criminally liable because one of the conditions that make an act voluntary is missing: <b>intelligence</b> (insanity, imbecility, minority), <b>freedom</b> (irresistible force, uncontrollable fear) or <b>intent or negligence</b> (accident, insuperable cause). Civil liability usually remains. The cases teach one lesson over and over: the circumstance must exist <b>at the moment of the act</b>, and the accused must prove it.",
["Explain why each paragraph exempts, by naming the missing element of voluntariness","State every requisite and apply it to facts, including the Reyes illustrations","Argue both sides of a plea of insanity using the cases","Distinguish exempting from justifying circumstances, absolutory causes, and instigation from entrapment"],
[
S("a12-1","The provision and its logic",CO("12"),
 P("A felony by <b>dolo</b> needs freedom, intelligence and intent; a felony by <b>culpa</b> needs freedom, intelligence and negligence (Art. 3). Exempting circumstances are the situations in which one of those conditions is <mark>completely absent</mark>, so the act, though wrongful, is not the voluntary act of a responsible person. That is the whole logic of the article: name the missing condition and you have the basis of the exemption."),
 TB(["Paragraph","What is missing","Civil liability?"],[
  ["12(1) Insanity, imbecility","Intelligence","Yes (Art. 101): those with legal authority over him, then his own property"],
  ["12(2)–(3) Minority (now RA 9344)","Intelligence (discernment)","Yes"],
  ["12(4) Accident","Intent and negligence","No"],
  ["12(5) Irresistible force","Freedom","Yes: the person using force, primarily"],
  ["12(6) Uncontrollable fear","Freedom","Yes: the person causing fear, primarily"],
  ["12(7) Lawful or insuperable cause","Intent","No"]]),
 DS("Justifying vs. exempting","<b>Justifying</b> (Art. 11): the act is lawful, so there is <b>no crime and no criminal</b>; as a rule there is no civil liability (except ¶4), and anyone who helps is also not liable. <b>Exempting</b> (Art. 12): there <b>is</b> a crime, but the actor is not punished because he did not act voluntarily; civil liability generally remains (except ¶4 and ¶7), and co-participants who acted voluntarily remain liable."),
 K("Burden","Exempting circumstances are affirmative defenses: the accused admits the act and must prove the circumstance by clear and convincing evidence. The one exception is minority, where the child is presumed a minor and the State must prove discernment (§ 4 below).")),
S("a12-2","Insanity and imbecility (Art. 12(1))",
 P("<b>Two different conditions.</b> An <b>imbecile</b> is an adult whose mental development is comparable to that of a child between two and seven years of age; he has no intervals of reason, so he is exempt <b>in all cases</b>. An <b>insane</b> person suffers a disease of the mind that may come and go; he is exempt unless he acted during a <b>lucid interval</b>, when he acts with intelligence."),
 K("★ The test: complete deprivation","Insanity exempts only if there is a <b>complete deprivation of intelligence</b> in committing the act (the accused acts without the least discernment) or a <b>total deprivation of freedom of the will</b>. <mark>Mere abnormality of the mental faculties is not enough</mark>, especially if the offender has not lost consciousness of his acts; at most it is the mitigating circumstance of illness (Art. 13(9))."),
 P("<b>Foreign tests the cases mention.</b> The <i>M'Naghten</i> right-and-wrong test asks whether the accused, by reason of a disease of the mind, did not know the nature and quality of his act or that it was wrong. The <b>irresistible impulse</b> test excuses one who knew the act was wrong but had lost the power to choose not to do it. The <b>delusion</b> test asks whether he acted on a false belief no rational person would hold. The Court surveys these (Ambal, Dungo) but applies its own standard: complete deprivation of reason or will, judged from the accused's outward acts, because the mind can be known only through conduct."),
 RQ("Proving insanity",[["Sanity is presumed","The prosecution may proceed on the presumption that the accused was sane; the defense bears the burden of proving insanity."],["Clear and convincing evidence","Circumstantial evidence will do; direct testimony and specific acts of derangement are not required (Bonoan)."],["At the time of the act","Evidence of the mind's condition a reasonable time <b>before and after</b> the act is admissible, but it must show insanity at the moment of the crime."]]),
 UL(["<b>Intermittent insanity.</b> If insanity is only occasional, it is not presumed to continue; one who relies on it must prove it existed at the time of the offense. If the accused is shown to have lucid intervals, the act is presumed done in one of them.","<b>Prior adjudication.</b> A person already judged insane, or committed to an asylum, is presumed to continue to be insane.","<b>Insanity at trial is different.</b> Insanity that begins after the crime does not exempt; it only suspends the trial until the accused can defend himself. If he becomes insane after final judgment, execution of the sentence is suspended (Art. 79)."]),
 TB(["Condition","Treated as insanity?"],[["Dementia praecox (schizophrenia)","Yes, if it completely deprived the accused of reason or will at the time (Bonoan; contrast Puno)"],["Epilepsy","Yes, but only if the act was done during a fit (People v. Mancao)"],["Malignant malaria","May produce insanity affecting the nervous system (People v. Lacena)"],["Somnambulism","Embraced in the plea of insanity (§ 3)"],["Feeblemindedness","No: the offender can tell right from wrong (Formigones); at most mitigating"],["Kleptomania","Unsettled in Reyes: exempting if it deprived the accused of consciousness of his acts, mitigating if it only diminished it"],["Pedophilia","No: the offender knows right from wrong, shown by concealment"],["Amnesia","No: failure to remember is no proof of the mind's condition at the time (People v. Tabugoca)"]]),
 C("bonoan","The one insanity acquittal: prior confinements, insomnia right before the act, the police's own doubt, and diagnosis right after."),
 C("ambal","Passion and a nervous temperament are not insanity; surrendering right after shows he knew it was wrong."),
 C("puno","A schizophrenia history, but his own psychiatrists said he knew right from wrong; illness only mitigated."),
 C("dungo","Planning, concealment of the knife in an envelope and flight defeat the plea."),
 C("yamid","Bizarre conduct (sucking the victim's blood) without medical proof, raised only on appeal."),
 C("belonio","A hidden knife, a blind-spot attack and hiding afterward; a remote, paid expert lost to a government psychiatrist."),
 C("mirana","Odd behavior and convenient amnesia are not insanity, but the qualifying circumstance must still be proved: murder became homicide."),
 TR("How to argue it","<b>For the accused:</b> medical history close in time, symptoms just before (insomnia, delusions), diagnosis just after, no motive, conduct that makes no sense, an attack on loved ones (Bonoan, Taneo). <b>For the State:</b> planning, concealment of the weapon, flight, threats to witnesses, a confession, selective memory, an expert who examined the accused long after (Ambal, Puno, Dungo, Belonio, Miraña). End with the test: complete deprivation of reason or will at the moment of the act."),
 EX("After the acquittal","The court must order the insane accused <b>confined</b> in a hospital, which he may not leave without the court's permission (Art. 12(1), 2nd par.; Bonoan). The court itself may not release him without first obtaining the opinion of the Director of Health that he may be released without danger (Chin Ah Foo v. Concepcion).")),
S("a12-3","Somnambulism",
 P("Acts done while sleepwalking are <b>automatic</b>: the person acts without intelligence or intent, so the act is not voluntary. Reyes embraces somnambulism in the plea of insanity, which means it must be <b>clearly proven</b> like any plea of insanity (People v. Gimena; U.S. v. Odicta). Whether <b>hypnotism</b> can produce the same effect remains a debatable question."),
 C("taneo","He dreamed he was fighting enemies and wounded his pregnant wife. No motive, loved victims, and expert proof of a dream state: not liable, but confined.")),
S("a12-4","Minority (Art. 12(2)–(3), now RA 9344)",
 P("The Code's ages (under 9; over 9 and under 15 without discernment) were replaced by RA 9344, as amended by RA 10630. Minority still exempts for the same reason: the young lack the <b>intelligence</b> to be fully responsible. Age is reckoned at the <b>time of the offense</b>, not at trial (Navarro)."),
 TB(["Age at the time of the offense","Criminal liability"],[["15 or below","Exempt (absolute irresponsibility); subject to an intervention program"],["Above 15, below 18, without discernment","Exempt; intervention program"],["Above 15, below 18, with discernment","Liable, but minority is a <b>privileged</b> mitigating circumstance (penalty one degree lower), and sentence is automatically suspended (RA 9344, Sec. 38)"],["18 to 70","Full responsibility"],["Over 70","Ordinary mitigating circumstance (Art. 13(2))"]]),
 K("Discernment","The child's capacity, at the time of the offense, to understand the difference between right and wrong and the consequences of the wrongful act. It is judged from <b>all the circumstances</b>: the manner of committing the crime and the child's appearance, attitude and behavior before, during and after it, and even at trial (Doqueña)."),
 UL(["<b>Presumptions run in the child's favor.</b> A child in conflict with the law is presumed a minor until proven to be 18 or older, and the person alleging the age bears the burden of proving it. The State must prove discernment (Navarro).","<b>Signs of discernment in the cases:</b> committing the crime at night to avoid detection, or taking the loot to another town (People v. Magsino); warning a witness to keep quiet; arming oneself after a quarrel and challenging the victim (Doqueña).","<b>Proof of age</b>, in order: the birth certificate; similar authentic documents (baptismal certificate, school records); then testimony of the child or relatives, physical appearance and other evidence.","<b>Discernment is not intent.</b> Discernment is the moral significance the child attaches to the act; intent is the desired result. A child may not intend to hurt anyone yet understand that handling a gun carelessly is wrong."]),
 C("doquena","A bright seventh-grader who looked for a weapon and challenged his victim acted with discernment."),
 C("navarro","A girl who did not understand what a ceiling price was acted without discernment; the exemption applies even to special laws."),
 TR("Exam trap","Under today's law, Doqueña (13 years old) would be exempt regardless of discernment. Cite RA 9344's ages, but use Doqueña and Navarro for the meaning of discernment.")),
S("a12-5","Accident (Art. 12(4))",
 P("Accident exempts because there is <b>neither intent nor negligence</b>: the actor commits neither an intentional nor a culpable felony. An accident is something that happens outside the sway of our will and, though it comes about through some act of our will, lies <b>beyond the bounds of humanly foreseeable consequences</b>. That is why accident and negligence cannot coexist: if the consequence was plainly foreseeable, it is negligence (culpa), not accident."),
 RQ("Accident",[["Performing a lawful act","The act must be lawful when the injury happens. Firing a gun in a thickly populated place is itself prohibited (Art. 155), so it is not a lawful act (People v. Galacgac); drawing a weapon in a quarrel, not in self-defense, is unlawful (People v. Reyta). Striking an assailant with a gun in self-defense is lawful, so a shot that goes off is an accident (People v. Vitug)."],["With due care","No negligence; otherwise the liability is for culpa (People v. San Juan)."],["Causes injury by mere accident","An unforeseeable result. Firing at the ground to stop a fight, where the bullet ricochets and kills a bystander, is negligence, not accident (People v. Nocum)."],["Without fault or intention","No dolo and no culpa."]]),
 UL(["<b>Accident appreciated (Reyes):</b> a driver going at moderate speed on the proper side of the road who hits a man who suddenly runs across (U.S. v. Tayongtong); a wife who jabbed her husband with an umbrella to stop him from crushing their son's head in a door (People v. Ayaya).","<b>Accident rejected:</b> repeated blows negate a claim of accident (People v. Taylaran); threatening words before a shot, and aiming the gun at the fallen victim instead of helping him, negate an accidental shooting (People v. Reyes)."]),
 C("bindoy","Defending possession of his own bolo was lawful; the bystander's death was a mere accident."),
 C("tanedo","One shot at a wild chicken also killed a man. Concealment of the body did not prove intent."),
 C("pomoy","A gun that fired while a detainee grappled for it: the officer lacked control of the weapon."),
 DS("Accident vs. Art. 4(1)","If the accused was committing a felony (swinging at Pacas, firing at someone), the unintended victim's death is his liability under Art. 4(1). Accident applies only when the act itself was lawful (Bindoy)."),
 TR("Inconsistent defenses","Accident denies intent; self-defense admits an intentional act and justifies it. Pleading both undercuts each (Pomoy).")),
S("a12-6","Irresistible force and uncontrollable fear (Art. 12(5)–(6))",
 P("Both paragraphs remove <b>freedom</b>: <i>actus me invito factus non est meus actus</i>, an act done by me against my will is not my act. The difference is the means. Irresistible force acts on the <b>body</b>: violence reduces the actor to a mere instrument who acts not only without will but against it. Uncontrollable fear acts on the <b>mind</b>: intimidation or threat leaves him a choice, but one the law will not demand that he make."),
 RQ("Irresistible force",[["Physical force","Compulsion by violence, not by words."],["Irresistible","It reduces the actor to a mere instrument."],["From a third person","It can never consist of the actor's own impulse, passion or obfuscation."]]),
 RQ("Uncontrollable fear",[["Uncontrollable fear exists","Duress of the mind."],["Real and imminent","Present and impending, not speculative, fanciful or remote."],["Injury feared ≥ injury caused","An equal or greater evil; it must be such that an ordinary man would have succumbed to it (U.S. v. Elicanal)."]]),
 K("★ No escape, no equal combat","The compulsion must leave the accused <b>no opportunity to escape or to defend himself in equal combat</b>. A threat of future injury is not enough. So duress fails where the accused had several chances to leave the group (People v. Parulan), was armed with a rifle while the leader who threatened him had only a revolver (People v. Vargas), or was armed and taken far from his superiors yet still carried out the killing (People v. Rogado). A vague warning that he would be “brought along” is not a threat of serious and imminent character (People v. Moreno). In treason, nothing excuses joining the enemy but the fear of immediate death (People v. Bagalawis)."),
 C("caballeros","Beaten with gun butts and forced to bury the victims: irresistible force."),
 C("exaltacion","Signed a Katipunan oath under threat of death, then reported at once: uncontrollable fear."),
 DS("Force vs. fear","Force: violence that makes the actor a mere instrument. Fear: intimidation that overcomes his will. In both, the person who used the force or caused the fear is primarily civilly liable, and the actor only secondarily (Art. 101)."),
 TR("Who is the real culprit","The person who used force or caused the fear is liable as a <b>principal by inducement</b> (he directly forced the other to commit the crime, Art. 17(2)); the one compelled is exempt.")),
S("a12-7","Lawful or insuperable cause (Art. 12(7))",
 P("This paragraph covers <b>omissions</b>: the law commands an act, and something prevents the person from doing it. He is exempt because he acted <b>without intent</b>. The obstacle may be <b>lawful</b> (the law itself excuses the omission) or <b>insuperable</b> (it cannot be overcome)."),
 RQ("Insuperable cause",[["An act is required by law to be done","A legal duty to act."],["A person fails to perform it","The paragraph covers omissions only."],["The failure is due to a lawful or insuperable cause","A valid legal reason, or a physical impossibility beyond his control."]]),
 EX("Lawful cause","A confesses to a priest that he and others are conspiring against the Government. Art. 116 requires a person who knows of such a conspiracy to report it. The priest who keeps the confession is exempt: the law protects the seal of confession, a lawful cause."),
 C("vincentillo","Three days to bring a detainee to a judge: no judge in town and only a sea route."),
 C("bandian","Too weak after an unexpected birth to take her infant from the thicket.")),
S("a12-8","Absolutory causes; instigation and entrapment",
 P("<b>Absolutory causes</b> are those where the act is a crime, but for reasons of public policy and sentiment no penalty is imposed. Besides the justifying and exempting circumstances, the Code has several scattered through it:"),
 UL(["Spontaneous desistance during the attempted stage (Art. 6).","Attempted or frustrated light felonies, except those against persons or property (Art. 7).","Accessories who are close relatives of the principal (Art. 20).","Legal grounds for detention (Art. 124, last par.).","Slight or less serious physical injuries inflicted by a spouse or parent who surprised the spouse or daughter in the act of sexual intercourse (Art. 247).","Entering another's dwelling to prevent serious harm, or to render service to humanity or justice (Art. 280, last par.).","Theft, swindling or malicious mischief between close relatives (Art. 332).","Marriage of the offender and the offended party in seduction, abduction and acts of lasciviousness (Art. 344), and in rape (Art. 266-C).","Instigation."]),
 P("<b>Instigation vs. entrapment.</b> Neither is in Art. 12's text, but both are taught with it. The question is always <b>where the criminal idea came from</b>."),
 TB(["","Entrapment","Instigation"],[
  ["Origin of the criminal intent","The accused; the idea and resolve come from him","The officer, who conceives the crime and suggests it to an innocent person"],
  ["What the officer does","Uses ways and means to catch him in the act","Induces the crime and becomes a co-principal"],
  ["Effect","Not a defense; the accused is convicted","Absolutory cause; the accused is acquitted (public policy)"]]),
 C("luachu","The smugglers had ordered the opium before the customs chief pretended to go along: entrapment."),
 C("phelps","The revenue agent said he wanted to smoke, arranged it and paid: instigation."),
 TR("Who instigates","Instigation must come from a <b>public officer or private detective</b>. If a private person induces the crime, he is a principal by inducement and the person induced is also liable. An officer's assurance of immunity does not exempt either of them.")),
S("a12-9","Complete defenses: the checklist",
 P("When a problem asks whether the accused is liable at all, run through every complete defense before turning to mitigating circumstances:"),
 UL(["An element of the crime charged is not proved, and the facts proved constitute no crime.","A justifying circumstance (Art. 11).","An exempting circumstance (Art. 12).","An absolutory cause, including instigation.","Guilt not proved beyond reasonable doubt.","Prescription of the crime (Art. 89(5)).","Pardon by the offended party before the institution of the criminal action, in crimes against chastity (Art. 344)."]))
],[EXAM("“The accused is exempt under Art. 12(__) because the act, though a felony, was done without [intelligence / freedom / intent], as shown by …”"),EXAM("“This is entrapment, not instigation: the criminal design originated with the accused, and the officer merely … to catch him in the act.”")]);

// ═══════════════════════ 15 · ART. 13 ═══════════════════════
CH("a13","15","Art. 13 · Mitigating circumstances","Lowering the penalty",
"Mitigating circumstances do not erase liability; they show <b>less perversity</b> or a diminished degree of freedom, intelligence or intent, so the penalty is reduced. Know which are <b>privileged</b> (cannot be offset), the requisites of each, and the pairs of cases that mark the line: Ural and Leonor on lack of intent, Ampar and Pajares on vindication, Hicks and De la Cruz on passion.",
["Distinguish ordinary from privileged mitigating circumstances","State the requisites of provocation, vindication, passion, surrender, plea of guilty and illness","Use the paired cases to argue for and against each circumstance","Know which circumstances cannot be credited together"],
[
S("a13-1","The provision and the two kinds",CO("13"),
 RQ("Two kinds",[["Ordinary","Offset by a generic aggravating circumstance; if not offset, the penalty goes to its minimum period (Art. 64)."],["Privileged","Never offset; lowers the penalty by one or two degrees: incomplete justification or exemption with a majority of requisites (Art. 69), minority (Art. 68)."]]),
 K("Incomplete justification or exemption (Art. 13(1))","Applies to the justifying circumstances and to minority, accident and uncontrollable fear. For self-defense and defense of relatives or strangers, <b>unlawful aggression must be present</b>: alone it is ordinary mitigating; with one other requisite it is privileged. It does not apply to insanity: there is no half-insanity, only full exemption or, at most, illness under Art. 13(9)."),
 TR("Same facts, one circumstance","Provocation, vindication and passion or obfuscation cannot all be credited when they arise from the same facts; credit only one.")),
S("a13-2","No intention to commit so grave a wrong (Art. 13(3))",
 P("This circumstance looks at the gap between what the offender <b>meant</b> and what he <b>did</b>. Intent is judged by the means used, the nature, location and number of wounds, and his conduct before and after the act, at the moment of the act."),
 C("ural","Meant only to maltreat a nuisance prisoner, then let him get treatment: credited, and it offset abuse of public position."),
 C("leonor","A fan knife to the chest: the weapon and wound show intent, so it is not credited."),
 DS("Ural vs. Leonor","Both victims died. In Ural the means (a beating, then fire) and the later conduct showed he did not aim to kill; in Leonor a deadly weapon aimed at a vital organ shows exactly the gravity intended.")),
S("a13-3","Provocation and vindication (Art. 13(4)–(5))",
 RQ("Sufficient provocation",[["Sufficient","Adequate to excite a person to commit the wrong, and proportionate to it."],["From the offended party","Not from a third person."],["Immediate to the act","No interval between provocation and the crime."]]),
 C("leonor","A curse and a push are not sufficient provocation for a stabbing."),
 RQ("Immediate vindication of a grave offense",[["A grave offense","To the offender or his spouse, ascendants, descendants, brothers or sisters, or relatives by affinity in the same degrees."],["Felony committed in vindication of it","Some lapse of time is allowed, but not enough to recover one's composure."]]),
 C("ampar","A joke at a 70-year-old's expense before a crowd was a grave offense to him."),
 C("pajares","About ten hours after his brother's mauling: enough time to recover his serenity."),
 TB(["","Provocation","Vindication"],[["Who is wronged","The offender himself","The offender or his near relatives"],["What it is","Any unjust or improper conduct","A grave offense"],["Timing","Must immediately precede the act","A lapse of time is allowed if passions have not cooled"]])),
S("a13-4","Passion or obfuscation (Art. 13(6))",
 RQ("Passion or obfuscation",[["An act both unlawful and sufficient to produce such a condition of mind","The cause must come from the victim's wrongful act and from lawful feelings."],["Not far removed in time","No interval long enough to recover normal equanimity."]]),
 C("hicks","Killed the woman who lawfully left him: jealousy from an illicit relationship is not a lawful sentiment."),
 C("delacruz_us","Caught his paramour in the act: the sudden discovery naturally produced obfuscation."),
 TR("Not the same as blacking out","Passion means loss of self-control, not loss of consciousness. An accused who says he blacked out cannot claim it (Leonor).")),
S("a13-5","Surrender, plea of guilty, illness and analogous circumstances (Art. 13(7), (9), (10))",
 RQ("Voluntary surrender",[["Not actually arrested","A surrender after arrest does not count."],["To a person in authority or his agent","Not to a private person who is not an agent."],["Voluntary","Spontaneous: from an intent to submit, or to save the authorities the trouble of a search."]]),
 RQ("Plea of guilty",[["Spontaneous","Not merely to get a lighter penalty after the evidence is in."],["In open court","Before the court trying the case."],["Before the prosecution presents its evidence","A late plea does not count."]]),
 RQ("Illness",[["Diminishes the exercise of will-power","Mere claims are not enough; it must be proved."],["Does not deprive him of consciousness of his acts","Total deprivation is insanity (Art. 12(1))."]]),
 C("javier","A month of insomnia, no medical proof, and full memory of the killing: illness not proved."),
 C("canta","Turning over the stolen cow before any charge: analogous to voluntary surrender."),
 K("Analogous circumstances (Art. 13(10))","Must be of a similar nature to those listed. Examples in Reyes: voluntarily restoring stolen property (analogous to surrender), the outraged feeling of an unpaid creditor (analogous to vindication), and extreme poverty and necessity in theft."))
],[EXAM("“The penalty is mitigated by Art. 13(__): [requisite 1] because …; [requisite 2] because ….”"),EXAM("“Passion or obfuscation cannot be credited because the cause did not spring from a lawful sentiment, as in Hicks, unlike De la Cruz, where ….”")]);

// ═══════════════════════ 16 · ART. 14 ═══════════════════════
CH("a14","16","Art. 14 · Aggravating circumstances","Raising the penalty",
"Aggravating circumstances show <b>greater perversity</b> in the offender, in the means used, the place, the time or the victim. Know the five kinds, which ones <b>qualify</b> a crime, which are <b>absorbed</b> by treachery, and the requisites the syllabus cases test: public authority, rank, dwelling, nighttime, evident premeditation, treachery and ignominy.",
["Classify aggravating circumstances as generic, specific, qualifying, inherent or special","State the requisites of each syllabus circumstance and apply them","Spot when a circumstance is absorbed, inherent or not alleged"],
[
S("a14-1","The provision and the kinds",CO("14"),
 TB(["Kind","Effect","Example"],[["Generic","Raises the penalty to its maximum period; offset by an ordinary mitigating circumstance","Dwelling, nighttime, recidivism"],["Specific","Applies only to particular crimes","Ignominy (crimes against chastity), treachery (crimes against persons)"],["Qualifying","Changes the crime's name and penalty","Treachery or evident premeditation in a killing (murder)"],["Inherent","Part of the crime itself, so not counted again","Dwelling in robbery with force upon things"],["Special","Raises the penalty; cannot be offset","Quasi-recidivism (Art. 160), complex crimes"]]),
 K("Pleading rule","Qualifying and aggravating circumstances must be <b>alleged in the information</b> to be appreciated (Rules of Criminal Procedure, Rule 110, Secs. 8–9). See Alfanta: a deadly weapon not alleged could not raise the penalty."),
 TR("Absorption","Treachery absorbs nighttime, abuse of superior strength, band and craft when they are part of the same means of attack (Bermas, Sangalang, Camano).")),
S("a14-2","Public authority and rank (Art. 14(2)–(3))",
 RQ("Insult to public authorities",[["The public authority is engaged in the exercise of his functions","Not merely present."],["He is not the person against whom the crime is committed","Otherwise it is direct assault, not this circumstance."],["The offender knows him to be a public authority","Knowledge is required."],["His presence has not prevented the crime","The offender acts despite him."]]),
 C("rodil","Homicide in the presence of the chief of police, against a superior officer: the majority appreciated both insult to public authority and disregard of rank."),
 TR("Rodil's split","Three justices said insult to public authority did not apply because the chief was not then exercising his functions. Disregard of rank was the safer ground, and alone justified the maximum penalty (Teehankee, J.).")),
S("a14-3","Dwelling (Art. 14(3))",
 P("Dwelling aggravates because the offender violated the sanctity of the victim's home. It is a building or structure used for rest and comfort, and it need not be owned: a lessee, boarder or bedspacer's room counts."),
 C("daniel","Raped in her rented bedspace: still her dwelling."),
 UL(["<b>Not aggravating when:</b> (1) offender and victim live in the same house; (2) the crime is robbery with force upon things (inherent); (3) the crime is trespass to dwelling (inherent); (4) the owner of the dwelling gave sufficient and immediate provocation; (5) the dwelling did not belong to the offended party; (6) the place was not used as an abode (e.g., a ground-floor store)."])),
S("a14-4","Nighttime, band and uninhabited place (Art. 14(6))",
 RQ("When nighttime aggravates",[["Specially sought by the offender","He chose the night to commit the crime."],["Taken advantage of","He used the darkness to ensure the crime or his escape."],["It facilitated the commission","The darkness actually helped."]]),
 C("bermas","The boat was lit by two lamps: nighttime did not aggravate, and it was absorbed in treachery anyway."),
 K("Band","More than three armed malefactors acting together (so at least four, all armed). Like nighttime, it is absorbed in treachery when part of the same attack (Sangalang).")),
S("a14-5","Evident premeditation and price (Art. 14(11), (13))",
 RQ("Evident premeditation",[["The time the offender determined to commit the crime","Proof of when the decision was made."],["An act manifestly showing he clung to it","Arming himself, travel, preparation."],["Sufficient lapse of time to reflect","Enough for his conscience to overcome his resolution."]]),
 C("manalinde","Accepted a datu's order, hid a kris and traveled a day and a night: all three requisites, even with no chosen victim."),
 DS("Price vs. premeditation","A promise of reward does not automatically prove premeditation; they are independent. In Manalinde both were proved.")),
S("a14-6","Treachery (Art. 14(16))",
 RQ("Treachery",[["When attacked, the victim was not in a position to defend himself","Surprise, a defenseless posture, or a child victim."],["The offender consciously adopted that means or method","Deliberate, not a chance result."]]),
 C("sangalang","Shot while atop a coconut tree, unarmed and without warning."),
 TR("Where to argue it","Treachery applies only to crimes against persons. A frontal attack can still be treacherous if sudden and the victim had no chance to defend himself; a spur-of-the-moment attack after a quarrel usually is not.")),
S("a14-7","Ignominy (Art. 14(17))",
 P("Ignominy is a circumstance of <b>moral</b> order: means or circumstances that add disgrace or humiliation to the natural effects of the crime. Compare cruelty (Art. 14(21)), which adds physical suffering."),
 C("torrefiel","Leaves wrapped around his genitals to add pain and humiliation to the rape."),
 C("alfanta","Anal intercourse and finger insertion after the rape: ignominy, though the single indivisible penalty could not be raised."),
 TR("Penalty trap","Aggravating circumstances cannot raise a single indivisible penalty (Art. 63). In Alfanta, nighttime and ignominy were proved, but simple rape carried only reclusion perpetua."))
],[EXAM("“The killing is qualified by treachery because (1) the victim … could not defend himself, and (2) the accused consciously adopted … .”"),EXAM("“Nighttime is not aggravating: it was not specially sought, not taken advantage of, and did not facilitate the crime, as the scene was lit (Bermas).”")]);

// ═══════════════════════ 17 · ART. 15 ═══════════════════════
CH("a15","17","Art. 15 · Alternative circumstances","Relationship, intoxication, education",
"Alternative circumstances aggravate or mitigate depending on the <b>nature and effects of the crime</b>. The syllabus case is on intoxication: it mitigates unless the prosecution proves it was habitual or intentional.",
["Name the three alternative circumstances","Apply the intoxication rule and its burden of proof","State when relationship and education aggravate or mitigate"],
[
S("a15-1","The provision",CO("15"),
 TB(["Circumstance","Usually mitigating in","Usually aggravating in"],[
  ["Relationship","Crimes against property (for theft, swindling and malicious mischief, Art. 332 even exempts certain relatives)","Crimes against persons where the offended party is a relative of a higher degree than the offender, or of the same level (unless relationship is already an element, as in parricide), and crimes against chastity"],
  ["Intoxication","Not habitual and not subsequent to the plan","Habitual or intentional"],
  ["Degree of instruction","Low instruction, when it shows the offender could not grasp the wrongfulness of the act (not in crimes any person knows are wrong, such as killing, theft or rape)","High instruction, when the offender used his education to commit the crime"]])),
S("a15-2","Intoxication",
 RQ("When intoxication mitigates",[["The offender was intoxicated when he committed the felony","It must be proved, and it must have impaired his will and reason."],["Not habitual","A habitual drunkard is one given to excessive use of intoxicating drink."],["Not subsequent to the plan","He did not drink to steel himself for a crime already decided."]]),
 C("camano","He drank now and then, but habituality was not proved, so intoxication mitigated."),
 K("Burden","The prosecution must prove that intoxication was habitual or intentional to make it aggravating; otherwise it is treated as mitigating."))
],[EXAM("“Intoxication mitigates: the accused was drunk when he acted, and the prosecution did not prove it was habitual or intentional (Camano).”")]);

// ═══════════════════════ 18 · ARTS. 16–20 ═══════════════════════
CH("a16","18","Arts. 16–20 · Persons criminally liable","Principals, accomplices, accessories",
"Who answers, and for how much. Principals take the full penalty; accomplices one degree lower; accessories two degrees lower. The questions that decide most problems: was there a <b>conspiracy</b> (then all are principals for acts within it), was the act <b>indispensable</b> (principal by cooperation) or merely helpful (accomplice), and did the participation come <b>after</b> the crime (accessory)?",
["State who is liable for grave, less grave and light felonies","Distinguish the three kinds of principals, accomplices and accessories","Know the limits of conspiracy liability","Apply Art. 20's exemption and its one exception"],
[
S("a16-1","The provisions",CO("16"),CO("17"),CO("18"),CO("19"),CO("20"),
 TB(["Participant","When they act","Penalty"],[["Principal","Before or during, with a direct, inducing or indispensable role","The penalty for the felony"],["Accomplice","Before or during, with a dispensable role and knowledge of the design","One degree lower (Art. 52)"],["Accessory","After the crime, with knowledge, in one of three ways","Two degrees lower (Art. 53)"]]),
 K("Light felonies","Only principals and accomplices are liable for light felonies; accessories are not (Art. 16).")),
S("a16-2","Principals by direct participation and conspiracy",
 RQ("Two or more principals by direct participation",[["They participated in the criminal resolution","A conspiracy or a common design."],["They carried out the plan and personally took part in its execution","By acts that directly tend to the same end."]]),
 C("diris","Keeping the owner's deaf wife busy while the others broke into the trunk: a principal."),
 C("delacerna","Conspirators, even late joiners, are all principals for the planned killing, but not for an unplanned one."),
 K("Act of one, act of all","In a conspiracy, each conspirator is liable as a principal for acts done in pursuance of it, whatever his individual role, but not for acts outside its contemplation that are not its necessary and logical consequence (De la Cerna)."),
 TR("Mere presence or approval","Presence at a meeting, knowledge, acquiescence or approval is not conspiracy without an agreement to cooperate and some act furthering it (Doble, Talingdan).")),
S("a16-3","Principals by inducement",
 RQ("Principal by inducement",[["The inducement is made directly with the intention of procuring the crime","Not careless words or mere advice."],["The inducement is the determining cause of the crime","Without it, the material author would not have acted."]]),
 UL(["<b>By price, reward or promise:</b> the offer must be made before the crime and be its moving cause (Nierra).","<b>By words of command:</b> the inducer must have ascendancy or influence over the actor; the words must be uttered with intent to procure the crime, before it, and be the determining cause; the actor must have no personal reason of his own (Indanan, Kiichi Omine)."]),
 C("indanan","The headman's order, backed by a false claim of the governor's authority, was the determining cause."),
 C("omine","A shout in the middle of a fight, to a man who had his own reasons to strike: not inducement."),
 C("ongchiatlay","No conviction for inducement when those supposedly induced were acquitted."),
 DS("Inducer vs. the induced","The induced is a principal by direct participation; the inducer becomes liable only if the crime is committed, or at least attempted. If the inducement is not acted on, it may be proposal, punishable only where the law says so (Art. 8).")),
S("a16-4","Principals by indispensable cooperation",
 RQ("Principal by indispensable cooperation",[["Participation in the criminal resolution","Conspiracy, or unity of criminal purpose and intention immediately before the crime."],["Cooperation by another act without which the crime would not have been accomplished","An act different from the act of execution, but necessary to it."]]),
 C("limbuanco","The clerk's false “Corriente” certification was indispensable to the estafa."),
 TB(["","Principal by indispensable cooperation","Accomplice"],[["Knowledge of the design","Yes, and he shares in the criminal resolution","Yes, he concurs after the principals decide"],["His act","Indispensable: without it, no crime","Helpful but dispensable"],["Penalty","Same as the principal","One degree lower"]])),
S("a16-5","Accomplices (Art. 18)",
 RQ("Accomplice",[["Community of design","He knows the principal's criminal design and concurs in it."],["Cooperation by previous or simultaneous acts","Supplying material or moral aid, not indispensable."],["Relation between his acts and the principal's","His acts must actually relate to the crime done."]]),
 C("nierra","The man who brought the killer and the gun, and the distant lookout: accomplices. The spouses who hired and watched: principals."),
 C("doble","Providing the getaway banca: accomplices to robbery in band only; mere presence at the planning: acquitted."),
 C("doctolero","Brothers standing by, ready to help, without proof of conspiracy: accomplices."),
 TR("Doubt","When it is unclear whether one is a principal or an accomplice, impose the milder liability (Doctolero). An accomplice's liability can be for a different crime than the principal's if he knew only part of the design (Doble).")),
S("a16-6","Accessories (Arts. 19–20)",
 RQ("Accessory",[["Knowledge of the commission of the crime","Knowledge may be shown by circumstances."],["No participation as principal or accomplice","His acts come after the crime."],["Takes part subsequently in one of the three ways","Profiting or helping to profit; concealing or destroying the body, effects or instruments; harboring, concealing or helping the principal escape (with abuse of public functions, or if the principal committed treason, parricide, murder, an attempt on the Chief Executive's life, or is a habitual criminal)."]]),
 C("talingdan","The wife who silenced her daughter and told the police she had no suspects: an accessory to murder."),
 K("Art. 20","Spouses, ascendants, descendants, brothers and sisters, and relatives by affinity in the same degrees are exempt as accessories, except when they profit or help the offender profit (Art. 19(1)). Note that in Talingdan the exemption did not apply: she shielded the killers, not a relative."),
 DS("PD 1612 and PD 1829","Fencing (PD 1612) and obstruction of justice (PD 1829) punish some accessory-type acts as principal crimes; a fence is liable as principal of fencing even if he could also be an accessory to theft or robbery."))
],[EXAM("“X is a principal by indispensable cooperation, not an accomplice, because (1) he shared the criminal resolution … and (2) without his act … the crime would not have been accomplished.”"),EXAM("“Y is only an accomplice: he knew of the design and helped by …, but his act was not indispensable, and no conspiracy was proved.”")]);

// ═══════════════════════ 19 · COMPLEX AND CONTINUED CRIMES (penalties area) ═══════════════════════
CH("cx","19","Art. 48 · Complex and continued crimes","One penalty for several offenses",
"Art. 48 imposes a <b>single</b> penalty, the most serious crime's in its maximum period, when one act produces several grave or less grave felonies (compound crime) or one offense is a necessary means to commit another (complex crime proper). Several acts make several crimes, unless they spring from one criminal resolution as a continued crime. Rebellion absorbs, and cannot be complexed with, the crimes committed in its course.",
["Distinguish a compound crime, a complex crime proper, a special complex crime and a continued crime","Count the acts: one act or several?","Apply the Hernandez absorption doctrine"],
[
S("cx-1","The provision and the two forms",CO("48"),
 RQ("Compound crime",[["A single act","One act, not several."],["Two or more grave or less grave felonies","Light felonies are not complexed."]]),
 RQ("Complex crime proper",[["At least two offenses","Each a distinct felony."],["One is a necessary means to commit the other","Necessary, not indispensable."],["Both punished under the same statute","Only RPC felonies can be complexed."]]),
 DS("Special complex crimes","Robbery with homicide, rape with homicide and similar crimes are fixed by law as single crimes with their own penalty; Art. 48 does not apply to them.")),
S("cx-2","One act or several?",
 C("toling","Eight passengers killed by separate stabbings: eight murders, not one complex crime."),
 C("valdez","Several gunmen, many shots, four dead: separate murders."),
 C("salvilla","Holding the hostages was a necessary means to the robbery: a complex crime proper, so the heavier penalty for serious illegal detention applied. “Necessary” does not mean indispensable."),
 K("The counting rule","Art. 48's first form needs a <b>single act</b>. Several acts, even in one incident and by conspiracy, are separate crimes (Toling, Valdez, Bermas). Each burst or shot can be a separate act."),
 C("napolis","Robbery with violence in an inhabited house entered by force: a complex crime, so the heavier penalty of Art. 299 applies in its maximum.")),
S("cx-3","Rebellion absorbs",
 C("enrile","Hernandez stands: rebellion cannot be complexed with murder; the information charges simple rebellion, so bail is a right."),
 TR("Absorption, not complexing","Crimes committed in furtherance of, or on the occasion of, rebellion are absorbed in it. A crime committed for a purely private motive during a rebellion is a separate crime.")),
S("cx-4","Continued crime",
 P("A continued crime is a <b>single crime</b> made of a series of acts arising from <b>one criminal resolution</b>, violating one penal provision. Only one penalty is imposed."),
 C("deleon","Two roosters of two owners, taken at the same time and place: one theft."),
 DS("Continued crime vs. separate crimes","De León: one taking with one intent is one theft, even with several owners. Lim Buanco's companion case: each fraudulent check cashed on a different occasion is a separate estafa, even under one conspiracy."))
],[EXAM("“There is no complex crime: the deaths resulted not from a single act but from several distinct acts, so each is a separate crime (Toling).”")]);PEN();

// ═══════════════════════ 20 · APPLICATION OF PENALTIES (penalties area) ═══════════════════════
CH("apen","20","Application of penalties","How the cases read the penalty rules",
"The syllabus pairs the penalty articles with three cases on how courts apply them. Computation is not examined; focus on the principle each case states: how the Indeterminate Sentence Law fixes the minimum, why mitigating circumstances cannot break through indivisible penalties, and how a special law that borrows RPC penalties also borrows RPC rules.",
["State the principle of each syllabus case on the application of penalties","Explain Art. 63 vs. Art. 64","Explain when the RPC's penalty rules apply to special laws"],
[
S("apen-1","Three principles",
 P("Penalties are graduated by degrees and periods (Arts. 61–77), and mitigating and aggravating circumstances move the penalty within that scale (Arts. 63–64, 68–69)."),
 TB(["Rule","What it says"],[["Art. 63","For indivisible penalties (reclusion perpetua, death, or both), circumstances cannot lower a penalty below its lesser indivisible part, and a single indivisible penalty is imposed regardless of circumstances."],["Art. 64","For divisible penalties with three periods, circumstances move the penalty among the minimum, medium and maximum periods, and two or more mitigating with no aggravating lower it one degree."],["Indeterminate Sentence Law","The maximum is the proper RPC penalty; the minimum is anywhere within the penalty next lower, in the court's discretion."]])),
S("apen-2","The cases",
 C("ducosin","The first ISL case: the minimum may be set anywhere in the penalty next lower, considering the offender as an individual."),
 C("formigones","Two mitigating circumstances, but parricide's penalty is reclusion perpetua to death, so Art. 63 keeps it at reclusion perpetua."),
 C("simon","A special law that names RPC penalties brings in the RPC's rules and the ISL."),
 TR("Single indivisible penalty","Compare Alfanta: nighttime and ignominy were proved, but simple rape carried only reclusion perpetua, which no circumstance can change."))
],[]);PEN();

// ═══════════════════════ 21 · CHILDREN IN CONFLICT WITH THE LAW (penalties area) ═══════════════════════
CH("cicl","21","Children in conflict with the law","RA 9344, as amended by RA 10630",
"RA 9344 replaced Art. 12's age rules and set a separate track for children: exemption at 15 and below, discernment for those above 15 and below 18, and automatic suspension of sentence for those found guilty. Special laws are not examined on their own; know the rules the syllabus case turns on.",
["Apply the age thresholds and the discernment rule","Know what Declarador v. Gubaton held on suspension of sentence, and how the rule later changed"],
[
S("cicl-1","The age rules",
 RQ("RA 9344, Sec. 6 (as amended)",[["15 years old or below","Exempt from criminal liability; subject to an intervention program."],["Above 15 but below 18","Exempt unless he acted with discernment; if so, proceeded against under the Act, with minority as a privileged mitigating circumstance."],["Civil liability","Not covered by the exemption."]]),
 K("Age is reckoned at the time of the offense","Not at the time of trial or judgment (Sec. 6). Doubt as to age is resolved in favor of the child."),
 K("Discernment","The capacity to understand the difference between right and wrong, judged from the child's conduct before, during and after the act (Doqueña, Navarro).")),
S("cicl-2","Suspension of sentence",
 P("Under Sec. 38, a child under 18 at the time of the offense who is found guilty is placed under <b>suspended sentence</b> without need of application, instead of being sentenced. The court determines civil liability, and may impose disposition measures; the suspension lasts until the child reaches 21 (Sec. 40)."),
 C("declarador","In 2006 the Court held that suspension did not cover a child convicted of an offense punishable by reclusion perpetua or death."),
 TR("Which rule to cite","Declarador applied the old disqualification. Later cases held that Sec. 38 applies regardless of the penalty. On the exam, state the current rule and note Declarador as the earlier view."))
],[]);PEN();

// ═══════════════════════ 22 · DEATH PENALTY (penalties area) ═══════════════════════
CH("death","22","The death penalty","RA 7659, RA 9346 and the debate",
"The 1987 Constitution bars the death penalty unless Congress reimposes it for heinous crimes. RA 7659 (1993) did so, and Echegaray upheld it; RA 9346 (2006) prohibited it again, and in 2007 the Philippines ratified the Second Optional Protocol to the ICCPR. The two foreign readings give the arguments against it: arbitrariness (Callins) and dignity (Makwanyane).",
["Trace the death penalty's legal history from 1987 to RA 9346","State the holding of Echegaray and the arguments of Callins and Makwanyane","Know what the Second Optional Protocol requires"],
[
S("death-1","The legal timeline",
 TB(["Year","Law or event","Effect"],[
  ["1987","Constitution, Art. III, Sec. 19(1)","Death penalty not to be imposed unless Congress provides for it for compelling reasons involving heinous crimes; death sentences already imposed reduced to reclusion perpetua"],
  ["1993","RA 7659 (Heinous Crimes Law)","Reimposed death for listed heinous crimes"],
  ["1997","People v. Echegaray","RA 7659 upheld"],
  ["2006","RA 9346","Prohibited the imposition of death; reclusion perpetua (where the law uses RPC nomenclature) or life imprisonment imposed instead, without eligibility for parole"],
  ["2007","Second Optional Protocol to the ICCPR","Ratified by the Philippines: no one within its jurisdiction shall be executed, and the State shall take all necessary measures to abolish the death penalty (Art. 1)"]])),
S("death-2","The cases and readings",
 C("echegaray","Death is not per se cruel; Congress may impose it for heinous crimes."),
 C("callins","Blackmun: the system cannot be both consistent and individualized, so he will no longer “tinker with the machinery of death.”"),
 C("makwanyane","Death violates life and dignity; public opinion cannot decide constitutional rights; ubuntu, not vengeance."),
 K("Second Optional Protocol","Art. 1: no one within the jurisdiction of a State Party shall be executed; each State Party shall take all necessary measures to abolish the death penalty. Art. 2: no reservations, except one made at ratification allowing the death penalty in time of war for a most serious crime of a military nature."),
 TR("Essay angle","A question asking whether Congress can reimpose the death penalty calls for Art. III, Sec. 19(1) (Echegaray) and the Protocol, which the Philippines has ratified without the wartime reservation, plus the policy arguments of Callins and Makwanyane."))
],[]);PEN();

// ═══════════════════════ 23 · PROBATION (penalties area) ═══════════════════════
CH("prob","23","Probation","PD 968, as amended by RA 10707",
"Probation is a privilege, not a right: the court suspends the execution of sentence and releases a qualified offender under supervision. RA 10707 codified Colinares: an application may be made after an appeal that brings the penalty down to a probationable one.",
["State who is disqualified from probation","Explain Colinares and how RA 10707 codified it","Explain Suyan on revocation"],
[
S("prob-1","The basics",
 UL(["Probation must be applied for <b>within the period to appeal</b>; filing the application is a waiver of the right to appeal.","Disqualified (Sec. 9, as amended): those sentenced to a maximum term of imprisonment of <b>more than six years</b>; those convicted of crimes against national security; those previously convicted by final judgment of an offense punished by imprisonment of more than six months and one day and/or a fine of more than ₱1,000; those once on probation; those already serving sentence when the Decree became applicable.","Under RA 10707, when a judgment imposing a non-probationable penalty is appealed and the appellate court imposes a probationable one, the accused may apply for probation."])),
S("prob-2","The cases",
 C("colinares","Appeal reduced frustrated to attempted homicide: he may still apply for probation."),
 C("suyan","Two new drug arrests while on probation: revocation, and he serves the original sentence."))
],[]);PEN();

// ═══════════════════════ 24 · EXTINCTION (ARTS. 89–99) ═══════════════════════
CH("a89","24","Arts. 89–99 · Extinction of criminal liability","Total and partial",
"Criminal liability ends totally through death, service of sentence, amnesty, absolute pardon, prescription of the crime or of the penalty, and marriage of the offended party in the cases the law allows. It ends partially through conditional pardon, commutation and good conduct allowances.",
["List the causes of total and partial extinction","Distinguish amnesty from pardon","Apply the prescription periods and the rules on when they start and stop","State the Bayotas rules on death pending appeal"],
[
S("a89-1","Total extinction",CO("89"),
 K("Death","Death of the convict extinguishes personal penalties at once, and pecuniary penalties only if it occurs before final judgment. Death pending appeal also extinguishes civil liability based solely on the crime (Bayotas)."),
 C("bayotas","Died pending appeal: criminal and civil liability ex delicto extinguished; other civil claims survive in a separate action."),
 TB(["","Amnesty","Pardon"],[["Granted to","Classes of persons, usually for political offenses","Individuals, for any crime"],["Who grants","The President, with the concurrence of Congress","The President alone"],["When","Before or after conviction","Only after conviction by final judgment"],["Effect","Looks backward: abolishes the offense and all its effects","Looks forward: relieves from the penalty, but does not restore public office or suffrage unless expressly stated"],["Civil liability","Not extinguished","Not extinguished"]])),
S("a89-2","Prescription of crimes and penalties",CO("90"),CO("91"),CO("92"),CO("93"),
 TR("When prescription starts","For crimes: from discovery by the offended party, the authorities or their agents, interrupted by the filing of the complaint or information. For penalties: from the convict's evasion of service, interrupted if he gives himself up, is captured, goes to a country with no extradition treaty, or commits another crime.")),
S("a89-3","Partial extinction",CO("94"),CO("95"),CO("96"),CO("97"),CO("98"),CO("99"),
 K("Conditional pardon","The convict must comply strictly with its conditions; violating them revokes the pardon and exposes him to Art. 159 (evasion of service of sentence)."))
],[EXAM("“The death of the accused pending appeal extinguished his criminal liability and the civil liability ex delicto (Art. 89(1); Bayotas); any civil claim based on another source survives in a separate action.”")]);

// ═══════════════════════ 25 · CIVIL LIABILITY (ARTS. 100–113) ═══════════════════════
CH("a100","25","Arts. 100–113 · Civil liability","Every person criminally liable is civilly liable",
"A crime injures society and the victim. The civil liability ex delicto rides with the criminal action, includes restitution, reparation and indemnification, survives mitigating circumstances, and in some cases falls on persons who committed no crime at all: those in charge of an exempt actor, the beneficiaries of a state of necessity, and employers.",
["State who is civilly liable, including exempt persons and employers","Explain what civil liability includes and how mitigating circumstances affect it","State how civil liability is extinguished"],
[
S("a100-1","Who is liable",CO("100"),CO("101"),CO("102"),CO("103"),
 RQ("Employer's subsidiary liability (Art. 103)",[["Engaged in an industry","Employers, teachers, persons and corporations engaged in any kind of industry."],["Felony committed in the discharge of the employee's duties","Not on a frolic of his own."],["Employee convicted and insolvent","The liability arises only then."]]),
 C("carpio","The jitney owner's subsidiary liability is enforced in the same criminal case once the driver is convicted and insolvent.")),
S("a100-2","What it includes",CO("104"),CO("105"),CO("106"),CO("107"),
 C("castro","Mitigating circumstances do not wipe out the indemnity for death, lost earnings or moral damages."),
 TR("Death indemnity","When death results from a crime, the indemnity for death is awarded without proof of loss and regardless of mitigating circumstances.")),
S("a100-3","Sharing and extinction",CO("108"),CO("109"),CO("110"),CO("111"),CO("112"),CO("113"),
 C("bayotas","Civil liability based solely on the crime is extinguished by death before final judgment."),
 K("Art. 113","Serving the sentence, amnesty, pardon or commutation does not extinguish civil liability; only the modes of the Civil Code do (Art. 112)."))
],[EXAM("“The employer is subsidiarily liable under Art. 103: (1) it is engaged in an industry, (2) the driver committed the felony in the discharge of his duties, and (3) the driver is convicted and insolvent (Carpio v. Doroja).”")]);
})();
