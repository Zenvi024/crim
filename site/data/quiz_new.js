// Quiz bank: new items written for this site, built around pairs of doctrines that are easy to confuse.
// "ref" names the pair being tested.
window.QUIZ = window.QUIZ || [];
{
const N = (id, ref, t, q, ch, k, rule, app, why, note) => window.QUIZ.push((window.qzMix || (x => x))(Object.assign(
  {id: "n-" + id, src: "new", ref, t, q, ch, k, rule},
  app ? {app} : {}, why ? {why} : {}, note ? {note} : {})));

/* ── Exempting ── */
N("ins-13-9","Insanity vs. illness that diminishes will power",["a12","a13"],
 "Dodong, diagnosed with a bipolar disorder, stabbed a co-worker during a manic episode. Experts testified that he knew what he was doing and that it was wrong, but his power to control his impulses was greatly reduced. What is the effect?",
 ["Exempt: insanity under Art. 12(1)","Liable, with the ordinary mitigating circumstance of illness that diminishes will power (Art. 13(9))","Liable, with a privileged mitigating circumstance","Liable, with no mitigating circumstance, since he knew the act was wrong"],1,
 "Insanity exempts only if there is a <b>complete deprivation</b> of intelligence or of freedom of will. An illness that only <b>diminishes</b> the will power, without depriving the offender of consciousness of his acts, is an ordinary mitigating circumstance.",
 "He understood his act and its wrongness; his self-control was only reduced.",
 ["There was no complete deprivation of reason or will.","Correct.","Art. 13(9) is an ordinary mitigating circumstance.","Diminished will power mitigates even when the offender knows the act is wrong."]);

N("fear-force","Uncontrollable fear vs. irresistible force",["a12"],
 "Robbers held a gun to Ely's head and made him drive their getaway car. In a separate incident, a strong man grabbed Ely's hand and physically forced it to sign a falsified deed. Which exempting circumstance applies to each?",
 ["Both: irresistible force","Getaway: uncontrollable fear; deed: irresistible force","Getaway: irresistible force; deed: uncontrollable fear","Both: uncontrollable fear"],1,
 "<b>Irresistible force</b> (Art. 12(5)) is physical compulsion: the offender is a mere instrument. <b>Uncontrollable fear</b> (Art. 12(6)) is moral compulsion: a threat of an equal or greater injury that is real and imminent.",
 "At gunpoint, Ely acted himself under a threat, which is uncontrollable fear. When his hand was physically moved, the act was not his, which is irresistible force.",
 ["The getaway involved a threat, not physical compulsion.","Correct.","Reversed.","The deed involved physical compulsion."]);

N("fear-speculative","Uncontrollable fear: real vs. speculative",["a12"],
 "Tony joined a group's robbery because the leader had told him a week earlier that \"something might happen\" to his family if he refused. He had several chances to escape and report to the police. Is he exempt?",
 ["Yes; threats against family cause uncontrollable fear","No; the fear must be of an injury that is real, present, and imminent, and he had chances to escape","Yes, but only from civil liability","No, but it is a privileged mitigating circumstance"],1,
 "Uncontrollable fear requires a threat of an evil that is <b>real and imminent</b>, greater than or at least equal to the one the offender is made to commit, and leaving no opportunity for escape or self-defense. Speculative or future threats are not enough.",
 null,
 ["The threat was vague and remote.","Correct.","Uncontrollable fear does not affect civil liability; Art. 101 imposes it on the person who caused the fear.","Incomplete exemption would be ordinary mitigating under Art. 13(1); the facts do not support even that."]);

N("accident-negligence","Accident vs. reckless imprudence",["a12"],
 "Two hunters fired at a deer. (a) Ramon checked that no one was in his line of fire; a ricochet off a hidden rock hit a farmer. (b) Lino fired at a moving bush without checking, and the \"deer\" was a farmer. Which statement is correct?",
 ["Both are exempt by accident","Ramon is exempt by accident; Lino is liable for reckless imprudence","Both are liable for reckless imprudence","Lino is exempt because he did not intend to hit anyone"],1,
 "Accident (Art. 12(4)) requires a lawful act done <b>with due care</b> causing injury by mere accident, without fault or intent. If the injury results from a lack of due care, the crime is reckless imprudence (Art. 365).",
 null,
 ["Lino did not exercise due care.","Correct.","Ramon took due care, and the ricochet was unforeseeable.","Lack of intent does not exempt if there was negligence."]);

N("insuperable","Insuperable cause",["a12"],
 "Police arrested Pedro on a small island on a Friday evening for a crime carrying an afflictive penalty (36-hour limit under Art. 125). A typhoon cancelled all boat trips until Tuesday, so they delivered him to the judicial authorities after 90 hours. Are the officers liable for delay in delivery (Art. 125)?",
 ["Yes; the 36-hour period is strict","No; they failed to deliver him on time because of an insuperable cause (Art. 12(7))","No, because arrests on weekends are exempt","Yes, but with the mitigating circumstance of good faith"],1,
 "Insuperable cause exempts one who <b>fails to perform an act required by law</b> when prevented by some lawful or insuperable cause. It applies to crimes of omission.",
 "The law required delivery within 36 hours; the typhoon made it physically impossible.",
 ["The law yields to an impossibility.","Correct.","There is no weekend exemption; the typhoon is what matters.","They are exempt, not merely mitigated."]);

N("instig-entrap","Instigation vs. entrapment",["a12"],
 "(a) A police asset kept begging Rey, who had never sold drugs, to find him shabu, until Rey bought some and sold it to him. (b) Police learned that Rex regularly sold shabu and sent a poseur-buyer, who bought from him. Which is correct?",
 ["Both are entrapment; both are liable","Rey was instigated (absolutory cause); Rex was entrapped (liable)","Rey was entrapped; Rex was instigated","Both were instigated; both are acquitted"],1,
 "In <b>instigation</b>, the officer induces a person who had no prior intent to commit the crime: the accused must be acquitted (absolutory cause). In <b>entrapment</b>, the criminal intent originates from the accused, and officers merely use ways to catch him in the act: no defense.",
 null,
 ["Rey had no prior design; the idea came from the asset.","Correct.","Reversed.","Rex already had the design; the poseur-buyer only provided an opportunity."]);

N("minor-15-exact","RA 9344: exactly 15 vs. above 15",["cicl"],
 "Bea committed theft on her 15th birthday. Carl committed theft one day after his 15th birthday, and he acted with discernment. Which is correct?",
 ["Both are exempt","Bea is exempt; Carl is liable, with minority as a privileged mitigating circumstance","Both are liable if they acted with discernment","Bea is liable; Carl is exempt"],1,
 "A child <b>15 years of age or under</b> is exempt. One who is <b>above 15 but below 18</b> is exempt unless he acted with discernment. The child's age is reckoned at the time the offense was committed.",
 "On her 15th birthday, Bea is exactly 15, so she is \"15 years of age or under.\" Carl is above 15 and acted with discernment.",
 ["Carl is above 15 and acted with discernment.","Correct.","Discernment does not matter for a child 15 or under.","Reversed."]);

N("minor-age-when","RA 9344: age at commission vs. at trial",["cicl"],
 "Dan committed robbery at 17, acting with discernment. He was found guilty when he was 19. Which is correct?",
 ["He is tried as an adult with no benefits, since he is now 19","Minority still applies as a privileged mitigating circumstance, and sentence is automatically suspended even though he is over 18 at the time of judgment","He is exempt because he was a minor","Sentence cannot be suspended because he is now over 18"],1,
 "Age is reckoned at the time of the offense (Sec. 6). Under Sec. 38, sentence is automatically suspended even if the child is already 18 or above at the time of pronouncement of guilt, but suspension may last only until age 21 (Sec. 40).",
 null,
 ["Age at commission controls.","Correct.","He acted with discernment, so he is liable.","Sec. 38 expressly covers those already 18 at pronouncement."]);

N("minor-serious","RA 9344: under 15 who commits a serious crime",["cicl"],
 "Ella, 13, committed murder. Under RA 9344 as amended by RA 10630, what happens to her?",
 ["She is tried as an adult because of the gravity of the crime","She is exempt from criminal liability but is deemed a neglected child and placed in a Bahay Pag-asa for intensive intervention","She is exempt and simply released to her parents","She is liable if she acted with discernment"],1,
 "Sec. 20-A (RA 10630): a child above 12 and up to 15 who commits a serious crime such as murder, parricide, or rape is still exempt, but is deemed a <b>neglected child</b> and subject to mandatory placement in a special facility (Bahay Pag-asa).",
 null,
 ["The exemption remains.","Correct.","For serious crimes, placement is mandatory.","Discernment does not matter at 15 or under."]);

N("susp-prob","Suspension of sentence vs. probation",["cicl","prob"],
 "Which statement correctly distinguishes suspension of sentence under RA 9344 from probation under PD 968?",
 ["Both must be applied for within the period to appeal","Suspension under RA 9344 is automatic upon a finding of guilt; probation must be applied for, and a child may apply for probation at any time","Probation applies only to children; suspension to adults","Both are barred if the penalty exceeds 6 years"],1,
 "RA 9344, Sec. 38: suspension is <b>automatic</b>, with no application needed and regardless of the penalty. Probation is a privilege that must be applied for, and Sec. 42 lets a child apply at any time.",
 null,
 ["Suspension needs no application.","Correct.","Probation is mainly for adults; RA 9344 has its own rules for children.","Suspension under RA 9344 is available whatever the penalty."]);

/* ── Mitigating ── */
N("incomplete-sd","Incomplete self-defense: privileged vs. ordinary",["a11","a13"],
 "Lando was attacked with a knife (unlawful aggression) and killed his attacker by shooting him six times, far more than necessary. He had not provoked the attack. What is the effect?",
 ["Complete self-defense","Incomplete self-defense as a privileged mitigating circumstance, lowering the penalty by one or two degrees (Art. 69)","Incomplete self-defense as an ordinary mitigating circumstance only","No defense at all, since the means were excessive"],1,
 "If <b>unlawful aggression</b> is present together with one of the other two requisites, it is a privileged mitigating circumstance (the majority of requisites, Art. 69). If only unlawful aggression is present, it is an ordinary mitigating circumstance (Art. 13(1)). Without unlawful aggression, there is nothing.",
 "Unlawful aggression and lack of provocation are present; only reasonable necessity is missing.",
 ["Reasonable necessity is missing.","Correct.","Two of three requisites are present, which is the majority.","Unlawful aggression plus one other requisite still mitigates."]);

N("sd-no-ua","Incomplete self-defense needs unlawful aggression",["a11","a13"],
 "Mike shot Niko because Niko had insulted him and was walking toward him with clenched fists, but Niko had no weapon and made no attempt to hit him. Mike had not provoked Niko. Can Mike claim incomplete self-defense?",
 ["Yes; two requisites (lack of provocation and reasonable means) are present","No; without unlawful aggression, there can be no self-defense, complete or incomplete","Yes, as an ordinary mitigating circumstance","No, but it is complete defense of honor"],1,
 "Unlawful aggression is the <b>indispensable</b> requisite. Without it, neither complete nor incomplete self-defense exists, however many other requisites are present.",
 null,
 ["The other requisites do not count without aggression.","Correct.","Even the ordinary mitigating circumstance requires unlawful aggression.","Insults are not aggression against honor that can be repelled by force."]);

N("prov-vind","Sufficient provocation vs. vindication",["a13"],
 "Two days after Jojo slapped Kiko's father in public, Kiko confronted and stabbed Jojo. Which mitigating circumstance, if any, applies?",
 ["Sufficient provocation, since Jojo started it","Immediate vindication of a grave offense, since a lapse of time is allowed if the offender has not recovered his serenity","Passion or obfuscation only","None, because two days passed"],1,
 "<b>Provocation</b> must come from the offended party and <b>immediately precede</b> the act, and it must be directed at the offender. <b>Vindication</b> covers grave offenses to the offender or his relatives, and allows a lapse of time (\"proximate\"), as long as the offender is still acting under its influence.",
 "The slap was against Kiko's father, two days before. It can be vindication but not provocation.",
 ["Provocation must immediately precede the act and be directed at the offender.","Correct.","Passion and vindication cannot be counted twice for the same facts; vindication is the more specific circumstance here.","Vindication allows a reasonable lapse of time."],"Courts vary on how long a lapse vindication allows. If the interval is long enough for the offender to recover his composure, the circumstance is lost.");

N("passion-vind","Passion or obfuscation vs. vindication",["a13"],
 "Which statement correctly distinguishes passion or obfuscation (Art. 13(6)) from vindication (Art. 13(5))?",
 ["Both require an offense against a relative","Vindication requires a grave offense to the offender or the relatives listed; passion may arise from any lawful cause that naturally produces a loss of reason, even one not involving relatives","Passion may arise from an illegitimate relationship; vindication may not","They may be counted separately for the same facts"],1,
 "Vindication: a grave offense to the offender or specified relatives. Passion or obfuscation: an act sufficient to produce such a condition of mind, from a lawful cause, not far removed in time. If both arise from the same facts, only one is considered.",
 null,
 ["Passion does not require an offense to a relative.","Correct.","Passion must come from lawful sentiments; jealousy arising from an illicit relationship generally does not qualify.","Only one may be considered when they arise from the same facts."]);

N("plea-timing","Plea of guilty: timing",["a13"],
 "Rona pleaded not guilty. After her arraignment, but before the prosecution presented any witness, she withdrew her plea and pleaded guilty. Does Art. 13(7) apply?",
 ["No; the plea must be made at the first arraignment","Yes; the plea is made before the prosecution presents evidence","No; changing a plea shows insincerity","Yes, but only if she also surrendered"],1,
 "A plea of guilty mitigates if it is spontaneous, made in open court before the competent court, and made <b>before the presentation of the prosecution's evidence</b>.",
 null,
 ["A change of plea is allowed so long as it is before the prosecution's evidence.","Correct.","The law looks at timing, not first impressions.","The two circumstances are independent."]);

N("surrender-arrest","Voluntary surrender vs. surrender on arrest",["a13"],
 "Police arrived with a warrant at Sam's house; Sam came out with his hands up and went with them without resistance. Is this voluntary surrender?",
 ["Yes; he did not resist","No; he was effectively arrested; mere non-resistance to arrest is not voluntary surrender","Yes, because he could have fled","No, because a warrant had been issued"],1,
 "Voluntary surrender requires that the offender <b>had not been actually arrested</b> and spontaneously submitted himself to authorities. Going quietly when arrested is not surrender.",
 null,
 ["Not resisting is not surrendering.","Correct.","He was already being arrested.","A warrant alone does not bar surrender; an offender may surrender voluntarily even after a warrant, if he gives himself up before being arrested."]);

N("praeter","Praeter intentionem vs. Art. 4(1)",["a13","a4a"],
 "In a heated argument, Lito punched Mario once on the cheek. Mario fell, hit his head on a rock, and died. What is Lito's liability?",
 ["No liability, since he did not intend to kill","Homicide, with the mitigating circumstance of no intention to commit so grave a wrong","Reckless imprudence resulting in homicide","Murder"],1,
 "Under Art. 4(1), one is liable for all the direct, natural, and logical consequences of his felonious act, even if different from what he intended. But if the means used shows the result was far beyond his intent, Art. 13(3) (praeter intentionem) mitigates.",
 "One punch to the cheek shows no intent to kill, but the death flowed from his felonious act.",
 ["He is liable under Art. 4(1).","Correct.","The punch was intentional, so the crime is intentional homicide.","There is no qualifying circumstance."]);

/* ── Aggravating ── */
N("treach-abuse","Treachery vs. abuse of superior strength",["a14"],
 "Four men, armed with knives, stabbed an unarmed man from behind as he walked home, without warning. Which qualifying circumstance applies?",
 ["Abuse of superior strength only","Treachery, which absorbs abuse of superior strength","Both, as separate qualifying circumstances","Neither, because the victim was a man"],1,
 "<b>Treachery</b>: means and methods that directly and specially ensure the execution without risk to the offender from any defense the victim might make. <b>Abuse of superior strength</b>: deliberately using excessive force out of proportion to the victim's means of defense. When both exist, treachery absorbs abuse of superior strength.",
 null,
 ["The sudden attack from behind is treachery.","Correct.","Abuse of superior strength is absorbed.","Sex does not matter; the means used do."]);

N("treach-frontal","Treachery in a frontal attack",["a14"],
 "Oscar approached Nilo face to face while smiling, then suddenly stabbed him in the chest. Nilo had no chance to defend himself. Is there treachery?",
 ["No; treachery requires an attack from behind","Yes; a frontal attack can be treacherous if it is sudden and unexpected and the victim is unarmed and unable to defend himself","No, because Nilo saw him coming","Yes, but only as a generic aggravating circumstance"],1,
 "Treachery depends on whether the attack was sudden, unexpected, and deliberately adopted to ensure the crime without risk to the offender, not on its direction.",
 null,
 ["The direction of the attack is not decisive.","Correct.","Seeing the attacker does not defeat treachery if the attack is unexpected.","In murder, treachery qualifies; it is not merely generic."]);

N("treach-continuous","Treachery when the attack began without it",["a14"],
 "Pido and Quin fought face to face. Quin fell, wounded, and Pido then stabbed him several more times as he lay on the ground. Is there treachery?",
 ["Yes; Quin was defenseless when the fatal blows came","No; when an attack begins without treachery and is continuous, treachery is not present even if the later blows find the victim helpless","Yes, because the last blow was fatal","No, because treachery needs at least two attackers"],1,
 "Treachery must be present at the <b>inception</b> of the attack. If the assault was continuous and started without treachery, a later helplessness does not create it.",
 null,
 ["The attack began face to face.","Correct.","Treachery is judged at the start of a continuous attack.","One attacker can act treacherously."]);

N("evident-premed","Evident premeditation: requisites",["a14"],
 "At 7:00 a.m., Rico told friends he would kill Sonny for stealing his rooster. He bought a bolo at noon, waited at Sonny's farm, and killed him at 5:00 p.m. Is evident premeditation present?",
 ["No; the plan and the killing were on the same day","Yes; the time of the resolve, overt acts showing that he clung to it, and enough time (10 hours) to reflect are all shown","No; buying a bolo is not an overt act","Yes, but only if he also lay in wait"],1,
 "Evident premeditation requires (1) the time when the offender determined to commit the crime, (2) an act manifestly indicating that he clung to his determination, and (3) a sufficient lapse of time between determination and execution to allow reflection.",
 null,
 ["Several hours can be sufficient.","Correct.","Buying the weapon and waiting show he clung to his resolve.","Lying in wait is not a requisite."]);

N("nighttime","Nighttime: purposely sought",["a14"],
 "Ted and Ulo argued at a bar at 11:00 p.m. When the argument heated up, Ted stabbed Ulo in the dimly lit parking lot. Is nighttime aggravating?",
 ["Yes; the crime was committed at night","No; nighttime aggravates only if it was purposely sought or taken advantage of to facilitate the crime","Yes, because the place was dimly lit","No, because the parties knew each other"],1,
 "Nighttime (Art. 14(6)) aggravates only when it is <b>especially sought</b> by the offender, or <b>taken advantage of</b>, or it facilitated the crime by ensuring the offender's immunity.",
 "The stabbing arose from a quarrel that happened to be at night.",
 ["The mere time of day is not enough.","Correct.","Dim light alone, without intent to use it, is not enough.","Acquaintance is irrelevant."]);

N("dwelling","Dwelling: whose house",["a14"],
 "Vic attacked and killed Will inside Vic's own house, where Will had come to visit. Is dwelling aggravating?",
 ["Yes; the crime occurred in a dwelling","No; dwelling aggravates when the crime is committed in the <b>victim's</b> dwelling, not the offender's","Yes, because Will was a guest","No, because only robbery can be aggravated by dwelling"],1,
 "Dwelling (Art. 14(3)) aggravates when the crime is committed in the dwelling of the <b>offended party</b> who has not given provocation, because of the sanctity of one's home. It does not apply in the offender's own house.",
 null,
 ["The dwelling must be the victim's.","Correct.","A guest's presence does not make it his dwelling.","Dwelling applies to crimes against persons too."]);

N("recid-quasi","Recidivism vs. quasi-recidivism",["apen","a14"],
 "Yolly, serving a final sentence for estafa, stole a fellow inmate's watch. Zeny, previously convicted by final judgment of estafa and released, later committed homicide. Which is correct?",
 ["Yolly: recidivist; Zeny: quasi-recidivist","Yolly: quasi-recidivist (and also a recidivist, since theft and estafa are both crimes against property); Zeny: neither","Both are quasi-recidivists","Yolly: recidivist only; Zeny: recidivist"],1,
 "<b>Recidivism</b>: prior final conviction of a crime under the <b>same title</b>; generic aggravating and can be offset. <b>Quasi-recidivism</b> (Art. 160): a new felony committed after a final conviction, before or while serving sentence; the new felony's penalty is imposed in its maximum period.",
 "Yolly committed theft while serving sentence for estafa (same title too). Zeny's homicide is not under the same title as estafa, and she committed it after serving her sentence.",
 ["Zeny is neither.","Correct.","Zeny was no longer serving sentence.","Zeny's crimes are under different titles."]);

N("hd-recid","Habitual delinquency vs. recidivism",["apen"],
 "Which statement correctly distinguishes habitual delinquency from recidivism?",
 ["Both are generic aggravating circumstances","Habitual delinquency is limited to five kinds of crimes, requires a third conviction within 10 years, and imposes an additional penalty; recidivism covers any crimes under the same title and only affects the period","Recidivism requires three convictions; habitual delinquency two","Habitual delinquency can be offset by mitigating circumstances"],1,
 "Habitual delinquency (Art. 62(5)): serious or less serious physical injuries, robbery, theft, estafa, or falsification; a third conviction or more within 10 years of the last release or conviction; an <b>additional</b> penalty. Recidivism: any crimes under the same title; one prior conviction suffices; generic aggravating.",
 null,
 ["Habitual delinquency is not a generic aggravating circumstance.","Correct.","Reversed: recidivism needs one prior final conviction.","Its additional penalty is not offset."]);

N("cruelty-ignominy","Cruelty vs. ignominy",["a14"],
 "(a) Before killing the victim, the offender slowly cut off his fingers one by one. (b) The offender raped the victim in front of her husband and forced him to watch. Which circumstance applies to each?",
 ["Both: cruelty","(a) cruelty; (b) ignominy","(a) ignominy; (b) cruelty","Both: ignominy"],1,
 "<b>Cruelty</b>: deliberately augmenting the wrong by causing <b>physical</b> suffering unnecessary to the crime. <b>Ignominy</b>: adding <b>moral</b> suffering, shame, or disgrace.",
 null,
 ["(b) adds shame, not physical pain.","Correct.","Reversed.","(a) adds physical pain."]);

N("band-armed","Band: more than three armed",["a14"],
 "Five men robbed a store; only three of them carried guns, while two acted as lookouts without weapons. Is the robbery committed by a band?",
 ["Yes; five persons took part","No; a band requires more than three <b>armed</b> malefactors acting together","Yes, because the lookouts were part of the conspiracy","No, because a band requires at least ten persons"],1,
 "A band (Art. 14(6)) exists whenever <b>more than three armed</b> malefactors take part in the commission of a crime. Only those armed are counted.",
 null,
 ["Unarmed participants are not counted.","Correct.","Conspiracy does not make the unarmed count as armed.","Four armed malefactors suffice."]);

N("generic-qual","Generic vs. qualifying aggravating",["a14"],
 "In a murder case, the information alleged treachery and nighttime. Both were proven. How are they treated?",
 ["Both qualify the killing to murder","Treachery qualifies the killing to murder; nighttime, if not absorbed by treachery, is a generic aggravating circumstance","Both are generic aggravating circumstances in homicide","Nighttime qualifies; treachery is generic"],1,
 "A <b>qualifying</b> circumstance changes the nature of the crime (e.g., homicide to murder); a <b>generic</b> one only increases the penalty to its maximum period. Once one qualifying circumstance is used, others that are also listed in Art. 248 become generic. Nighttime is often absorbed by treachery when it was part of the treacherous means.",
 null,
 ["Only one circumstance qualifies.","Correct.","Treachery makes it murder.","Nighttime is not a qualifying circumstance in Art. 248."]);

/* ── Persons liable ── */
N("accomplice-indisp","Accomplice vs. principal by indispensable cooperation",["a16"],
 "Abe held the victim's arms so that Ben could stab him. Cal, knowing of Ben's plan, lent him the knife, though Ben could easily have used his own. Which is correct?",
 ["Abe and Cal are both accomplices","Abe is a principal by indispensable cooperation; Cal is an accomplice","Abe is an accomplice; Cal is a principal by indispensable cooperation","Both are principals by indispensable cooperation"],1,
 "A principal by indispensable cooperation (Art. 17(3)) cooperates with an act <b>without which the crime would not have been accomplished</b>. An accomplice (Art. 18) cooperates with acts that are useful but not indispensable.",
 null,
 ["Abe's act was indispensable.","Correct.","Reversed.","Cal's knife was not indispensable."],"If Abe and Ben had agreed on the plan beforehand, both would be co-principals by conspiracy anyway.");

N("accomplice-accessory","Accomplice vs. accessory",["a16"],
 "Dina kept watch outside while her friend burglarized a house; Eva later bought the stolen jewelry knowing where it came from. Which is correct?",
 ["Both are accessories","Dina is an accomplice (or co-principal if they conspired); Eva is an accessory (or a fence under PD 1612)","Dina is an accessory; Eva is an accomplice","Both are accomplices"],1,
 "An <b>accomplice</b> cooperates by previous or simultaneous acts. An <b>accessory</b> takes part <b>after</b> the commission of the crime, e.g., by profiting from its effects.",
 null,
 ["Dina acted during the crime.","Correct.","Reversed.","Eva acted only afterwards."]);

N("art20-exempt","Accessories exempt by relationship",["a16"],
 "Fe hid her brother, who had just committed murder, and also helped him hide the gun he used. Gina, his common-law partner, sold his stolen loot and shared the proceeds with him. Which is correct?",
 ["Both are exempt as relatives","Fe is exempt under Art. 20; Gina is not, both because a common-law partner is not listed and because she profited","Both are liable as accessories","Fe is liable because she hid the weapon"],1,
 "Art. 20 exempts the spouse, ascendants, descendants, siblings, and relatives by affinity within the same degrees, <b>except</b> those who profit or help the offender profit (Art. 19(1)).",
 null,
 ["Gina is not covered.","Correct.","Fe is exempt.","Concealing the instruments (Art. 19(2)) is covered by the exemption."]);

N("conspiracy-presence","Conspiracy vs. mere presence",["a16"],
 "Jun was with Ken when Ken suddenly stabbed a stranger during a dispute. Jun did nothing, said nothing, and left with Ken. Is Jun a conspirator?",
 ["Yes; he was present and left with Ken","No; mere presence, knowledge, or later companionship, without an overt act showing a common design, does not make one a conspirator","Yes, because he did not stop Ken","No, but he is an accomplice"],1,
 "Conspiracy requires an agreement to commit a felony and a decision to commit it, shown by overt acts. Mere presence at the scene, or acquiescence, is not conspiracy.",
 null,
 ["Presence is not participation.","Correct.","There is generally no duty to prevent a crime.","An accomplice also needs acts of cooperation."]);

N("conspiracy-beyond","Conspiracy: acts beyond the plan",["a16"],
 "Lea and Mon agreed to rob a house while the owners were away. Inside, they met a maid; Mon, without Lea's knowledge, took her to another room and killed her. Lea was in the garage loading loot. What is Lea's liability?",
 ["Robbery only, because the killing was outside the agreement","Robbery with homicide, because in robbery with homicide all who took part in the robbery are liable unless they tried to prevent the killing","Homicide only","Accessory to homicide"],1,
 "In conspiracy, each is liable for acts within the common design. But for the special complex crime of robbery with homicide, all conspirators in the robbery are liable for the homicide committed by reason or on occasion of it, unless they endeavoured to prevent it.",
 null,
 ["The robbery-with-homicide rule makes all the robbers liable.","Correct.","Lea took part in the robbery.","She took part in the crime itself."],"Contrast ordinary conspiracies, where a co-conspirator is not liable for an act that is entirely outside the plan and not its natural consequence.");

/* ── Complex crimes ── */
N("compound-complex","Compound crime vs. complex crime proper",["cx"],
 "(a) With one grenade, Noel killed three people. (b) Oca falsified a public document to commit estafa. What kinds of complex crimes are these?",
 ["Both are complex crimes proper","(a) compound crime (single act, several felonies); (b) complex crime proper (one offense is a necessary means for another)","(a) complex crime proper; (b) compound crime","Both are special complex crimes"],1,
 "Art. 48 has two forms: a <b>compound crime</b> (a single act constitutes two or more grave or less grave felonies) and a <b>complex crime proper</b> (an offense is a necessary means for committing another).",
 null,
 ["(a) is a single act.","Correct.","Reversed.","Special complex crimes are defined by specific articles."]);

N("continued","Complex crime vs. continued crime",["cx"],
 "In one trip to a neighbour's backyard, Pat took two fighting cocks, one owned by Quino and the other by his brother. How many crimes of theft did Pat commit?",
 ["Two thefts, one per owner","One theft, since the taking came from a single criminal impulse at the same time and place","A complex crime of two thefts","None, because they were roosters"],1,
 "A <b>continued crime</b> (<i>delito continuado</i>) consists of several acts arising from one criminal resolution and violating one legal provision. Taking several things at the same time and place, even from different owners, is one theft (the \"single larceny\" doctrine).",
 null,
 ["One impulse, one theft.","Correct.","Art. 48 is not the basis; it is one crime.","Roosters are personal property."]);

N("light-cx","Light felonies are not complexed",["cx"],
 "With one swing of a stick, Ray hit both Sam and Tom, causing each of them slight physical injuries. How many crimes are there?",
 ["One complex crime of slight physical injuries","Two separate crimes of slight physical injuries; light felonies cannot be complexed under Art. 48","One crime, since there was one act","One special complex crime"],1,
 "Art. 48 applies only when the single act results in <b>two or more grave or less grave</b> felonies. When the results are light felonies, each is a separate crime.",
 null,
 ["Art. 48 does not apply to light felonies.","Correct.","A single act yields one crime per victim unless Art. 48 joins them, and it does not here.","There is no special complex crime of this kind."],"Contrast reckless imprudence: under <i>Ivler</i>, one negligent act resulting in several light and graver consequences is a single quasi-offense.");

N("cx-penalty","Art. 48 penalty",["cx"],
 "Uri falsified a public document (prisión mayor) as a necessary means to commit estafa (penalty for the amount: prisión correccional). What penalty is imposed?",
 ["Both penalties, served successively","Prisión mayor, in its maximum period","Prisión correccional, in its maximum period","Prisión mayor, in its medium period"],1,
 "Art. 48: the penalty for the <b>most serious crime</b> is imposed in its <b>maximum period</b>.",
 null,
 ["Only one penalty is imposed.","Correct.","The more serious crime controls.","It must be in the maximum period."]);

N("rob-hom-occasion","Robbery with homicide vs. robbery and homicide",["cx"],
 "After a robbery, Vero and Win drank at a bar. Hours later, Win got into a fight there over a song and killed another customer. Is this robbery with homicide?",
 ["Yes; the homicide came after the robbery","No; the killing was not by reason or on the occasion of the robbery, so there are separate crimes","Yes, because the robbers were together","No, because only one robber killed"],1,
 "Robbery with homicide requires that the killing be <b>by reason or on the occasion</b> of the robbery: there must be an intimate connection between the robbery and the killing.",
 null,
 ["Mere sequence in time is not enough.","Correct.","Being together does not link the crimes.","If the homicide were on the occasion of the robbery, all the robbers would be liable."]);

/* ── Penalties and ISL ── */
N("art63","Single indivisible penalty vs. divisible penalty",["apen"],
 "Xander is convicted of a crime punishable by reclusión perpetua only, with two ordinary mitigating circumstances and no aggravating. What penalty is imposed?",
 ["Reclusión temporal (one degree lower under Art. 64(5))","Reclusión perpetua; for a single indivisible penalty, ordinary mitigating circumstances have no effect (Art. 63)","Reclusión perpetua, minimum period","Prisión mayor"],1,
 "Art. 63: when the law prescribes a single indivisible penalty, it is applied regardless of any <b>ordinary</b> mitigating or aggravating circumstances. Art. 64(5) applies only to divisible penalties. Privileged mitigating circumstances (e.g., minority) still lower it.",
 null,
 ["Art. 64 applies only to divisible penalties.","Correct.","Reclusión perpetua has no periods.","There is no basis for two degrees."]);

N("art64-offset","Offsetting under Art. 64",["apen"],
 "Yves is convicted of homicide (reclusión temporal) with two mitigating circumstances (voluntary surrender and plea of guilty) and one aggravating (dwelling). In what period is the penalty imposed?",
 ["Reclusión temporal, maximum","Reclusión temporal, minimum (one mitigating remains after offsetting)","Prisión mayor (one degree lower)","Reclusión temporal, medium"],1,
 "Art. 64(4): mitigating and aggravating circumstances offset each other. One mitigating with no aggravating means the minimum period (Art. 64(2)). Only two or more mitigating with no aggravating lower the degree (Art. 64(5)).",
 null,
 ["One aggravating is offset.","Correct.","Only one mitigating remains after offsetting, so the degree is not lowered.","The remaining mitigating moves it to the minimum period."]);

N("isl-min","ISL: minimum term",["apen"],
 "Zack is convicted of homicide (reclusión temporal) with one aggravating circumstance and no mitigating. Under the ISL, which is a valid indeterminate sentence?",
 ["10 years and 1 day of prisión mayor, as minimum, to 18 years, 8 months, and 1 day of reclusión temporal, as maximum","12 years and 1 day, as minimum, to 20 years, as maximum, both of reclusión temporal","6 years, as minimum, to 14 years, 8 months, and 1 day, as maximum","8 years and 1 day of prisión mayor, as minimum, to 14 years and 8 months of reclusión temporal, as maximum"],0,
 "Maximum: the penalty properly imposable under the RPC after modifying circumstances (here, reclusión temporal maximum: 17 years, 4 months, and 1 day to 20 years). Minimum: <b>anywhere within the penalty next lower</b> to that prescribed (prisión mayor: 6 years and 1 day to 12 years), without regard to the circumstances.",
 null,
 ["The minimum is within prisión mayor, and the maximum is within the maximum period of reclusión temporal.","The minimum must be within the next lower penalty, prisión mayor.","6 years is the top of prisión correccional (prisión mayor starts at 6 years and 1 day), and 14 years, 8 months, and 1 day falls in the medium period of reclusión temporal, not the maximum.","The maximum must be in the maximum period because of the aggravating circumstance."]);

N("subsid-39","Subsidiary imprisonment limits",["apen"],
 "Ana was sentenced to prisión mayor and a fine, and cannot pay the fine. Must she serve subsidiary imprisonment?",
 ["Yes, one day for each day's minimum wage","No; there is no subsidiary imprisonment when the principal penalty is higher than prisión correccional","Yes, but not more than one year","Yes, but not more than one-third of her sentence"],1,
 "Art. 39 (as amended by RA 10159): subsidiary imprisonment applies when the principal penalty is a fine only, or prisión correccional or arresto with a fine (limited to one-third of the term and not more than one year). If the principal penalty is <b>higher than prisión correccional</b>, there is none.",
 null,
 ["The rate applies only where subsidiary imprisonment is allowed.","Correct.","That limit is for prisión correccional or arresto.","That limit is for prisión correccional or arresto."]);

N("9346","RA 9346: no death penalty",["death","apen"],
 "Under RA 9346, what happens when a crime would have been punished by death under the Code?",
 ["Death is imposed but cannot be executed","Reclusión perpetua is imposed, and the convict is not eligible for parole","Life imprisonment is imposed","Reclusión perpetua is imposed, with eligibility for parole after 30 years"],1,
 "RA 9346 prohibits the imposition of death. Reclusión perpetua is imposed when the law uses the Code's nomenclature (life imprisonment if it does not), and those so sentenced are <b>not eligible for parole</b>.",
 null,
 ["Death cannot be imposed at all.","Correct.","Only where the law does not use the Code's nomenclature.","There is no parole eligibility."],"Under A.M. No. 15-08-02-SC, the court states \"without eligibility for parole\" where the crime would have carried death, to distinguish it from ordinary reclusión perpetua.");

/* ── Probation ── */
N("prob-appeal","Probation vs. appeal",["prob"],
 "Bert was sentenced to 2 to 4 years. He appealed, lost, and then applied for probation. Is he eligible?",
 ["Yes; his penalty does not exceed 6 years","No; an application for probation is barred once the accused has perfected an appeal, unless the appeal reduced a non-probationable penalty to a probationable one","Yes, because the CA affirmed","No, because his penalty exceeds 2 years"],1,
 "PD 968, Sec. 4 (as amended by RA 10707): no application shall be entertained if the accused has perfected an appeal. Filing an application is a waiver of the right to appeal. The only exception is when appeal reduces a non-probationable penalty.",
 null,
 ["Eligibility also depends on not having appealed.","Correct.","Affirmance does not open the door.","The cap is a maximum term of more than 6 years."]);

N("prob-period","Probation period",["prob"],
 "Cora was sentenced to 8 months of imprisonment and granted probation. How long can her probation last?",
 ["Up to 6 years","Not more than 2 years","Exactly 8 months","Not more than 1 year"],1,
 "PD 968, Sec. 14: when the term of imprisonment is <b>not more than one year</b>, the period of probation shall not exceed <b>two years</b>; in all other cases, not more than six years. For fines with subsidiary imprisonment: not less than nor more than twice the total days of subsidiary imprisonment.",
 null,
 ["Six years is the cap for longer sentences.","Correct.","It is not tied to the term.","The cap is two years."]);

/* ── Extinction ── */
N("presc-crime-pen","Prescription of crimes vs. of penalties",["a89"],
 "Which statement is correct?",
 ["Both periods start from the commission of the crime","Prescription of crimes runs from discovery by the offended party or authorities; prescription of penalties runs from the time the convict evades service of sentence","Both are interrupted by the filing of a complaint","Prescription of penalties starts from the finality of judgment"],1,
 "Art. 91 (crimes): from discovery; interrupted by filing of the complaint or information; does not run while the offender is abroad. Art. 93 (penalties): from evasion of service; interrupted by surrender, capture, going to a country with no extradition treaty, or committing another crime.",
 null,
 ["Neither runs from commission as a rule.","Correct.","Only prescription of crimes is interrupted by a complaint.","Finality is not enough; there must be evasion."]);

N("presc-periods","Prescription of crimes: periods",["a89"],
 "Which prescribes in 10 years under Art. 90?",
 ["Crimes punishable by reclusión temporal","Crimes punishable by correctional penalties other than arresto mayor","Light offenses","Libel"],1,
 "Art. 90: death, reclusión perpetua, or reclusión temporal: <b>20</b> years; other afflictive: <b>15</b>; correctional: <b>10</b> (arresto mayor: <b>5</b>); libel and similar: <b>1</b> year; oral defamation and slander by deed: <b>6 months</b>; light offenses: <b>2 months</b>.",
 null,
 ["20 years.","Correct.","2 months.","1 year."]);

N("death-before-after","Death before vs. after final judgment",["a89"],
 "Dado was convicted of homicide and ordered to pay ₱75,000 civil indemnity. Which statement is correct?",
 ["His death at any time extinguishes both criminal and civil liability","If he dies pending appeal, criminal liability and civil liability ex delicto are extinguished; if he dies after the judgment becomes final, the civil liability survives against his estate","His death after final judgment extinguishes the civil liability too","His death pending appeal leaves the civil liability ex delicto intact"],1,
 "Art. 89(1): death extinguishes personal penalties; pecuniary liabilities are extinguished only if death occurs <b>before final judgment</b> (<i>People v. Bayotas</i>).",
 null,
 ["The timing matters.","Correct.","After finality, pecuniary liabilities survive.","Pending appeal, civil liability ex delicto is extinguished."]);

N("offended-pardon","Pardon by the offended party vs. pardon by the President",["a89"],
 "Before the case was filed, the victim of a serious physical injuries case signed a notarised affidavit forgiving the offender. What is its effect?",
 ["It extinguishes the criminal liability","It does not extinguish criminal liability; it may waive the civil liability","It extinguishes both criminal and civil liability","It extinguishes the criminal liability only if made before trial"],1,
 "Art. 23: a pardon by the offended party does not extinguish criminal action, except as provided in Art. 344 (private crimes: adultery, concubinage, seduction, abduction, acts of lasciviousness) and Art. 266-C (forgiveness by the wife in marital rape). Civil liability may be waived by the offended party's express waiver.",
 null,
 ["Only presidential pardon (or the private-crime exceptions) affect criminal liability.","Correct.","Only the civil part can be waived.","The timing does not matter for crimes outside Art. 344."]);

/* ── Civil liability ── */
N("art101","Civil liability in exempting circumstances",["a100"],
 "Which exempt person is ALSO free from civil liability?",
 ["An insane person","A minor 15 years old","A person who causes injury by mere accident while performing a lawful act with due care","A person acting under uncontrollable fear"],2,
 "Art. 101: exemption under Art. 12 does not include civil liability, except under paragraphs <b>4 (accident)</b> and <b>7 (insuperable cause)</b>. For paragraphs 5 and 6, the person who used the violence or caused the fear is primarily liable.",
 null,
 ["Those having legal authority or control over the insane person answer.","Parents or guardians answer.","Correct.","The person who caused the fear is primarily liable."]);

N("art104","Restitution vs. reparation vs. indemnification",["a100"],
 "A thief stole a car worth ₱1,000,000, damaged it, and the owner lost ₱50,000 in rental income while it was missing. The car was recovered. Which correctly matches the civil liabilities?",
 ["Restitution: the ₱50,000; reparation: the car","Restitution: return of the car; reparation: the cost of repairing the damage; indemnification for consequential damages: the ₱50,000 lost income","All three are the same","Indemnification: the car; reparation: the ₱50,000"],1,
 "Art. 104: civil liability includes (1) <b>restitution</b> (return of the thing itself), (2) <b>reparation</b> of the damage caused, and (3) <b>indemnification</b> for consequential damages.",
 null,
 ["Reversed.","Correct.","They are distinct.","Mismatched."]);

N("art110","Liability of principals, accomplices, and accessories",["a100"],
 "Two principals, one accomplice, and one accessory are ordered to pay damages. How are they liable among themselves?",
 ["All four are solidarily liable for the whole amount","Each class is solidarily liable within itself for its quota, and subsidiarily liable for the quotas of the other classes","Each pays an equal share only","Only the principals are liable"],1,
 "Art. 110: principals, accomplices, and accessories, each within their respective class, are severally (solidarily) liable among themselves for their quotas, and subsidiarily liable for the quotas of the others. The court fixes the quotas (Art. 109).",
 null,
 ["Solidarity is only within each class.","Correct.","The quotas are fixed by the court and need not be equal.","All persons criminally liable are civilly liable."]);

N("art113","Civil liability survives service, pardon, amnesty",["a100","a89"],
 "Rio served his sentence in full. He was later granted an absolute pardon. Must he still pay the indemnity ordered in his conviction?",
 ["No; service extinguishes everything","Yes; the obligation to satisfy civil liability survives service of sentence, pardon, and amnesty","No; pardon extinguishes civil liability","Yes, but only half"],1,
 "Art. 113: the offender continues to be obliged to satisfy the civil liability notwithstanding service of sentence, or the remission of the penalty by pardon or amnesty. See also Art. 36 (pardon does not exempt from civil indemnity).",
 null,
 ["Service extinguishes criminal liability only.","Correct.","Pardon does not affect civil liability.","No such rule."]);

/* ── Alternative circumstances ── */
N("rel-property","Relationship: aggravating vs. mitigating",["a15"],
 "Which is correct about the alternative circumstance of relationship?",
 ["It always aggravates","It generally mitigates in crimes against property and aggravates in crimes against persons where the offended party is a relative of a higher or equal degree, or in serious physical injuries and homicide-type crimes","It always mitigates","It is never considered in crimes against persons"],1,
 "Art. 15 leaves the effect of relationship to the nature and effects of the crime. As a rule, it <b>mitigates</b> in crimes against property (e.g., robbery, usurpation) and <b>aggravates</b> in crimes against persons (e.g., serious physical injuries, homicide) and chastity. In theft, estafa, and malicious mischief, Art. 332 may exempt instead.",
 null,
 ["Its effect depends on the crime.","Correct.","Its effect depends on the crime.","It is often aggravating in crimes against persons."],"In parricide and other crimes where relationship is an element, it is inherent and is not considered separately.");

N("intox-habitual","Intoxication: habitual vs. intentional",["a15"],
 "(a) Odie, who gets drunk almost every night, stabbed a neighbour while drunk. (b) Pip drank a bottle of gin to gather the courage to kill his rival, then killed him. How is intoxication treated?",
 ["Mitigating in both","Aggravating in both: (a) because it is habitual, (b) because it was intentional, to commit the crime","Mitigating in (a); aggravating in (b)","Aggravating in (a); mitigating in (b)"],1,
 "Intoxication aggravates if <b>habitual</b> or <b>intentional</b> (taken to commit the felony); otherwise it mitigates (Art. 15). It must be shown to have impaired the offender's will power.",
 null,
 ["Neither is the ordinary, incidental intoxication that mitigates.","Correct.","Habitual intoxication aggravates.","Intentional intoxication aggravates."]);

N("instruction","Degree of instruction",["a15"],
 "Rina, who finished only grade 2, was convicted of (a) estafa by misrepresentation and (b) rape-related acts of lasciviousness. Can her low degree of instruction mitigate?",
 ["Yes, in both","It may mitigate in (a) if her lack of instruction bore on the crime, but not in (b), a crime that anyone knows is wrong","No, in neither, since lack of instruction is never considered","Yes, but only as a privileged mitigating circumstance"],1,
 "Low degree of instruction and education (Art. 15) mitigates only where it relates to the commission of the crime. It is not considered in crimes against chastity, murder, or theft and robbery, which are wrong by natural law (<i>mala in se</i> anyone recognises). High education may aggravate when used to commit the crime.",
 null,
 ["Not in crimes evidently wrong to anyone.","Correct.","It is considered in proper cases.","It is an alternative, not privileged, circumstance."]);

}

// Out of the finals per RJ's notes of Barry's coverage: applying/computing penalties, and the death penalty. Hidden unless the setup toggle is on.
["b-isl-randy","b-isl-bruno","b-isl-special","b-threefold-n","b-threefold-court","n-isl-min","n-art64-offset","n-art63","n-cx-penalty","n-subsid-39","n-9346"].forEach(id=>{const q=window.QUIZ.find(x=>x.id===id);if(!q)throw new Error("comp flag: no quiz item "+id);q.comp=true;});
