// Quiz bank: bar-adapted items (Bar 1987–2022, suggested answers checked against current law).
// Facts are trimmed from the bar problems; the choices, keys, and explanations are written for this site.
window.QUIZ = window.QUIZ || [];
{
// qzMix: a fixed, id-seeded reordering of the choices (the explanations move with them), so the key letter does not follow a pattern.
// Scale-type sets ("Both … / … only / Neither") keep their natural order.
window.qzMix = window.qzMix || function (it) {
  const n = it.ch.length;
  if (/^Both\b/.test(it.ch[0]) && /^Neither\b/.test(it.ch[n - 1])) return it;
  let h = 2166136261;
  for (const c of it.id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const ord = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  it.ch = ord.map(i => it.ch[i]);
  if (it.why) it.why = ord.map(i => it.why[i]);
  it.k = ord.indexOf(it.k);
  return it;
};
const B = (id, ref, t, q, ch, k, rule, app, why, note) => window.QUIZ.push(window.qzMix(Object.assign(
  {id: "b-" + id, src: "bar", ref: ref === "Bar" ? "Bar" : ref + " Bar", t, q, ch, k, rule},
  app ? {app} : {}, why ? {why} : {}, note ? {note} : {})));

/* ───────── Art. 11: justifying (midterm mix) ───────── */
B("thief-sd","2019",["a11"],
 "Mr. R broke into Mrs. V's bedroom at night and gathered her cash and jewelry. As he was leaving, Mrs. V woke, cocked a gun, and shouted, \"Stop or I will shoot you!\" Mr. R shot her first. Can Mr. R claim self-defense?",
 ["Yes; Mrs. V's pointing of a gun was imminent unlawful aggression","No; Mrs. V's act was lawful defense of her property, so there was no unlawful aggression on her part","Yes, but only as incomplete self-defense, a privileged mitigating circumstance","No, because self-defense is never available to a person committing a crime"],1,
 "Self-defense needs <b>unlawful</b> aggression by the victim. An act that is itself a lawful defense of person or property is not unlawful aggression.",
 "Mr. R was the unlawful aggressor against Mrs. V's property. Her threat to shoot was a lawful effort to recover what he was taking, so the first requisite fails, and without it there is neither complete nor incomplete self-defense.",
 ["The aggression must be unlawful; Mrs. V was acting lawfully.","Correct.","Incomplete self-defense still requires unlawful aggression (Art. 69 needs the majority of requisites, and unlawful aggression is indispensable).","Too broad. A wrongdoer can claim self-defense if the victim's response becomes itself unlawful (e.g., excessive after the aggression ends). It fails here because Mrs. V acted lawfully."]);

B("aramis","2017",["a11"],
 "Porthos's SUV bumped Aramis's parked car. Both alighted. Aramis shouted insults; Porthos shouted back fearlessly but made no move and held no weapon. Aramis drew his gun and shot Porthos in the leg. Aramis claims self-defense. Rule on it.",
 ["Self-defense is unavailable because there was no actual or imminent unlawful aggression by Porthos","Self-defense applies because Porthos's bumping of the car was unlawful aggression against property","Incomplete self-defense applies because Porthos's shouting was sufficient provocation","Self-defense applies only to crimes against persons, so it cannot apply to a shooting arising from a car accident"],0,
 "Unlawful aggression is either <b>actual/material</b> (a physical attack) or <b>imminent</b> (an attack that is impending and real, not merely threatening or imagined). It is the <i>sine qua non</i> of self-defense.",
 "Verbal exchanges and an accidental bump are neither an actual nor an imminent attack on Aramis's life or limb.",
 ["Correct.","An accidental bump is not aggression, and Aramis was not defending his car when he shot.","Provocation by the victim does not substitute for unlawful aggression; without aggression there is no self-defense, complete or incomplete.","Wrong premise. Self-defense applies to any crime committed in repelling unlawful aggression; it fails here for lack of aggression."]);

B("osang","Bar",["a11"],
 "Osang, half asleep, allowed a man she thought was her husband to have intercourse with her. When he said \"Salamat, Osang\" and turned to leave, she realised he was their neighbour Julio. She grabbed a bolo and killed him. Can she invoke defense of honor?",
 ["Yes; defense of honor is a form of self-defense, and her honor was violated","No; the aggression had ceased when she attacked, so there was nothing left to repel","Yes, as complete defense of a stranger, since Julio deceived her","No, because honor is not a right that can be defended under Art. 11"],1,
 "Defense of rights (including honor) requires unlawful aggression that is still <b>existing</b> when the defender strikes. Retaliation after the aggression has ended is not defense.",
 "Julio had finished and was leaving. Killing him then was retaliation, not repelling an attack. (She may still argue passion or obfuscation, or immediate vindication.)",
 ["The aggression had already ceased.","Correct.","Defense of a stranger protects a third person; there is no third person here, and the aggression was over anyway.","Wrong; Art. 11(1) covers \"person or rights\", and honor is a protected right. It fails only for lack of continuing aggression."]);

B("raped-daughter","2002",["a11","a13"],
 "A arrived home and found B raping his daughter. Seeing A, B ran away. A got his gun and shot B dead. Charged with homicide, what is A's best plea?",
 ["Defense of a relative, a justifying circumstance","Immediate vindication of a grave offense to his descendant, a mitigating circumstance","Incomplete defense of a relative, a privileged mitigating circumstance","Insuperable cause, an exempting circumstance"],1,
 "Defense of relatives requires unlawful aggression still in progress. When the aggressor has fled, the killing is not defense; but if it was done in <b>immediate vindication of a grave offense</b> to a descendant, Art. 13(5) mitigates.",
 "B was running away, so the aggression had ended. A acted to avenge the grave offense to his daughter, which fits Art. 13(5).",
 ["The aggression had ended when B fled.","Correct.","Incomplete defense still requires unlawful aggression existing at the time of the defensive act.","Insuperable cause covers failure to perform a required act because of a lawful or insuperable cause; it has nothing to do with this."]);

B("guard-wall","Bar",["a11"],
 "A security guard saw a man scaling the factory wall at night and shot him dead. The man turned out to be unarmed. The guard pleads defense of property and fulfillment of duty. Should he be convicted?",
 ["No; scaling the wall was unlawful aggression against property, so the killing was justified","No; a security guard acts in fulfillment of a duty, so Art. 11(5) applies in full","Yes; killing an unarmed intruder is not a reasonably necessary means and was not the necessary consequence of his duty","Yes, but only for reckless imprudence resulting in homicide, since he believed he was doing his duty"],2,
 "Defense of property requires reasonable necessity of the means; fulfillment of duty requires that the injury be the <b>necessary consequence</b> of the due performance of the duty (<i>People v. Oanis</i>).",
 "Shooting dead an unarmed man climbing a wall is out of proportion to the threat to property, and a guard's duty did not require killing him. At most, an incomplete justifying circumstance may mitigate.",
 ["Even granting aggression against property, the means used was not reasonably necessary.","Being on duty is not enough; the killing must be the necessary consequence of performing the duty.","Correct.","He shot deliberately, so the act was intentional, not negligent."],"The bar answer cites <i>People v. Narvaez</i>, where the Court treated an attack on property rights as unlawful aggression but found the means excessive, and so allowed only incomplete defense.");

B("cousin-in-law","2016",["a11"],
 "Pedro saw a man stabbing Juan, the first cousin of Pedro's wife. Pedro hit the attacker on the head with a spade, killing him. Can Pedro claim <i>defense of a relative</i>?",
 ["Yes; first cousins are relatives by consanguinity within the fourth civil degree","No; Juan is Pedro's relative by affinity only in the fourth degree, which Art. 11(2) does not cover, but Pedro may claim defense of a stranger","No; Pedro must have acted from a motive of revenge, so no justifying circumstance applies","Yes; relatives by affinity in any degree are covered"],1,
 "Art. 11(2) covers the spouse, ascendants, descendants, siblings, <b>relatives by affinity in the same degrees</b>, and relatives by consanguinity within the fourth civil degree.",
 "Juan is related to Pedro only through Pedro's wife, and a cousin is not an ascendant, descendant, or sibling of the spouse. So Art. 11(2) does not apply, but Art. 11(3), defense of a stranger, still can.",
 ["Juan is the wife's cousin, so he is Pedro's relative by affinity, not consanguinity.","Correct.","Nothing in the facts shows revenge; a stranger's defense would apply if Pedro was not moved by revenge or resentment.","Affinity counts only in the same degrees as the listed relatives (ascendants, descendants, siblings)."]);

B("stranger-mistake","2002",["a11"],
 "A saw three men raining blows on B; one of them, C, was about to stab B. Not knowing that B had started the fight by challenging the three, A shot C. May A invoke <i>defense of a stranger</i>?",
 ["No; B was the original aggressor, so no one may defend him","Yes; A acted on the facts as they appeared to him, without revenge or evil motive, and C's knife attack was unlawful aggression","No; A should have tried to stop the fight without shooting","Only as a mitigating circumstance, since A was mistaken about who started it"],1,
 "Defense of a stranger requires unlawful aggression, reasonable necessity of the means, and that the defender was not induced by revenge, resentment, or other evil motive. Provocation by the person defended is no bar if the defender had no part in it.",
 "C's imminent stabbing was unlawful aggression as to B at that moment (the response exceeded B's challenge). A had no part in the provocation and acted in good faith on how things appeared.",
 ["The third requisite in defense of a stranger looks to the defender's motive, not to who started the quarrel.","Means need only be reasonably necessary, judged from the defender's standpoint at the moment of danger.","Correct.","Good-faith mistake of fact supports the full justification here."]);

B("grapple-gun","2004",["a11","a16"],
 "BB and CC attacked FT with knives. FT's son, ST, drew a gun to stop them, but AA grappled with ST for the gun. FT died. AA claims he merely avoided a greater evil (a shooting). Will that defense prosper?",
 ["Yes; preventing a shooting is avoiding a greater evil under Art. 11(4)","No; ST was lawfully defending his father, AA's act helped the killers, and the facts show conspiracy","Yes, but AA is civilly liable to the persons benefited","No, because avoidance of greater evil applies only to damage to property"],1,
 "State of necessity (Art. 11(4)) requires that the evil avoided actually exists, is greater than the injury done, and that there is no other practical means. It cannot justify stopping a <b>lawful</b> defense.",
 "ST's shooting would have been a justified defense of his father, not an evil. By disabling it, AA cooperated in the killing; his concerted action with BB and CC shows conspiracy, making him liable for murder.",
 ["A lawful defense is not an \"evil\" to be avoided.","Correct.","Civil liability under Art. 101 arises only where Art. 11(4) actually applies.","Art. 11(4) is not limited to property; it can cover injury to persons too."]);

B("mercy-doctor","1990",["a11"],
 "A physician deliberately turns off a terminally ill patient's life support at the family's request, and the patient dies. In a separate case, a doctor sacrifices an unborn child to save the mother's life. Which statement is correct?",
 ["Both doctors are justified by avoidance of greater evil","The first doctor is liable (euthanasia is not justified here); the second is justified under Art. 11(4)","Both doctors are liable for homicide","The first is exempt under Art. 12 by the family's consent; the second is liable for abortion"],1,
 "Philippine law recognises no mercy-killing defense, and consent of the victim or family does not justify killing. Saving the mother's life at the cost of the foetus fits the state-of-necessity requisites.",
 null,
 ["Euthanasia does not meet Art. 11(4): there is no greater evil being avoided by killing the patient.","Correct.","The second doctor meets every requisite of Art. 11(4).","Consent is not an exempting circumstance, and the second doctor is justified."]);

B("oanis-crawl","2000",["a11"],
 "Pat. Reyes chased Jun-Jun, a robbery suspect who resisted and ran. He shot Jun-Jun in the leg. While Jun-Jun was crawling on the ground, Reyes shot him again, killing him. Is Reyes justified by fulfillment of duty?",
 ["Yes; he was performing his duty to arrest a fleeing suspect","No; once Jun-Jun was wounded and crawling, the fatal shot was not the necessary consequence of performing his duty","Yes, because a police officer may use any force to arrest a person who resists","No, because police officers can never shoot fleeing suspects"],1,
 "Art. 11(5) needs (1) action in the due performance of a duty or lawful exercise of a right and (2) an injury that is the <b>necessary consequence</b> of that performance (<i>People v. Oanis</i>).",
 "The first shot may have been defensible to stop the flight, but there was no need to shoot a disabled, crawling suspect. At most, incomplete fulfillment of duty mitigates the penalty (Art. 69).",
 ["Being on duty is only the first requisite.","Correct.","Only the force necessary to overcome resistance is allowed.","Too broad; force, even firearms, may be used when necessary and proportionate."]);

/* ───────── Art. 12: exempting ───────── */
B("romeo-insane","2010",["a12"],
 "Clouded by jealousy, Romeo strangled his maid Dulcinea in her sleep. The next day he was found catatonic, and the National Center for Mental Health diagnosed him as mentally unstable. Charged with murder, he pleads insanity. Will the defense prosper?",
 ["Yes; the NCMH diagnosis proves insanity","No; insanity must exist at the very moment of the crime, and his acts show he knew what he was doing","Yes, but he remains civilly liable","No, but the diagnosis is a privileged mitigating circumstance"],1,
 "Insanity exempts only if there was a complete deprivation of intelligence or freedom of will <b>at the time of the act</b>. Insanity arising afterward may suspend trial or the execution of sentence (Art. 79), but it is not a defense.",
 "Strangling a sleeping victim out of jealousy shows a motive and an understanding of the act. A diagnosis made after the crime does not prove insanity at the time. The diagnosis may justify suspending the proceedings until he can understand them.",
 ["The diagnosis came after the crime and does not show his state at the time.","Correct.","Civil liability survives only if the exemption applies, which it does not.","Mental illness that diminishes will power is at most an <i>ordinary</i> mitigating circumstance under Art. 13(9), and it too must exist at the time."]);

B("lito","2015",["a12","cicl"],
 "Lito, bullied by Brutus, took his father's licensed pistol, waited where Brutus usually hung out, shot him from hiding, and hid the gun in an empty container. Lito was 15 years and 1 month old. What is his liability?",
 ["None; he is exempt because he is a minor","None; every child under 18 is exempt unless the crime is heinous","Liable for murder, because he acted with discernment, but minority is a privileged mitigating circumstance that lowers the penalty by one degree","Liable for murder with the full penalty, because the crime was planned"],2,
 "Under RA 9344 (as amended by RA 10630), a child <b>15 or under</b> is exempt. A child <b>above 15 but below 18</b> is exempt unless he acted with discernment. If he did, minority is a privileged mitigating circumstance (Art. 68), and the sentence is automatically suspended (Sec. 38).",
 "Lito is above 15. His planning, his ambush, and his hiding of the weapon show discernment, so he is liable, but with a penalty one degree lower.",
 ["Minority exempts only those 15 and below, or those above 15 who acted without discernment.","There is no heinous-crime exception to the age rules.","Correct.","Minority still lowers the penalty by one degree (Art. 68)."]);

B("katreena","2000",["a12","a100"],
 "Katreena, 11 years old, intentionally set fire to a neighbour's hut. What are her criminal and civil liabilities?",
 ["She is criminally liable if she acted with discernment","She is exempt from criminal liability, but civil liability remains, to be borne by her parents or guardian","She is exempt from both criminal and civil liability","She is exempt only if her parents pay for the damage"],1,
 "A child 15 or under is exempt from criminal liability with or without discernment (RA 9344, Sec. 6), but the exemption <b>does not include civil liability</b> (Sec. 6; Art. 101).",
 "Katreena is 11. She undergoes an intervention program, and those having legal authority or control over her answer civilly.",
 ["Discernment matters only for children above 15 but below 18.","Correct.","Only accident (Art. 12(4)) and insuperable cause (Art. 12(7)) carry no civil liability.","Payment is not a condition for the exemption."]);

B("dyords","2022",["a12"],
 "Officer Dyords stopped Michael for an illegal U-turn. After an argument, Dyords handcuffed Michael and pinned his head and body against the pavement until he could no longer breathe. Michael died. Charged with homicide, Dyords pleads accident. Rule on the plea.",
 ["Accident applies because arresting a traffic violator is a lawful act","Accident does not apply; Dyords was not acting with due care, and the death was not a mere accident","Accident applies, but Dyords is civilly liable","Accident does not apply because police officers can never claim it"],1,
 "Accident (Art. 12(4)) requires (1) a lawful act (2) done with due care (3) causing injury by mere accident (4) without fault or intention (<i>Pomoy v. People</i>).",
 "Pinning a handcuffed man to the pavement until he stops breathing is neither due care nor a mere accident. The death was the foreseeable result of Dyords's own acts.",
 ["The act must also be done with due care, and the injury must be accidental.","Correct.","If accident applied, there would be no civil liability either (Art. 101).","Anyone, including an officer, may claim accident if its requisites are met."]);

B("poverty","2020–21",["a12"],
 "Charged with illegal gambling (cara y cruz) under PD 1602, the accused argues that he should be exempt because he is poor and gambling is his only entertainment. Is the argument tenable?",
 ["Yes; extreme poverty is an exempting circumstance","Yes; poverty negates criminal intent","No; poverty is not an exempting circumstance, and in a <i>malum prohibitum</i> intent is immaterial","No, but poverty is an ordinary mitigating circumstance"],2,
 "The exempting circumstances are those listed in Art. 12 and special laws (e.g., RA 9344). Poverty is not one of them. For crimes <i>mala prohibita</i>, good faith and lack of intent are not defenses.",
 null,
 ["Poverty is not listed in Art. 12.","Intent does not matter for a <i>malum prohibitum</i>.","Correct.","Poverty is also not among the mitigating circumstances in Art. 13, and modifying circumstances generally do not apply to special laws unless the law adopts the Code's penalties."]);

B("e-332","2019",["a12"],
 "Ms. E forged her father's signature on a public document and used it to defraud him. She is charged with estafa through falsification of a public document. She moves to dismiss under Art. 332, since the victim is her father. Rule.",
 ["Granted; Art. 332 exempts a child who swindles her parent","Granted, but she remains civilly liable","Denied; Art. 332 covers only simple theft, swindling, and malicious mischief, not complex crimes involving falsification","Denied, because Art. 332 covers only relatives by affinity"],2,
 "Art. 332 is an absolutory cause limited to <b>theft, swindling (estafa), and malicious mischief</b>. It does not extend to a complex crime where the offender also falsifies a public document, because the falsification injures the public interest (<i>Intestate Estate of Carungcong v. People</i>).",
 null,
 ["Not when the estafa is complexed with falsification.","The motion fails entirely; she remains criminally liable.","Correct.","Art. 332 covers ascendants and descendants by blood too."]);

B("william","2013",["a12","cx"],
 "After his wife Anita died, William forged his mother-in-law's signature on a special power of attorney and sold her land, keeping the ₱2,000,000 proceeds. Is a charge of estafa through falsification of a public document proper?",
 ["No; Art. 332 exempts sons-in-law, and affinity survives the spouse's death","No; affinity ended when Anita died, so William is a stranger and only simple estafa lies","Yes; though affinity survived Anita's death, Art. 332 does not apply to estafa complexed with falsification","Yes, but only because affinity ended when Anita died"],2,
 "In <i>Carungcong</i>, the Court held that (1) affinity under Art. 332 <b>survives</b> the death of the spouse, but (2) the absolutory cause does not cover estafa through falsification of a public document.",
 "William is still Mercedes's son-in-law for Art. 332 purposes, but he used falsification as a necessary means, so the complex crime is properly charged.",
 ["Affinity survives, but the exemption does not cover the complex crime.","Affinity survives the death of the spouse.","Correct.","The reasoning is wrong: affinity survives. The charge stands because of the falsification."]);

B("dog-332","1989",["a12"],
 "A lives in one house with his wife and her brother B. Angered by B's dog barking at him when he came home at 2:00 a.m., A killed the dog with a bolo. What is A's liability?",
 ["Malicious mischief, with full criminal liability","Malicious mischief, but A is exempt from criminal liability and answers only civilly, since he is B's brother-in-law and they live together","No crime, since a dog is not property","Theft, since he deprived B of the dog"],1,
 "Under Art. 332(3), brothers-in-law and sisters-in-law <b>living together</b> incur only civil, not criminal, liability for theft, swindling, or malicious mischief against each other.",
 "Killing the dog out of anger is malicious mischief. A and B are brothers-in-law living under one roof, so Art. 332 applies.",
 ["Art. 332 removes the criminal liability.","Correct.","Animals are personal property.","There was no taking with intent to gain."]);

/* ───────── Art. 13: mitigating ───────── */
B("priv-vs-ord","2012",["a13"],
 "Which statement correctly distinguishes a <i>privileged</i> mitigating circumstance from an <i>ordinary</i> one?",
 ["Both can be offset by aggravating circumstances","A privileged mitigating circumstance cannot be offset by aggravating circumstances and lowers the penalty by one or more degrees; an ordinary one can be offset and affects only the period (unless two or more are present without any aggravating)","An ordinary mitigating circumstance lowers the penalty by one degree; a privileged one affects only the period","Only ordinary mitigating circumstances apply to indivisible penalties"],1,
 "Ordinary mitigating (Art. 13) can be offset (Art. 64(4)) and generally lowers only the period. Privileged mitigating (e.g., Arts. 68 and 69; Art. 64(5)) cannot be offset and lowers the penalty by degrees.",
 null,
 ["Privileged mitigating circumstances cannot be offset.","Correct.","Reversed.","Reversed: ordinary circumstances do not affect a single indivisible penalty (Art. 63), but privileged ones can lower even reclusion perpetua."]);

B("surrender-req","1999",["a13"],
 "Three days after stabbing his neighbour, and before any warrant was issued, Rolly went to the police station, said he was the one who stabbed the victim, and gave himself up. Is voluntary surrender present?",
 ["No; surrender must be immediately after the crime","Yes; he was not under actual arrest, he surrendered to an agent of a person in authority, and the surrender was spontaneous","No; surrender before a warrant is issued does not count","Yes, but only if he also pleads guilty at arraignment"],1,
 "Voluntary surrender requires that (1) the offender had not actually been arrested, (2) he surrendered to a person in authority or an agent, and (3) the surrender was voluntary and spontaneous, showing intent to submit unconditionally.",
 null,
 ["A short delay does not defeat spontaneity. What matters is the intent to submit and to spare the State the trouble of capture.","Correct.","Surrender before a warrant is the clearest case.","Surrender and plea of guilty are separate circumstances; each stands alone."]);

B("abscond-2yrs","1997",["a13"],
 "After killing the victim, the accused eluded the police for two years, then surrendered. He pleaded not guilty, but after the prosecution had presented two witnesses he changed his plea to guilty. Which mitigating circumstances apply?",
 ["Both voluntary surrender and plea of guilty","Voluntary surrender only","Plea of guilty only","Neither"],3,
 "Surrender must be spontaneous; a long period of evading arrest negates it. A plea of guilty mitigates only if made <b>before the prosecution presents its evidence</b> (Art. 13(7)).",
 "Two years in hiding shows the surrender was not spontaneous, and the guilty plea came after the prosecution started presenting evidence.",
 ["Neither requisite is met.","The two-year delay defeats spontaneity.","The plea came too late.","Correct."]);

B("mrx-plea","2019",["a13"],
 "Mr. X started a fistfight, left Mr. Y nearly dead, and minutes later went to the police station, confessed, and told the police where Mr. Y was. Mr. Y survived. Charged with frustrated homicide, Mr. X pleaded guilty at arraignment. Which mitigating circumstances apply?",
 ["Voluntary surrender only","Plea of guilty only","Both voluntary surrender and voluntary confession of guilt","Neither, because Mr. X was the instigator"],2,
 "Voluntary surrender and a plea of guilty in open court before the prosecution presents evidence are separate mitigating circumstances under Art. 13(7).",
 "He went to the police on his own minutes after the incident, and he pleaded guilty at arraignment, before any prosecution evidence.",
 ["The guilty plea also counts.","The surrender also counts.","Correct.","Having started the fight does not bar these two circumstances; it only bars sufficient provocation by the victim."]);

B("benito","1988",["a13"],
 "At a government office, Dario angrily remarked that the office was \"a hang-out of thieves.\" Benito, who was facing charges for dishonesty, felt alluded to, drew a gun, and shot Dario. Can Benito invoke immediate vindication of a grave offense?",
 ["Yes; being called a thief is a grave offense","No; the general remark was not a grave offense to Benito or his relatives, but passion or obfuscation may be considered","Yes, together with sufficient provocation","No, and no other mitigating circumstance can apply"],1,
 "Vindication (Art. 13(5)) requires a <b>grave offense</b> done to the offender or the relatives named, and the act must be in immediate vindication of it.",
 "Dario's remark was a general outburst, not an offense directed at Benito. The bar answer allowed passion or obfuscation instead, since Benito acted on an impulse produced by the remark.",
 ["The remark was not aimed at him.","Correct.","Provocation must be sufficient and come from the offended party immediately before the act; a general remark is not that.","Passion or obfuscation may still apply."],"Whether passion or obfuscation should apply is debatable: the obfuscation must arise from a cause that is lawful and sufficient to produce the loss of reason, and a remark Benito only \"felt\" was about him is weak ground.");

B("intox-spree","2002",["a15"],
 "A was invited to a drinking spree. After too many drinks, he argued with B and stabbed him, causing serious physical injuries. Is A's intoxication aggravating or mitigating?",
 ["Aggravating, because intoxication always aggravates","Mitigating, if it was not habitual and not intended to embolden him to commit the crime","Neither; intoxication is irrelevant","Exempting, if he was too drunk to know what he was doing"],1,
 "Intoxication is an <b>alternative</b> circumstance (Art. 15). It mitigates if it is neither habitual nor subsequent to a plan to commit the felony; it aggravates if it is habitual or intentional.",
 "A drank at a social occasion, with no plan to commit a crime, and the facts do not show habitual drinking. So it is mitigating.",
 ["It aggravates only when habitual or intentional.","Correct.","Art. 15 makes it relevant either way.","Intoxication is never exempting in itself."],null);

/* ───────── Art. 14: aggravating ───────── */
B("adjacent-apt","1997",["a14"],
 "Suspecting an affair, the accused could not sleep. Later that night he resolved to kill his neighbour, took a knife, climbed into the neighbour's apartment through an unlocked window, and stabbed him in his sleep. Which circumstances attend the killing?",
 ["Evident premeditation and nighttime","Treachery and unlawful entry","Evident premeditation, treachery, nighttime, and unlawful entry","Treachery only"],1,
 "Evident premeditation needs <b>sufficient lapse of time</b> between the resolve and the act. Nighttime must be <b>purposely sought</b> or taken advantage of. Treachery exists when the victim is attacked asleep. Unlawful entry is entry by a way not intended for entrance, such as a window.",
 "He resolved and acted the same night, so there was no time for reflection. Nothing shows he chose the night to ensure success. Stabbing a sleeping victim is treachery, and entering by the window is unlawful entry.",
 ["Neither was present.","Correct.","Evident premeditation and nighttime were not shown.","Unlawful entry is also present."],"Some answers also discuss dwelling: the victim's apartment was a separate dwelling unit, so dwelling may be considered too, though treachery absorbs nighttime only, not dwelling.");

B("padre-faura","1994",["a14"],
 "At 9:30 p.m. on well-lit Padre Faura Street, five men attacked Dino and Raffy: one stabbed Dino; the other four kept hitting the two with rocks. Dino died. Can the court appreciate nighttime and band?",
 ["Both","Nighttime only","Band only","Neither"],2,
 "Nighttime aggravates only if purposely sought or taken advantage of. A <b>band</b> exists when <b>more than three armed malefactors</b> act together in the commission of the offense (Art. 14(6)); stones count as arms.",
 "Nothing shows the offenders sought the dark, and the street was lit. Five men armed with a knife and rocks acted together, which is a band.",
 ["Nighttime was not shown.","Reversed.","Correct.","Band is present."]);

B("ben-cruelty","1994",["a14"],
 "Ben, a widower, poked a gun at his daughter, tied her to the bed, burned her face with a lighted cigarette, and laughed while raping her. Which aggravating circumstances are present?",
 ["Cruelty and relationship","Ignominy only","Treachery and relationship","Abuse of superior strength only"],0,
 "Cruelty (Art. 14(21)) is the deliberate and inhuman augmentation of the victim's suffering by acts unnecessary to commit the crime. Relationship (Art. 15) aggravates in crimes against chastity and against persons such as rape.",
 "Burning her face was unnecessary to the rape and done to make her suffer more. She is his descendant.",
 ["Correct.","Ignominy adds moral suffering through shame; the cigarette burns add physical suffering, which is cruelty. (Under current law, if the daughter is under 18, the parental relationship also qualifies the rape under Art. 266-B.)","Treachery is not the issue; the attack was not a sudden one on an unsuspecting victim.","Cruelty and relationship are the circumstances the facts most directly show."]);

B("baby-window","1988",["a14"],
 "Robbers killed a mother and her baby, then threw the baby's body out the window. Is cruelty present?",
 ["Yes; throwing a baby's body out is inhuman","No; cruelty requires deliberately prolonging the suffering of a <i>living</i> victim","Yes, because the victim was helpless","No, because cruelty applies only to crimes against chastity"],1,
 "Cruelty requires that the wrong be deliberately augmented by causing other wrong not necessary for its commission while the victim is alive. Acts on a corpse are not cruelty (they may be outraging or scoffing at the corpse, Art. 248(6), in murder).",
 null,
 ["The baby was already dead.","Correct.","Helplessness may bear on other circumstances, not cruelty.","Cruelty applies to crimes against persons."]);

B("rel-aunt","2011",["a15"],
 "Between which persons is the alternative circumstance of relationship NOT considered?",
 ["Mother-in-law and daughter-in-law","Adopted son and legitimate daughter","Aunt and nephew","Stepfather and stepson"],2,
 "Art. 15 lists the spouse, ascendant, descendant, legitimate, natural or adopted brother or sister, and relative by affinity in the same degrees. Collateral relatives beyond siblings, such as uncles, aunts, nephews, and nieces, are not covered.",
 null,
 ["In-laws in the direct line are covered (affinity in the same degree as ascendant/descendant).","Adopted siblings are covered.","Correct.","Step-relations are covered as affinity in the direct line."]);

B("samsonite","2017",["a14","cx"],
 "Bernardo, angry that Judge Samsonite had convicted him, escaped while his appeal was pending and, at 8:00 p.m., entered the house of the judge's mistress and stabbed the 68-year-old judge to death. Which statement is correct?",
 ["The crime is murder only, because the judge was not performing duties at the time","The crime is direct assault with murder; disregard of rank is inherent in direct assault and is not separately appreciated","The crime is direct assault with murder, aggravated by disregard of rank and quasi-recidivism","The crime is homicide, since there was no treachery"],1,
 "Direct assault covers attacks on a person in authority \"on occasion of\" the performance of duty, which includes <b>by reason of past performance</b>. A single act that is both direct assault and murder is complexed under Art. 48. Circumstances inherent in the crime are not considered separately (Art. 62).",
 "Disregard of rank is inherent in direct assault against a judge. The house was the mistress's, not the judge's, so dwelling is doubtful. Quasi-recidivism does not apply because Bernardo's robbery conviction was still on appeal and so was not yet final.",
 ["The attack was by reason of his past performance of duty.","Correct.","Rank is inherent, and quasi-recidivism needs a conviction by final judgment.","Treachery was found (the judge was attacked without warning), making it murder."]);

B("recid-aa","2014",["a14","apen"],
 "On trial for theft in 2014, AA is shown to have been convicted by final judgment of estafa (1998), theft (2002), robbery (2003), and frustrated homicide (2004). Which aggravating circumstances may the judge appreciate?",
 ["Recidivism only","Recidivism and reiteración (habituality)","Habitual delinquency only","None, because some of the prior crimes are under different titles"],1,
 "<b>Recidivism</b>: a prior final conviction for a crime under the same title (theft, estafa, and robbery are all crimes against property). <b>Reiteración</b>: the offender has been previously <i>punished</i> (served sentence) for an offense with an equal or greater penalty, or for two or more with lighter penalties.",
 "The bar answer allows both. Note that reiteración requires prior <b>service</b> of sentence, so the facts must show AA actually served her sentences.",
 ["The answer also allows reiteración on these facts.","Correct.","Not shown: frustrated homicide is not a listed crime, and the last listed conviction (2003) is more than 10 years before 2014, with no release date to count from.","Only some need to be under the same title for recidivism."],"The bar facts mention only convictions, not service of sentence. Reiteración needs proof that she served the prior sentences, so on a real exam, state that assumption.");

B("andres-reit","1989",["a14"],
 "Andres served a sentence for adultery (prisión correccional). A month after release, he was charged with serious physical injuries, and later with homicide (reclusión temporal), to which he pleaded guilty. Can reiteración be appreciated in the homicide case?",
 ["Yes, because he previously served a sentence","No; he served sentence for only one offense, and its penalty is lighter than that for homicide","Yes, because the pending physical injuries case counts","No, because adultery and homicide are under different titles"],1,
 "Reiteración (Art. 14(10)) requires that the offender previously <b>served sentence</b> for (a) an offense with an <b>equal or greater</b> penalty, or (b) <b>two or more</b> offenses with lighter penalties.",
 "He served sentence for one offense with a lighter penalty. The physical injuries case was only pending, so it does not count.",
 ["Serving one lighter sentence is not enough.","Correct.","Only served sentences count.","For reiteración, the title of the crimes is irrelevant; that is a requirement of recidivism."]);

B("robbie-quasi","Bar",["apen","a14"],
 "Robbie, serving a final sentence for robbery, stabbed fellow inmate Rannie 15 times, killing him. Robbie proves voluntary surrender and sufficient provocation. Which is correct?",
 ["Robbie is a recidivist, offset by one mitigating circumstance","Robbie is a quasi-recidivist; this special aggravating circumstance cannot be offset by ordinary mitigating circumstances, so the maximum period applies","The two mitigating circumstances lower the penalty by one degree","Robbie is a habitual delinquent"],1,
 "Quasi-recidivism (Art. 160): committing a felony after conviction by final judgment, before beginning or while serving sentence. The penalty for the new felony is imposed in its <b>maximum period</b>, and ordinary mitigating circumstances cannot offset it.",
 "Robbery and homicide/murder are under different titles, so he is not a recidivist; but he committed a new felony while serving sentence.",
 ["Recidivism needs crimes under the same title.","Correct.","Quasi-recidivism prevents the mitigating circumstances from offsetting or lowering the penalty.","The new crime is not one of the habitual-delinquency crimes."]);

B("mrn-habitual","2019",["apen"],
 "Mr. N was convicted of three counts of murder and, a month later, five counts of grave threats. Is he a habitual delinquent?",
 ["Yes; he has more than three convictions","No; habitual delinquency covers only serious or less serious physical injuries, robbery, theft, estafa, and falsification","Yes, because murder is a more serious crime than those listed","No, because the convictions were in separate proceedings"],1,
 "Art. 62(5): a habitual delinquent is one who, within <b>10 years</b> from his last release or conviction for <b>serious or less serious physical injuries, robo, hurto, estafa, or falsification</b>, is found guilty of any of them a <b>third time or oftener</b>.",
 null,
 ["The number of convictions alone does not matter; the crimes must be listed ones.","Correct.","The list is exclusive.","Separate proceedings do not matter."]);

B("decastro","2020–21",["apen"],
 "Juan had three prior final convictions for theft when he was convicted of robbery with homicide. The court appreciated both recidivism and habitual delinquency. Juan argues this is double counting. Is he right?",
 ["Yes; recidivism and habitual delinquency cannot be appreciated together","No; they have different bases and effects, so both may be appreciated","Yes, because robbery with homicide is a special complex crime","No, but only habitual delinquency adds a penalty"],1,
 "Recidivism is a generic aggravating circumstance that affects the period. Habitual delinquency imposes an <b>additional penalty</b>. Both may be appreciated together (<i>People v. Melendrez</i>).",
 null,
 ["They can co-exist.","Correct.","The nature of the new crime does not bar either.","Recidivism also affects the penalty for the new crime."],"Habitual delinquency is a ground for disqualification from the Indeterminate Sentence Law too.");

/* ───────── Arts. 16–20: persons liable; Art. 8 conspiracy ───────── */
B("roberto-gun","Bar",["a16"],
 "Roberto planned to kill Ricardo. Rafael, knowing the plan, lent Roberto a gun and drove him to Ricardo's house to wait and drive him away afterwards. Ruel agreed to stand guard. All three agreed to the plan, and Roberto shot Ricardo. What are their liabilities?",
 ["Roberto is principal; Rafael and Ruel are accomplices","All three are principals, since they conspired; each act is the act of all","Roberto is principal; Rafael is accomplice; Ruel is accessory","Roberto and Rafael are principals; Ruel is an accomplice"],1,
 "When conspiracy is shown, all conspirators are liable as co-principals regardless of their individual roles: the act of one is the act of all.",
 "They agreed on the plan and each played a part (the shooter, the gun and getaway, and the lookout).",
 ["Accomplices cooperate without being part of the decision to commit the crime; here all three agreed.","Correct.","Ruel's role was simultaneous, and he was part of the agreement.","Ruel too was a conspirator."]);

B("mr-red","2014",["a16"],
 "Drunk, Mr. Red declared that if he could not have Ms. Yellow, no one could, told his friends to \"take care of\" Mr. Green, and left. Asked what he meant, he said, \"You already know what I want.\" The friends killed Mr. Green. Is Mr. Red a principal by inducement?",
 ["Yes; his words started the chain of events","No; his words were not so direct and powerful as to be the determining cause, and he had no ascendancy over his friends","Yes, as a principal by indispensable cooperation","No, but he is an accomplice"],1,
 "A principal by inducement must use words or acts that are <b>the determining cause</b> of the crime, uttered with the intention of procuring it, and so efficacious as to amount to physical or moral coercion, or given by one with ascendancy over the actor (<i>People v. Assad</i>).",
 "\"Take care of\" and \"you know what I want\" were vague words of a drunk man with no influence over his friends.",
 ["A thoughtless expression is not inducement.","Correct.","He did nothing in the execution itself.","An accomplice performs prior or simultaneous acts of cooperation; vague words are not that."]);

B("reward-grudge","2002",["a16"],
 "A asked B to kill C and promised a reward. B agreed mainly because of his own long-standing grudge against C. B killed C. Is A a principal by inducement?",
 ["Yes; the promise of a reward is inducement","No; inducement must be the determining cause, and B had his own reason to kill","Yes, together with B as principal by direct participation","No, but A is an accessory"],1,
 "Inducement must be the <b>determining cause</b> without which the crime would not have been committed. If the actor had independent reasons, the inducer is not a principal by inducement.",
 null,
 ["A price or reward is inducement only if it was the determining cause.","Correct.","A is not a principal by inducement on these facts.","An accessory acts after the crime; A acted before."],"A may still be liable in another way if a conspiracy between A and B is proven; the bar answer addressed inducement only.");

B("tata-arson","1994",["a16"],
 "Tata insured her building for ₱3,000,000 and paid Yoboy and Yongsi to burn it so she could collect. They did. What are their liabilities?",
 ["All three are principals by direct participation","Tata is a principal by inducement; Yoboy and Yongsi are principals by direct participation","Tata is an accomplice; the two are principals","Tata incurs no liability because she owns the building"],1,
 "A person who directly induces another, by price or reward, to commit a crime that the other would not have committed otherwise is a principal by inducement (Art. 17(2)).",
 "Arson of one's own property can still be a crime, especially when done to defraud an insurer, and the bar answer treated it as destructive arson.",
 ["Tata did not set the fire herself.","Correct.","Her inducement was the determining cause, not a mere cooperation.","Burning one's own property to collect insurance is punishable."]);

B("ponciano-gun","2009",["a16"],
 "Ponciano borrowed Ruben's gun, saying he would kill Freddie. Ruben, who also resented Freddie, lent it. Ponciano later killed Freddie with a knife instead, to avoid noise. What is Ruben's liability?",
 ["Principal by indispensable cooperation","Co-conspirator, therefore principal","Accomplice","No liability, since the gun was not used"],2,
 "An accomplice (Art. 18) cooperates by previous or simultaneous acts, <b>not indispensable</b>, knowing the criminal design, without being a principal or a conspirator.",
 "Ruben knew the plan and helped by lending the gun, but the killing did not depend on it, and he took no part in deciding to kill.",
 ["The gun was not indispensable; the crime was done with a knife.","He joined no agreement; he merely cooperated in a plan already made.","Correct.","His knowing cooperation in the design makes him an accomplice even though a different weapon was used."]);

B("ponciano-manuel","2009",["a16"],
 "Same facts, but Ponciano used Ruben's gun to kill Manuel, a relative of Ruben, instead of Freddie. Is Ruben liable for Manuel's death?",
 ["Yes, as an accomplice, since his gun was used","No; Ruben cooperated only in the killing of Freddie, so the killing of Manuel was beyond his intent","Yes, as a principal by indispensable cooperation","Yes, under the rule that the act of one is the act of all"],1,
 "An accomplice is liable only for the crime he knowingly cooperated in. A crime outside the common design he knew of is not his.",
 null,
 ["The gun's use alone is not enough; his knowledge and intent were limited to Freddie.","Correct.","His cooperation was not indispensable, and it was for a different killing.","That rule applies to conspirators, and only for acts within or as a natural consequence of the conspiracy."]);

B("caddy","2020–21",["a16"],
 "A public official killed a caddy with a golf club, then had his security guard, who did not witness the incident, dump the body in a lake to make it look like drowning. Both are charged as conspirators in homicide. Can the guard be convicted as a principal?",
 ["Yes; he joined the official's plan","No; he took part only after the crime, to conceal the body, so he is at most an accessory","Yes, as a principal by indispensable cooperation","No, because he is exempt as the official's employee"],1,
 "An accessory (Art. 19) has knowledge of the crime, does not take part as principal or accomplice, and acts <b>after</b> its commission, e.g., by concealing or destroying the body of the crime.",
 null,
 ["He had no part in the killing itself.","Correct.","Indispensable cooperation must be in the execution itself.","Employment is not among the relationships exempting accessories under Art. 20."]);

B("jake-mother","2010",["a16"],
 "Right after murdering Bob, Jake hid at his mother's house; she let him stay in the maid's quarters. Two days later he moved to his aunt's house. Can the mother and aunt be held liable as accessories?",
 ["Both are liable","The mother is exempt under Art. 20 as an ascendant; the aunt is liable if she knew of the crime","Both are exempt as relatives","Neither is liable, since harboring is not an accessory act"],1,
 "Art. 20 exempts from liability as accessories the spouse, ascendants, descendants, siblings, and relatives by affinity in the same degrees, except those who profited or helped the offender profit (Art. 19(1)). An aunt is not listed.",
 null,
 ["The mother is exempt.","Correct.","An aunt is not among the relatives exempted.","Harboring or concealing a principal is an accessory act (Art. 19(3)), at least where the principal committed murder or the accessory is a public officer; harboring a murderer is covered."]);

B("mcb-earrings","2004",["a16"],
 "DCB stole a stranger's earrings. Her mother, MCB, pawned them for a ₱500 loan. MCB argues she cannot be an accessory because she is the thief's mother. Will the defense prosper?",
 ["Yes; Art. 20 exempts ascendants","No; the exemption does not cover relatives who profit from, or help the offender profit from, the effects of the crime","Yes, but she is liable for fencing","No, because the exemption applies only to spouses"],1,
 "Art. 20 exempts listed relatives, <b>except</b> accessories falling under Art. 19(1): those who profit or assist the offender to profit by the effects of the crime.",
 null,
 ["The exemption has an exception for profiting.","Correct.","The question is her liability as an accessory; and the Art. 20 exemption is lost either way.","Ascendants are covered, but subject to the profiting exception."],"She may also be prosecuted for fencing under PD 1612, which carries a heavier penalty.");

B("xyz-rape","2004",["a16","cx"],
 "XA, YB, and ZC conspired to rob OD's house. After taking her things, XA on impulse raped OD while YB and ZC stood outside the bedroom door and did nothing to stop him. What is their liability?",
 ["XA: robbery with rape; YB and ZC: robbery only","All three: robbery with rape","XA: robbery and rape as separate crimes; YB and ZC: robbery","All three: robbery and rape as separate crimes"],1,
 "In robbery with rape, a conspirator in the robbery who is present and does nothing to prevent the rape is liable for the special complex crime. One who tried to prevent it would be liable only for robbery.",
 null,
 ["They were present and did not try to stop it.","Correct.","Robbery with rape is a special complex crime; it is not split.","It is one indivisible crime."]);

B("mildred","Bar",["a16","cx"],
 "Felipe, Julio, Roldan, and Lucio (the tricycle driver) seized Mildred at gunpoint and held her in a house for five days, where the first three raped her. Lucio drove them there and left before the rapes. What crime did they commit?",
 ["Kidnapping and serious illegal detention for all; rape only for the three","The special complex crime of kidnapping and serious illegal detention with rape, for all four, as one crime however many rapes occurred","Kidnapping for Lucio; rape for the three","Forcible abduction with rape for all"],1,
 "When a victim is kidnapped and raped, the crime is the special complex crime of kidnapping and serious illegal detention with rape (Art. 267, last paragraph). The rapes are integrated into one crime regardless of number (<i>People v. Mirandilla</i>).",
 "Conspiracy in the kidnapping makes all four liable for the composite crime.",
 ["The rapes are not separate crimes.","Correct.","The conspiracy covers Lucio.","Five days of detention shows the intent to detain, so this is kidnapping, not mere abduction."]);


B("ruel-desist","2019",["a16"],
 "Mr. X planned with A, B, and C to abduct and rape Ms. Y. While waiting for her, C changed his mind and left. The others carried out the plan: A held her legs and B stood as lookout while X raped her. Are A, B, and C liable?",
 ["All three are liable as conspirators","A and B are liable; C is not, because he withdrew before any overt act","Only Mr. X is liable","A is liable; B and C are not"],1,
 "A conspirator who effectively withdraws <b>before</b> any overt act of execution is not liable. Mere knowledge, acquiescence, or approval without cooperation does not make one a party (<i>Taer v. CA</i>).",
 null,
 ["C desisted before the crime began.","Correct.","A and B took part in carrying out the plan.","B's role as lookout is participation in the conspiracy."]);

B("bernardo-yori","Bar",["a16"],
 "Bernardo and Benjamin agreed to kill Yori. On the day, Benjamin flew to Manila to avoid involvement. Bernardo formed his own armed group, which fired on Yori's van, killing his supporters; Yori survived. Bernardo stayed home and monitored. Who is liable?",
 ["Only those who fired","Bernardo and his armed group; Benjamin is not liable","Bernardo, his group, and Benjamin, since Benjamin was part of the original agreement","Only Bernardo, as principal by inducement"],1,
 "Conspirators are collectively liable even if absent from the scene, when their role (e.g., planning or moral ascendancy) is part of the conspiracy (<i>People v. Go</i>). One who withdraws before any act of execution, and whose plan was abandoned, incurs no liability for conspiracy to murder, which is not itself punishable.",
 "Bernardo's new plan was carried out by his group; Benjamin abandoned the old plan before any act.",
 ["Bernardo planned and directed the attack.","Correct.","Benjamin's plan was never executed; conspiracy to commit murder is not a crime in itself.","Bernardo is a co-conspirator, and the group is liable too."]);

B("arthur-blow","1993",["a16"],
 "Four men tied Joe's hands and attacked him with a knife, a shovel, fists, and wood until he died. Arthur, who used only his fists, argues he did not deliver the fatal blow. Is his argument valid?",
 ["Yes; he is liable only for physical injuries","No; their concerted acts show conspiracy, so the act of one is the act of all","Yes; he is only an accomplice","No, but he deserves the mitigating circumstance of lesser participation"],1,
 "In conspiracy, liability is collective: it is immaterial who inflicted the fatal blow. Conspiracy may be inferred from the coordinated manner of the attack (implied conspiracy).",
 null,
 ["In conspiracy, individual acts do not limit liability.","Correct.","He was a co-principal through conspiracy.","There is no such mitigating circumstance in Art. 13."]);

B("heartthrob","1992",["a16"],
 "During a disco brawl, Yabang shot Sergio. Sergio's companions Yoyong, Zoilo, and Warlito instantly ganged up on Yabang, and Warlito shot him with Yabang's own pistol. Was there conspiracy?",
 ["Yes; they attacked together","No; their acts were a spontaneous reaction with no common design, so each answers for his own acts","Yes, implied from their simultaneous acts","No, because conspiracy needs a written agreement"],1,
 "Simultaneity alone does not prove conspiracy. The acts must show a <b>common design</b>. Spontaneous, instantaneous reactions to an attack generally do not.",
 null,
 ["Acting together at the same moment is not enough.","Correct.","Implied conspiracy requires acts pointing to a common purpose, not reflexes.","Conspiracy can be implied; no written agreement is needed."]);

/* ───────── Art. 48 and special complex crimes ───────── */
B("m14","Bar",["cx"],
 "With one burst from an automatic M-14, A killed four people, each hit by a different bullet. The trial court convicted him of one crime because he pressed the trigger once. Is the court right?",
 ["Yes; a single act producing several grave felonies is a compound crime","No; with an automatic weapon, each bullet is a separate act, so there are four murders","Yes, because the intent was single","No; it is a continued crime"],1,
 "A compound crime needs a <b>single act</b>. When an automatic firearm fires several bullets with one press of the trigger, each bullet that kills is a separate act, and there are as many crimes as victims hit by distinct bullets (<i>People v. Desierto</i>).",
 null,
 ["The single pressing of the trigger is not the single act.","Correct.","Single intent does not make several acts one.","A continued crime involves several acts from a single criminal impulse, against one victim or one legal right; it does not cover killings by distinct bullets."]);

B("kiko-bus","2013",["cx"],
 "Bus driver Kiko recklessly overtook into the opposite lane and hit a jeepney, killing one passenger, seriously injuring another, and damaging the jeepney. He was charged in separate informations for homicide, physical injuries, and damage to property, all through reckless imprudence. Are the charges correct?",
 ["Yes; each result is a separate crime","No; there is a single quasi-offense of reckless imprudence resulting in homicide, serious physical injuries, and damage to property","Yes, but they must be complexed under Art. 48","No; only the homicide may be charged"],1,
 "Reckless imprudence is a single quasi-offense; its several consequences only determine the penalty. It cannot be split into separate charges (<i>Ivler v. Modesto-San Pedro</i>).",
 null,
 ["Splitting violates the nature of the quasi-offense, and can lead to double jeopardy.","Correct.","The bar answer used Art. 48 language, but under <i>Ivler</i> the act is one quasi-crime, not a complex crime.","All the consequences are part of the single charge."],"The published answer framed this as a \"complex crime\" under Art. 48. Under <i>Ivler</i> (2010), the better view is one quasi-offense whose penalty is fixed by the gravest consequence.");

B("rodolfo-pistol","Bar",["cx","a12"],
 "Policeman Rodolfo was cleaning his pistol at home when it slipped and fired, hitting one neighbour (35 days of medical attendance) and another (9 days). The fiscal charged frustrated homicide and slight physical injuries through reckless imprudence. Is the charge correct?",
 ["Yes; one act produced two felonies","No; there was no intent to kill, so there is only reckless imprudence resulting in serious and slight physical injuries","No; it was an accident, so Rodolfo is exempt","Yes, but it should be complexed under Art. 48"],1,
 "A single accidental act cannot produce one intentional felony and one negligent one. Frustrated homicide requires intent to kill. Careless handling of a loaded gun is not the due care that Art. 12(4) requires.",
 null,
 ["Frustrated homicide requires intent to kill.","Correct.","Accident requires due care; cleaning a loaded gun near others is negligence.","Under <i>Ivler</i>, this is a single quasi-offense, not an Art. 48 complex crime."],"The published answer said there are two separate crimes of reckless imprudence. Under <i>Ivler v. Modesto-San Pedro</i> (2010), one reckless act is a single quasi-offense even with several results.");

B("harry-poker","Bar",["cx"],
 "Cheated at poker, Harry got his three friends drunk, killed them while asleep, took his money back, and burned the cottage to hide the bodies. He was charged with a complex crime. Is that correct?",
 ["Yes; the killings and the arson form a complex crime","No; he committed three murders, theft, and arson as separate crimes","Yes; it is robbery with homicide","No; it is only murder, absorbing the rest"],1,
 "A complex crime needs a single act or one crime as a <b>necessary means</b> for another. Crimes committed to conceal another crime, or by separate acts with separate intents, are separate.",
 "Each killing was a separate act; taking the money and burning the cottage were distinct acts with distinct purposes.",
 ["Burning to hide bodies is not a necessary means of killing.","Correct.","There was no intent to rob when he killed; the taking was an afterthought, and the published answer treated it as theft.","Murder does not absorb arson or theft."]);

B("bp22-estafa","Bar",["cx"],
 "Jose paid for roofing materials with a check drawn on a closed account. The fiscal filed one information for the complex crime of estafa under Art. 315 and violation of BP 22. Is this correct?",
 ["Yes; one act caused two offenses","No; Art. 48 applies only to felonies under the Code, so estafa and BP 22 must be charged separately","Yes, because BP 22 absorbs estafa","No, because BP 22 absorbs estafa"],1,
 "Art. 48 complexes only <b>felonies</b> (crimes under the RPC). An offense under a special law cannot be complexed with a felony. Estafa and BP 22 can be prosecuted separately without double jeopardy.",
 null,
 ["Art. 48 does not apply to special laws.","Correct.","Neither absorbs the other.","Neither absorbs the other."]);

B("robbery-rape-order","1997",["cx"],
 "After raping the complainant, the accused lit a match, noticed her watch, and grabbed it from her when she refused to hand it over. He was convicted of robbery with rape. Is that correct?",
 ["Yes; rape and robbery occurred together","No; the robbery was an afterthought, so he committed separate crimes of rape and robbery","Yes; the order of the crimes does not matter","No; the taking is absorbed by the rape"],1,
 "In robbery with rape, the <b>intent to rob</b> must come first, with the rape committed on the occasion or by reason of the robbery. If the intent to take arose only after the rape, there are two separate crimes.",
 null,
 ["The intent to rob came later.","Correct.","The order of intent matters.","Robbery is not absorbed in rape."]);

B("police-bullet","1998",["cx"],
 "Armed robbers A, B, C, and D shot it out with police as they left a bank. A bank employee was killed by a police bullet. What crime did the robbers commit?",
 ["Robbery and reckless imprudence resulting in homicide","Robbery with homicide","Robbery only, because the police killed the employee","Robbery and homicide, as separate crimes"],1,
 "In robbery with homicide, any death \"by reason or on occasion of\" the robbery is included, no matter who caused it, even a bystander killed by police fire.",
 null,
 ["The death is part of the special complex crime.","Correct.","The death still occurred on the occasion of the robbery.","It is a single special complex crime."]);

B("compound-special","2005",["cx"],
 "Which correctly distinguishes an ordinary complex crime from a special complex crime?",
 ["Both are created by Art. 48","In an ordinary complex crime, the penalty is that of the most serious crime in its maximum period; a special complex crime has its own penalty fixed by law","A special complex crime always involves a single act","An ordinary complex crime may combine a felony with a special-law offense"],1,
 "Art. 48 complex crimes are made up of crimes punished separately, joined because of a single act or a necessary means, and penalised with the gravest penalty in its maximum period. Special complex crimes (e.g., robbery with homicide) are defined by specific provisions with their own penalties.",
 null,
 ["Special complex crimes are created by specific articles, not Art. 48.","Correct.","Special complex crimes often involve several acts.","Only felonies may be complexed."]);

/* ───────── Penalties ───────── */
B("censure-acquit","1988",["apen"],
 "May a court include a censure in a judgment of acquittal?",
 ["Yes, as a reminder of proper conduct","No; censure is a penalty and is inconsistent with an acquittal","Yes, if the accused consents","No, unless the crime is light"],1,
 "Censure is a light principal penalty (Art. 25). A penalty cannot be imposed on one who is acquitted.",
 null,
 ["A penalty cannot accompany an acquittal.","Correct.","Consent cannot make a penalty proper.","Even for light felonies, a penalty requires conviction."]);

B("rp-life","2001",["apen","death"],
 "A judge sentenced an accused for murder to \"reclusión perpetua or life imprisonment.\" Is the sentence proper?",
 ["Yes; the two terms are interchangeable","No; reclusión perpetua is an RPC penalty with a set duration and accessory penalties, while life imprisonment is a special-law penalty without them","Yes, as long as the duration is the same","No, because murder is punished by death"],1,
 "Reclusión perpetua: 20 years and 1 day to 40 years, with accessory penalties, for felonies. Life imprisonment: no definite duration and no accessory penalties, for special laws. They must not be used interchangeably.",
 null,
 ["They differ in source, duration, and accessory penalties.","Correct.","They are not the same in duration.","Under RA 9346, death cannot be imposed; reclusión perpetua is the penalty."]);

B("rp-divisible","2005",["apen"],
 "After RA 7659 fixed reclusión perpetua at 20 years and 1 day to 40 years, is reclusión perpetua now a divisible penalty?",
 ["Yes; it now has a range that can be divided into periods","No; it remains an indivisible penalty despite the fixed duration","Yes, but only for heinous crimes","No, because it is equal to life imprisonment"],1,
 "<i>People v. Lucas</i>: despite Art. 27's stated duration, reclusión perpetua remains <b>indivisible</b>; it has no minimum, medium, or maximum periods.",
 null,
 ["The Court held otherwise.","Correct.","There is no such exception.","They remain different penalties."]);

B("joint-fine","2005",["apen"],
 "E and M were convicted under a law penalising the act with a fine or imprisonment or both. The judge ordered them to pay the fine \"jointly and severally\", with subsidiary imprisonment. Is the sentence proper?",
 ["Yes; co-accused may be fined jointly","No; a fine is imposed individually on each accused, and each serves subsidiary imprisonment only for his own unpaid fine","Yes, but only if both are solvent","No, because subsidiary imprisonment is never allowed with a fine"],1,
 "Penalties are personal. Each convicted accused is fined individually. Subsidiary imprisonment (Art. 39) applies only to a convict who cannot pay his own fine.",
 null,
 ["Fines are not joint and several.","Correct.","Solvency affects subsidiary imprisonment, not the nature of the fine.","Art. 39 provides for subsidiary imprisonment for unpaid fines."]);

B("subsid-civil","2019",["apen","a100"],
 "Mr. Q was sentenced for serious physical injuries to an indeterminate prison term and ordered to pay ₱50,000 in actual damages, \"with subsidiary imprisonment in case of insolvency.\" Is the subsidiary imprisonment proper?",
 ["Yes; it secures payment of civil liability","No; subsidiary imprisonment applies only to unpaid fines, not to civil liability","Yes, because the damages are part of the penalty","No, because the prison term is more than one year"],1,
 "Art. 39 (as amended by RA 10159) provides subsidiary personal liability only for a convict who cannot pay a <b>fine</b>. Imprisonment for civil debts is constitutionally barred.",
 null,
 ["Civil liability is not secured by imprisonment.","Correct.","Damages are civil, not penal.","The issue is the absence of a fine."]);

B("simultaneous","2007",["apen"],
 "Which penalties may be served simultaneously with imprisonment?",
 ["Only fines","Disqualifications, suspension, fine, and any principal penalty's accessory penalties","Only destierro","None; all penalties are served successively"],1,
 "Art. 70: penalties whose nature allows it are served simultaneously, e.g., imprisonment with perpetual or temporary disqualification, suspension, fine, and accessory penalties. Imprisonment terms are served successively.",
 null,
 ["More than fines can be served with imprisonment.","Correct.","Destierro is a restriction on liberty, so it is served successively with imprisonment, not simultaneously.","Many penalties can be served at the same time."]);

B("threefold-n","2019",["apen"],
 "Mr. N was sentenced to reclusión perpetua on three counts of murder, then to prisión mayor on five counts of grave threats. How long will he actually serve?",
 ["120 years (3 × 40) plus the threats","40 years","Three times the most severe penalty, i.e., 60 years","20 years"],1,
 "Art. 70 three-fold rule: the total time served cannot exceed three times the most severe penalty imposed, and in no case more than <b>40 years</b>. For this purpose, reclusión perpetua is computed at 30 years.",
 null,
 ["The cap applies.","Correct.","Three times 30 years (the value of reclusión perpetua for the rule) is 90, but the absolute cap is 40 years.","The sentences are not reduced to 20."]);

B("threefold-court","2014",["apen"],
 "Roman was convicted of five counts of rape. The court applied the three-fold rule in its decision and sentenced him to a single term not exceeding three times the most severe penalty. Was that correct?",
 ["Yes; courts apply Art. 70 when sentencing","No; the court must impose all the penalties; the three-fold rule applies only to service of sentence, computed by prison authorities","Yes, if the crimes were in one information","No, because the three-fold rule applies only to light penalties"],1,
 "The three-fold rule governs <b>service</b>, not imposition. The court imposes the penalty for each crime; the limit is applied when the sentences are served.",
 null,
 ["The court imposes each penalty in full.","Correct.","How the case is charged does not change this.","The rule applies to all penalties."]);

/* ───────── Indeterminate Sentence Law ───────── */
B("isl-exclusions","2003",["apen"],
 "To whom does the Indeterminate Sentence Law NOT apply?",
 ["A first offender sentenced to prisión mayor for homicide","An accused sentenced to a maximum term of 2 years","A habitual delinquent","An accused who pleaded guilty"],2,
 "Sec. 2 of Act 4103 excludes, among others: those sentenced to death or life imprisonment (or reclusión perpetua); those convicted of treason, conspiracy or proposal to commit treason, misprision of treason, rebellion, sedition, espionage, or piracy; habitual delinquents; those who escaped or evaded sentence; those who violated a conditional pardon; and those whose maximum term does not exceed one year.",
 null,
 ["Homicide is covered.","More than one year, so it is covered.","Correct.","A guilty plea does not exclude anyone."]);

B("isl-arresto","2020–21",["apen"],
 "A crime under the RPC is punishable by arresto menor. Should the judge apply the Indeterminate Sentence Law?",
 ["Yes; it is mandatory in all RPC cases","No; it does not apply when the maximum term does not exceed one year","Yes, if the accused asks for it","No, because light felonies are punished by fine only"],1,
 "The ISL does not apply to those whose maximum term of imprisonment does not exceed one year (Sec. 2). Arresto menor is 1 to 30 days.",
 null,
 ["There are statutory exclusions.","Correct.","Its application does not depend on a request.","Arresto menor is imprisonment."]);

B("isl-special","1999",["apen"],
 "Itos was convicted under a special law that prescribes imprisonment of not less than 6 years and not more than 12 years. No modifying circumstance attended the crime. How does the ISL apply?",
 ["It does not apply to special laws","The maximum shall not exceed 12 years and the minimum shall not be less than 6 years","The minimum is within the penalty next lower in degree","The judge imposes a straight 12 years"],1,
 "For offenses under special laws, the maximum term shall not exceed the maximum fixed by the law, and the minimum shall not be less than the minimum the law prescribes (Sec. 1, second part). If the special law uses RPC nomenclature, the RPC rules apply instead.",
 null,
 ["The ISL expressly covers special laws.","Correct.","Degrees apply only where the law uses RPC penalties.","An indeterminate sentence is required."]);

B("isl-randy","2018",["apen"],
 "Randy was convicted of forcible abduction (reclusión temporal) with one aggravating circumstance (recidivism) and three mitigating circumstances (voluntary surrender, uncontrollable fear, and provocation). Under the ISL, what is the <b>maximum</b> term?",
 ["Reclusión temporal in its maximum period","Reclusión temporal in its medium period","Prisión mayor in its medium period","Prisión correccional in its medium period"],2,
 "Offset first (Art. 64(4)): one mitigating cancels the aggravating. With two mitigating circumstances left and no aggravating, Art. 64(5) lowers the penalty by one degree, to be imposed in the period the court deems proper. With nothing else to consider, use the medium period.",
 "Reclusión temporal, one degree lower, is prisión mayor; medium period, 8 years and 1 day to 10 years. The minimum is within prisión correccional.",
 ["There is no aggravating left after offsetting.","Two remaining mitigating circumstances lower the degree.","Correct.","Only one degree is lowered."],"Uncontrollable fear is normally an <i>exempting</i> circumstance; the problem treats it as a mitigating one (e.g., incomplete exemption). Follow the problem's framing in a computation question.");

B("isl-bruno","Bar",["apen"],
 "Bruno killed his 75-year-old landlord. The prosecution proved the killing; Bruno proved voluntary surrender, plea of guilty, and that the victim attacked first without provocation. Assuming no aggravating circumstance, what is the maximum term? (Homicide: reclusión temporal.)",
 ["Reclusión temporal, medium","Prisión mayor, medium","Prisión correccional, medium","Arresto mayor"],2,
 "Incomplete self-defense with unlawful aggression and one more requisite is privileged (Art. 69): lower by one or two degrees. Two ordinary mitigating circumstances with no aggravating lower it one more degree (Art. 64(5)).",
 "The bar answer lowered reclusión temporal two degrees in total, to prisión correccional, medium period, as the maximum, with the minimum within arresto mayor.",
 ["The privileged and ordinary circumstances lower the penalty.","Only one degree lower; both rules apply.","Correct.","Arresto mayor is the range of the minimum, not the maximum."],"The court may lower by one or two degrees under Art. 69; the bar answer took one degree, then another under Art. 64(5). Dwelling and age of the victim were not proven as aggravating in this problem.");

B("isl-macky","2007",["apen"],
 "While serving destierro, Macky entered the prohibited area and joined a pot session. If convicted of drug use, is he entitled to an indeterminate sentence?",
 ["Yes; the ISL applies to special laws","No; those who have evaded sentence are excluded","Yes, because destierro is not imprisonment","No, because drug offenses are always excluded"],1,
 "Sec. 2 of the ISL excludes those who have <b>escaped from confinement or evaded sentence</b>. Entering the place one was banished from evades destierro.",
 null,
 ["The exclusion applies regardless of the law violated.","Correct.","Evasion of destierro is still evasion of sentence (Art. 157).","Drug offenses are not excluded as such."]);

/* ───────── Probation ───────── */
B("prob-mrp","2019",["prob"],
 "Mr. P was sentenced for qualified theft to an indeterminate term of 6 years and 1 day of prisión mayor to 14 years and 1 day of reclusión temporal. May he apply for probation?",
 ["Yes; his minimum is just over 6 years","No; those sentenced to a <b>maximum</b> term of more than 6 years are disqualified","Yes, if he has no prior conviction","No, because theft is a crime against national security"],1,
 "PD 968, Sec. 9, as amended by RA 10707: those sentenced to serve a maximum term of imprisonment of <b>more than six years</b> are disqualified. The maximum term of an indeterminate sentence is the one that counts.",
 null,
 ["It is the maximum term that counts.","Correct.","Being a first offender does not cure the disqualification.","Theft is a crime against property."]);

B("prob-andres","2013",["prob"],
 "Andres was sentenced for frustrated homicide to 6 years and 1 day to 8 years. On appeal, the CA convicted him of attempted homicide and sentenced him to 6 months to 2 years. He did not appeal further and applied for probation. Is he qualified?",
 ["No; he already appealed","Yes; when a non-probationable judgment is appealed and modified to a probationable penalty, the accused may apply for probation","No; probation must be applied for in the CA","Yes, but only because attempted homicide is a light felony"],1,
 "RA 10707 (codifying <i>Colinares v. People</i>): if a non-probationable penalty is modified on appeal to a probationable one, the accused may apply for probation before the modified decision becomes final. The application is filed with the trial court.",
 null,
 ["The appeal bars probation, except in this situation.","Correct.","It is filed with the trial court of origin.","Attempted homicide is not a light felony; what matters is the penalty imposed."]);

B("prob-roberto","Bar",["prob"],
 "Roberto was convicted in 1986 and appealed. In 1987 he withdrew the appeal to apply for probation, but by then the law had been amended to bar those who appeal. Is he entitled to probation?",
 ["Yes; he qualified when convicted","No; eligibility is determined when the application is filed","Yes, because withdrawing the appeal cures it","No, because arson is never probationable"],1,
 "Qualification for probation is determined as of the time the application is filed (<i>Bernardo v. Balagot</i>).",
 null,
 ["What counts is the time of filing.","Correct.","Withdrawing the appeal does not change the rule in force when the application was filed.","Arson is not per se disqualified."],"The facts involve the 1986 amendment (PD 1990) that barred probation after appeal; RA 10707 now keeps that bar with the Colinares exception.");

B("prob-balleta","Bar",["prob"],
 "Boyet pleaded guilty to consented abduction and applied for probation. The court denied it, saying it was \"better for the accused to serve sentence\" to avoid scandal in the community. Was the denial proper?",
 ["Yes; probation is discretionary","No; the denial must rest on the criteria of the Probation Law, not on reasons outside it","Yes, because the offense involves chastity","No, because probation is a matter of right"],1,
 "Probation is a privilege, but the court's discretion must be exercised according to the grounds in Sec. 8 of PD 968 (need for correctional treatment, undue risk of a new crime, or that probation would depreciate the seriousness of the offense) (<i>Balleta v. Leviste</i>).",
 null,
 ["Discretion is bounded by the statute.","Correct.","There is no rule excluding crimes against chastity.","It is a privilege, not a right."]);

B("prob-15days","Bar",["prob"],
 "A pleaded guilty to theft and was sentenced to 6 months and 1 day to 1 year and 1 month. The judge issued a commitment order on the day of promulgation. Twelve days later, A applied for probation, but it was denied because the judgment was \"final.\" Is A still eligible?",
 ["No; he began serving his sentence","Yes; he applied within the 15-day period for perfecting an appeal","No; a commitment order makes the judgment final","Yes, because theft is always probationable"],1,
 "An application for probation may be filed within the period for perfecting an appeal (15 days from promulgation). A commitment order issued before that period expires is premature.",
 null,
 ["Service under a premature order does not bar probation.","Correct.","A judgment becomes final only after the period to appeal expires.","Eligibility depends on the penalty and disqualifications, not on the crime's name."]);

/* ───────── RA 9344 ───────── */
B("doli","2017",["cicl"],
 "What is now the age of <i>doli incapax</i> (conclusive presumption of lack of discernment) in the Philippines?",
 ["9 years and below","12 years and below","15 years and below","Below 18 years"],2,
 "RA 9344, Sec. 6 (as amended by RA 10630): a child <b>15 years of age or under</b> at the time of the offense is exempt from criminal liability, with or without discernment.",
 null,
 ["That was the old Art. 12(2) age.","There is no such threshold.","Correct.","Above 15 but below 18 are liable if they acted with discernment."]);

B("drugs-minor","2014",["cicl"],
 "A, aged 16 when he committed illegal possession of dangerous drugs (life imprisonment under the law, but reclusión perpetua for minors under Sec. 98 of RA 9165), was convicted at 17. May his minority be appreciated as a privileged mitigating circumstance?",
 ["No; reclusión perpetua is indivisible, so mitigating circumstances do not apply","Yes; Art. 63 bars only ordinary mitigating circumstances for indivisible penalties, and minority is privileged","No, because drug laws do not use RPC penalties","Yes, but only if he pleads guilty"],1,
 "The rule that a single indivisible penalty is imposed regardless of circumstances (Art. 63) refers to <b>ordinary</b> mitigating and aggravating circumstances. A privileged mitigating circumstance such as minority still lowers the penalty by a degree (<i>People v. Mantalaba</i>).",
 "Reclusión perpetua becomes reclusión temporal, and the ISL then applies. Under RA 9344, he may also apply for probation at any time (Sec. 42).",
 ["Privileged circumstances are not barred by Art. 63.","Correct.","Sec. 98 adopts RPC nomenclature for minors.","No plea is needed."]);

B("nonoy","Bar",["cicl"],
 "Job and his minor friend Nonoy abducted two women, raped them, and on Job's orders Nonoy pushed one of them down a ravine. If Nonoy was 16 and acted with discernment, what follows?",
 ["He is exempt as a minor","He is liable, but sentence is automatically suspended under RA 9344","He is liable as an adult","He is exempt but civilly liable"],1,
 "A child above 15 but below 18 who acts with discernment is criminally liable, with minority as a privileged mitigating circumstance. Upon a finding of guilt, sentence is <b>automatically suspended</b> (Sec. 38), without need of application.",
 null,
 ["Exemption applies only without discernment.","Correct.","He still benefits from minority.","He is not exempt."]);

B("joe-21","2009",["cicl"],
 "Joe was 17 when he committed homicide in 2005. He was arrested in 2007 and convicted when he was already 21. Can the court suspend his sentence under RA 9344?",
 ["Yes; suspension is automatic for crimes committed as a minor","No; suspension of sentence under RA 9344 applies only until the child reaches 21","Yes, if he applies for it","No, because the crime was committed before RA 9344"],1,
 "RA 9344 applies to crimes committed before it took effect (Sec. 68). Sentence is automatically suspended, but a suspended sentence can be extended only until the child reaches the <b>maximum age of 21</b> (Sec. 40).",
 "Joe is already 21, so suspension is no longer available. He may still serve his sentence in an agricultural camp or training facility (Sec. 51), and the privileged mitigating circumstance of minority still applies.",
 ["Automatic suspension is limited by age 21.","Correct.","Suspension under Sec. 38 is automatic but ends at 21.","RA 9344 is retroactive to the extent it is favourable."],"Under <i>People v. Sarcia</i>, a convict who passed 21 while his case was pending may still be confined in an agricultural camp instead of a regular prison under Sec. 51.");

/* ───────── Arts. 89–99: extinction ───────── */
B("art94","1988",["a89"],
 "Under Art. 94 as amended by RA 10592, which of the following partially extinguishes criminal liability?",
 ["Probation","Parole","Commutation of sentence","Amnesty"],2,
 "Art. 94 (as amended): conditional pardon, commutation of sentence, and good conduct allowances. Parole and probation are no longer listed.",
 null,
 ["Removed from Art. 94 by RA 10592 (it is governed by PD 968).","Removed from Art. 94 by RA 10592 (it is governed by the ISL).","Correct.","Amnesty <i>totally</i> extinguishes (Art. 89)."]);

B("covid-appeal","2020–21",["a89"],
 "A convicted prisoner whose appeal was pending died of COVID-19. What happens to the appeal and to his liabilities?",
 ["The appeal continues for the civil aspect","The appeal is dismissed; criminal liability and civil liability ex delicto are extinguished, but civil liability from other sources may be pursued against his estate","The appeal is dismissed, but the fine is collected from his estate","Nothing changes; his heirs take his place"],1,
 "Art. 89(1); <i>People v. Bayotas</i>: death before <b>final</b> judgment extinguishes criminal liability and the civil liability based solely on the offense. Civil liability from law, contracts, quasi-contracts, or quasi-delicts survives and may be pursued in a separate action.",
 null,
 ["The civil liability ex delicto is also extinguished.","Correct.","Pecuniary penalties are extinguished if death occurs before final judgment.","Criminal liability is personal."]);

B("tiburcio","Bar",["a89"],
 "The CA affirmed Tiburcio's conviction for frustrated homicide and issued an Entry of Judgment. Three days later, Tiburcio died. His counsel moved to dismiss the case. Should it be granted?",
 ["Yes; death extinguishes criminal liability","No; judgment was already final, so pecuniary liabilities, including civil liability, survive and may be enforced against the estate","Yes, but only as to the prison term","No, because death never extinguishes liability"],1,
 "Death after final judgment extinguishes personal penalties, but pecuniary liabilities survive (Art. 89(1)).",
 null,
 ["The case is already final; the personal penalty is extinguished, but there is nothing to dismiss.","Correct.","The answer is less complete; the motion to dismiss fails.","Death does extinguish personal penalties."]);

B("taylor","Bar",["a89"],
 "Taylor's conviction became final, but he fled to the United States before he could be arrested. Fifteen years later he returned and moved to quash the arrest warrant on the ground that the penalty had prescribed. Should the motion be granted?",
 ["Yes; the penalty prescribed after 10 years","No; prescription of the penalty runs only from evasion of service, which requires that service had begun; Taylor never began serving","Yes, because he was abroad for 15 years","No, because penalties never prescribe"],1,
 "Prescription of penalties (Art. 93) begins when the convict <b>evades service of sentence</b>, which presupposes escape during service. One who never began serving is not evading service (<i>Del Castillo v. Torrecampo</i>).",
 "Also, going to a foreign country with which the Philippines has no extradition treaty interrupts the running; but here prescription never began.",
 ["It never began to run.","Correct.","Absence abroad interrupts, not starts, the running.","Penalties do prescribe (Art. 92)."]);

B("parricide-bones","2010",["a89"],
 "A killed his wife, buried her, and hid. Years later, the gardener found the bones but hid them; two years after that, the caretaker found them and told the police. A later left the country for three years, returned, and was charged with parricide. A pleads prescription. When did the period begin, and was it interrupted?",
 ["It began when A buried the body and has run uninterrupted","It began when the caretaker reported to the police (discovery by the authorities), and it did not run while A was abroad","It began when the gardener found the bones","It never began because parricide does not prescribe"],1,
 "Art. 91: prescription of crimes runs from the day the crime is <b>discovered by the offended party, the authorities, or their agents</b>. It does not run while the offender is absent from the Philippines. Parricide (reclusión perpetua) prescribes in 20 years (Art. 90).",
 null,
 ["The crime was committed clandestinely.","Correct.","The gardener was neither the offended party nor an authority.","Parricide prescribes in 20 years."]);

B("concubinage-mtc","Bar",["a89"],
 "A complaint for concubinage (committed in 1987) was filed in 1988 with an MTC for preliminary investigation. The MTC dismissed it for lack of jurisdiction only in 1998. When it was re-filed in Manila, the prosecutor dismissed it as prescribed (10 years). Correct?",
 ["Yes; more than 10 years had passed","No; the filing of the complaint for preliminary investigation interrupted the prescriptive period","Yes, because the MTC had no jurisdiction","No, because concubinage never prescribes"],1,
 "The filing of a complaint, even for preliminary investigation, interrupts the prescription of the offense (Art. 91; <i>People v. Olarte</i>), and the period runs again only when the proceedings end without conviction or acquittal.",
 null,
 ["The period was interrupted.","Correct.","The filing interrupts even if the body lacks jurisdiction to try the case.","It prescribes in 10 years."]);

B("mina-ormoc","Bar",["a89"],
 "In 1990, five-year-old Albert secretly saw Mina strangle her stepdaughter Ara and hide the body. For fear, he told no one until he reported it to the NBI 20½ years later. Can Mina still be prosecuted?",
 ["No; homicide prescribes in 20 years from the killing","Yes; prescription began only when the authorities learned of the crime from Albert","No; Albert's knowledge was discovery","Yes, because crimes against children do not prescribe"],1,
 "Discovery under Art. 91 means discovery by the <b>offended party, the authorities, or their agents</b>. A private witness's knowledge is not discovery.",
 null,
 ["The period runs from discovery, not commission.","Correct.","Albert is neither the offended party nor an authority.","There is no such general rule."]);

B("adamos","2015",["a89"],
 "Senator Adamos, convicted of plunder (reclusión perpetua), received an absolute pardon that did not mention his political rights. Can he run for senator?",
 ["Yes; an absolute pardon removes all effects","No; under Arts. 36 and 41, a pardon does not restore the right to hold public office unless expressly restored","Yes, after serving the minimum term","No, because plunder can never be pardoned"],1,
 "Arts. 36 and 41: a pardon does not restore the right to hold public office or the right of suffrage, and does not remit perpetual absolute disqualification, <b>unless expressly restored</b> in the pardon (<i>Risos-Vidal v. COMELEC</i>).",
 "The pardon remitted his principal penalty but said nothing about his political rights.",
 ["Political rights must be expressly restored.","Correct.","Service does not restore those rights.","The President may pardon plunder."],"Contrast amnesty, which obliterates the offense and all its effects (Art. 89(3)).");

B("antero","Bar",["a89"],
 "Antero, convicted of rebellion, escaped and was convicted of evasion of service of sentence. He was later granted amnesty for rebellion. Does the amnesty also cover the evasion?",
 ["No; amnesty covers only the offense named","Yes; amnesty obliterates the rebellion and its effects, so the sentence evaded no longer exists","No, because evasion is a separate crime against public interest","Yes, but only if the amnesty proclamation says so"],1,
 "Amnesty looks backward and abolishes the offense itself, with all its legal effects (Art. 89(3)). The sentence evaded came from the obliterated offense.",
 null,
 ["Amnesty erases the consequences too.","Correct.","The evasion depended on the sentence for rebellion.","The effect follows from the nature of amnesty."],"This follows the published answer, which cites <i>People v. Patriarca</i>. It is debatable, since evasion is a distinct crime, but this is the line the bar answer takes.");

B("pardon-amnesty","2006",["a89"],
 "Which statement correctly contrasts pardon and amnesty?",
 ["Both may be granted before conviction","Pardon is granted to individuals after conviction and looks forward; amnesty is granted to classes of persons, usually for political offenses, may precede conviction, and looks backward","Both require concurrence of Congress","Amnesty does not extinguish civil liability; pardon does"],1,
 "Pardon: individual, after conviction, by the President alone, relieves from the penalty. Amnesty: to classes of persons, needs concurrence of a majority of Congress, may be granted before or after conviction, and obliterates the offense.",
 null,
 ["Only amnesty may precede conviction.","Correct.","Only amnesty requires concurrence of Congress.","Neither extinguishes civil liability (Art. 113)."]);

/* ───────── Arts. 100–113: civil liability ───────── */
B("acquit-civil","2000",["a100"],
 "Which is an exception to the rule that acquittal extinguishes civil liability?",
 ["Acquittal because the accused did not commit the act","Acquittal on reasonable doubt","Acquittal because no crime was committed","There are no exceptions"],1,
 "Civil liability survives acquittal when the acquittal is based on <b>reasonable doubt</b> (Art. 29, Civil Code), when the court declares the liability is only civil, when the civil liability arises from a source other than the crime, or when the acquittal is due to an exempting circumstance (except accident and insuperable cause).",
 null,
 ["If the accused did not commit the act, there is no civil liability ex delicto.","Correct.","No crime means no civil liability from the crime.","There are exceptions."]);

B("vendor-acquit","Bar",["a100"],
 "A, a 17-year-old cigarette vendor, clung to a car that sped off and fell to his death. The passenger C, who bought cigarettes from him, was acquitted on reasonable doubt. Can A's family still recover damages from C?",
 ["No; acquittal bars a civil action","Yes; when acquittal is based on reasonable doubt, a civil action for damages for the same act may be filed, requiring only a preponderance of evidence","Yes, but only from the driver B's employer","No, because A was negligent"],1,
 "Art. 29, Civil Code: acquittal on reasonable doubt does not bar a civil action for damages for the same act or omission, which needs only a preponderance of evidence.",
 null,
 ["Not when acquittal is on reasonable doubt.","Correct.","The question concerns C; liability may also lie against the driver B on quasi-delict.","A's contributory negligence would only reduce damages."]);

B("max-jeep","Bar",["a100"],
 "Guy, driving Max's jeepney, was convicted of reckless imprudence resulting in physical injuries and ordered to pay damages, but was insolvent. Demy moved to execute against Max. Max objects that he was not a party to the criminal case. Should the motion be granted?",
 ["No; Max was never impleaded","Yes; employers engaged in an industry are subsidiarily liable for their employees' felonies in the discharge of their duties, and need not be impleaded","No; Max can only be sued for quasi-delict","Yes, but only for attorney's fees"],1,
 "Art. 103: employers, teachers, and persons or corporations engaged in an industry are <b>subsidiarily</b> liable for the felonies of their servants, pupils, workmen, apprentices, or employees in the discharge of their duties, upon the employee's insolvency. The judgment of conviction binds the employer.",
 null,
 ["The employer is bound without being impleaded.","Correct.","Art. 103 gives a remedy in the same criminal case.","The subsidiary liability covers the civil liability as a whole."],"Due process still requires that the employer be heard on the facts of employment, the employee's insolvency, and the act being in the discharge of duty.");

B("puppy","2010",["a100"],
 "Eva Marie found an injured, collarless puppy, took it home, put a collar on it, and brought it to a vet. Does she incur civil liability?",
 ["No; she rescued it","Yes, possibly: a finder who fails to deliver lost property to the owner or authorities may be liable for theft, and civil liability (restitution) would follow","No, because animals without collars are ownerless","Yes, for malicious mischief"],1,
 "Art. 308, par. 1: a finder of lost property who fails to deliver it to the local authorities or the owner commits theft. Civil liability ex delicto includes restitution of the thing (Art. 104).",
 null,
 ["Good intentions do not cure the failure to deliver.","Correct.","Lack of a collar does not mean no owner.","There was no damage to property."]);

}
