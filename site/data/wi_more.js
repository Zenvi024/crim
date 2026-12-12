// Extra "Which is it?" situations. Each key is the start of an existing WI question in the reviewer;
// each item is [situation, index of the right option, why] or [situation, index, why, [option A, option B]]
// when the situation needs its own pair of choices.
window.WI_MORE={
"A stabs B because B insulted his sister":[
 ["A shoots B in the head at close range. The weapon, the distance and the wound show that A wanted B dead. This is A's …",0,"Intent is the purpose to bring about a result by particular means, and intent to kill is inferred from the weapon, the nature, location and number of wounds, and the words and conduct of the accused. It is an element the prosecution must prove."],
 ["A kills B so that he can collect on B's life insurance, of which A is the beneficiary. The insurance money is A's …",1,"The money is the reason that moved A to kill: motive. It explains why, but it is not an element of murder and need not be proved."],
 ["In a trial for attempted homicide, the prosecution must prove that A wanted to kill B when he fired. This mental state is …",0,"In attempted and frustrated homicide, intent to kill is an element. Without proof of it beyond reasonable doubt, the crime is only physical injuries."],
 ["The evidence against A is purely circumstantial. Proof that B had testified against A's son becomes important as …",1,"Motive is generally immaterial, but it becomes relevant when the identity of the offender is in doubt or the evidence is purely circumstantial."]],
"A aims at B and fires, but the bullet hits C":[
 ["In the dark, A stabs the man he believes is his enemy B. The man turns out to be C.",0,"The blow landed on the person A attacked; A was only mistaken about who he was. That is error in personae."],
 ["A swings a bolo at B. B ducks, and the blade strikes C, who was standing behind him.",1,"The blow missed its intended target and fell on someone else: aberratio ictus, a mistake in the blow."],
 ["A, mistaking D for his real target E, shoots D. The bullet hits D exactly where A aimed.",0,"A hit the very person he aimed at but was wrong about that person's identity: error in personae. Under Art. 49, the lesser penalty applies if the crimes intended and committed differ."],
 ["A throws a rock at B's head, misses, and the rock kills C.",1,"The rock missed B and struck C, so this is aberratio ictus. A single act producing a grave felony on C and an attempt on B is usually treated as a complex crime under Art. 48."]],
"A pours what he believes is arsenic":[
 ["Intending to kill B, A fires several shots into B's bed. B had left the house an hour earlier.",1,"The crime could not be produced because B was not there: factual impossibility, so an impossible crime (Intod v. Court of Appeals)."],
 ["A, lying in wait, fires at B as B passes, but misses because B stumbles.",0,"Killing B was possible and A began it by overt acts; it failed for a cause other than his own desistance. That is attempted murder, qualified by treachery."],
 ["A stabs B, not knowing that B had died of a heart attack minutes earlier.",1,"A corpse cannot be killed, so the act could never produce a crime against persons: an impossible crime (legal impossibility)."],
 ["A is about to pour a lethal dose of poison into B's glass when a waiter grabs his arm.",0,"The poison would have worked, and A had begun the execution but did not perform all the acts, for a cause other than his own desistance: attempted murder (poison is a qualifying circumstance)."]],
"A stabs B in the chest, a mortal wound":[
 ["Intending to kill, A stabs B in the forearm, a wound that is not mortal, and B escapes.",0,"Intent to kill is present, but A did not inflict a mortal wound, so he did not perform all the acts of execution: attempted homicide."],
 ["A aims at B and pulls the trigger, but the gun jams.",0,"A had commenced the execution by overt acts but did not perform all of them because of a cause other than his own desistance: attempted."],
 ["A shoots B in the abdomen, piercing the liver. B survives only because of emergency surgery.",1,"The wound was mortal, so A performed all the acts of execution. Death did not follow only because of timely medical help: frustrated."],
 ["A gives B a lethal dose of poison. B is saved by having his stomach pumped at the hospital.",1,"A did everything needed to kill (the lethal dose was administered), and death was prevented by causes independent of his will: frustrated murder."]],
"A thief wheels boxes of detergent":[
 ["A slips a wallet out of B's pocket. B feels it and grabs A's wrist while the wallet is already in A's hand.",1,"A had already taken the wallet with intent to gain, so the unlawful taking was complete: consummated theft, even though he could not get away.",["Attempted theft","Consummated theft"]],
 ["A reaches into B's bag, but B turns around before A touches anything.",0,"A commenced the taking by an overt act but did not get possession of anything: attempted theft.",["Attempted theft","Consummated theft"]],
 ["A hides a shirt from the rack in his bag. The guard stops him at the store's exit.",1,"Possession of the shirt was complete once A took it with intent to gain. Being caught at the door does not make it frustrated; theft has no frustrated stage (Valenzuela).",["Attempted theft","Consummated theft"]],
 ["A is caught cutting the chain on B's parked bicycle, before the chain gives way.",0,"A began the taking by overt acts but never gained possession of the bicycle: attempted theft.",["Attempted theft","Consummated theft"]]],
"B stands near the scene while A stabs C":[
 ["A and B arrive together, armed. B pins C's arms while A stabs him, and they flee together.",0,"Their acts, before, during and after the killing, show a common design and concerted action. Conspiracy may be inferred from such conduct; the act of one is the act of all."],
 ["B happens to be at the scene, sees A stab C, and later fails to report it to the police.",1,"Mere presence, knowledge or failure to report is not an overt act in pursuit of a common design. B is not a conspirator."],
 ["A and B agree to kill C. B keeps watch at the gate while A goes inside and kills C.",0,"There was an agreement, and B performed an overt act in furtherance of it. Each conspirator is liable as a principal, whatever his part."],
 ["B gives A a ride to a party, not knowing that A plans to kill C there. A kills C, and B drives home alone.",1,"B did not know of, or agree to, the criminal design. Without agreement and knowledge, his act does not make him a conspirator."]],
"From across the road, unarmed, B shouts":[
 ["A few steps away, B draws a gun and points it at A.",0,"Aiming a gun at someone at close range is an imminent threat to life: unlawful aggression."],
 ["Unarmed, B raises his fist, dares A to fight, and stays where he is.",1,"A challenge or a threatening attitude, without an actual or imminent attack, is not unlawful aggression."],
 ["B rushes at A with a bolo raised over his head.",0,"An attack that has begun or is about to land puts A's life in real peril: unlawful aggression."],
 ["B tells A that he will “get” him tomorrow, then walks off.",1,"A threat of a future harm is not an actual or imminent attack. Unlawful aggression must be present when the defense is made."]],
"In which kind of defense is there a crime but no criminal":[
 ["A, attacked by a man with a knife, kills him with a reasonable means of defense, having given no provocation.",0,"Self-defense under Art. 11(1) is a justifying circumstance: the act is lawful, so there is no crime and no civil liability."],
 ["During an episode in which he was completely deprived of reason, an insane man kills his neighbor.",1,"Insanity under Art. 12(1) exempts from criminal liability, but the act is still wrongful, so civil liability remains (Art. 101)."],
 ["Using due care while driving lawfully, A hits a child who suddenly darts into the road.",1,"Accident without fault or intention (Art. 12(4)) is an exempting circumstance."],
 ["A burns a strip of B's cornfield to stop a wildfire from reaching the village.",0,"Avoiding a greater evil is a state of necessity under Art. 11(4), a justifying circumstance. The persons who benefited pay civil liability in proportion to the benefit."],
 ["A policeman, in the lawful performance of his duty, shoots and wounds a robber who is firing at him.",0,"Fulfillment of a duty under Art. 11(5) justifies the act where the injury is the necessary consequence of performing that duty."]],
"A 16-year-old commits homicide":[
 ["A 14-year-old plans a killing, carries it out and hides the weapon.",0,"A child 15 years old or below at the time of the offense is exempt, with or without discernment. He undergoes an intervention program."],
 ["A 17-year-old steals a phone. The prosecution offers no evidence of discernment.",0,"Above 15 and below 18, the child is exempt unless the prosecution proves he acted with discernment. With no such proof, he is exempt."],
 ["After stabbing his classmate, a 16-year-old hides the knife and lies to the police about where he was.",1,"Hiding evidence and lying show that he understood the wrongfulness of the act: discernment. He is liable, and his minority is a privileged mitigating circumstance."],
 ["A was 17 when he planned and carried out a robbery, then fled with the loot. He is 19 at trial.",1,"Age at the time of the offense controls. He acted with discernment, so he is liable, and minority at that time still lowers the penalty by one degree."]],
"Robbers grip A's hand on a pistol":[
 ["Armed men threaten to kill A's family unless he drives their getaway car, and they ride beside him the whole time.",1,"A acted himself, moved by a threat of an equal or greater evil that was real and imminent: uncontrollable fear (Art. 12(6))."],
 ["A stronger man shoves A from behind into B, knocking B off a ledge.",0,"A's body was used as a mere instrument by physical force he could not resist: irresistible force (Art. 12(5))."],
 ["Captors bind a knife to A's hands and force his arms down onto the victim.",0,"A did not act at all; the force applied to his body did. That is irresistible force."],
 ["At gunpoint, A is ordered to dig a grave for a victim others have killed, and he does it.",1,"A acted out of fear of being killed, a threat to his life that was real and immediate: uncontrollable fear."]],
"An agent poses as a buyer, and a known pusher":[
 ["An agent keeps begging a reluctant student, who has never sold drugs, to find him marijuana until the student gives in.",1,"The officer conceived the crime and induced the student to commit it: instigation, which bars conviction."],
 ["Acting on a tip, police set up a buy-bust; when the poseur-buyer asks, the seller hands over shabu he already had.",0,"The criminal design started with the seller; the police only created the opportunity to catch him: entrapment, which is no defense."],
 ["An officer pushes a bribe on a clerk who never asked for one, pressing her until she takes it.",1,"The idea of the bribe came from the officer, who lured an unwilling person into the act: instigation."],
 ["Police leave a marked wallet on a bench in an area known for pickpockets, and a thief takes it.",0,"The thief formed the intent on his own; the police only supplied the bait. That is entrapment."]],
"Incomplete self-defense: unlawful aggression and one other":[
 ["The offender voluntarily surrendered to the police before any warrant was issued.",0,"Voluntary surrender is an ordinary mitigating circumstance under Art. 13(7). It can be offset by an aggravating circumstance."],
 ["The offender was 16 and acted with discernment.",1,"Minority over 15 and under 18 lowers the penalty by one degree (Art. 68): a privileged mitigating circumstance."],
 ["Incomplete defense of a relative: unlawful aggression was present and the defender had no part in any provocation, but the means used were unreasonable.",1,"Unlawful aggression plus a majority of the requisites lowers the penalty by one or two degrees under Art. 69: privileged mitigating."],
 ["The offender had no intention to commit so grave a wrong as the one that resulted.",0,"Praeter intentionem (Art. 13(3)) is an ordinary mitigating circumstance."]],
"A finds his live-in partner in bed with another man":[
 ["Minutes after B publicly calls A's mother a prostitute, A stabs B.",1,"A grave offense against A's ascendant, followed closely by the reaction, is immediate vindication of a grave offense (Art. 13(5))."],
 ["B slaps A's daughter in front of a crowd, and A attacks B moments later.",1,"The trigger is a grave offense against A's descendant, and A reacted at once: immediate vindication."],
 ["For months, B, A's employer, has cheated A of his wages. When A asks again, B laughs at him, and A, losing control, strikes him.",0,"A legitimate cause produced an impulse so powerful that A lost his reason and self-control: passion or obfuscation (Art. 13(6))."],
 ["A's live-in partner tells him she is leaving him for B. When B arrives to fetch her, A, in a jealous rage, stabs him.",0,"Like De la Cruz, jealousy arising from a live-in relationship produced the outburst: passion or obfuscation."]],
"A served a sentence for theft. He is now on trial":[
 ["A was convicted by final judgment of homicide. He is now on trial for murder.",0,"Homicide and murder are both under the title on crimes against persons, and the earlier conviction is final: recidivism."],
 ["A served a sentence for homicide (reclusión temporal). He is now on trial for simple robbery.",1,"Different titles, so not recidivism. He was punished for an offense with a heavier penalty: reiteracion (Art. 14(10))."],
 ["A served sentences for slight physical injuries and for alarms and scandals. He is now on trial for estafa.",1,"Two earlier offenses with lighter penalties, under titles different from the new one: reiteracion."],
 ["A was convicted of robbery by final judgment but has not yet served the sentence. He is now on trial for theft.",0,"Recidivism needs only a final conviction, not service of the sentence. Robbery and theft are both crimes against property: recidivism."]],
"After a heated quarrel, B charges A with a knife":[
 ["A shoots B from behind while B is eating, unaware.",0,"A sudden attack from behind on an unsuspecting victim, by means A chose to make the killing certain without risk to himself: treachery."],
 ["A stabs B while B is asleep.",0,"A sleeping victim cannot defend himself, and A took advantage of it: treachery."],
 ["In the middle of a fistfight, A grabs a bottle and, on impulse, hits B from behind.",1,"The attack was sudden but was not consciously adopted beforehand; it came from the heat of the fight. Treachery needs a deliberately chosen mode of attack."],
 ["A kills a two-year-old child.",0,"A small child cannot defend himself, so the killing is treacherous even if the attack is frontal."],
 ["Warned that A was coming, B waits at his door with a bolo, and A attacks him from the front.",1,"B was forewarned and armed, so he could defend himself. The means did not ensure the killing without risk to A: no treachery."]],
"During a fight already under way, A shouts":[
 ["A pays B ₱50,000 to kill C, and B does it.",0,"A price or reward that is the determining cause of the crime makes A a principal by inducement."],
 ["A, a gang leader whom B always obeys, orders B to kill C, and B carries out the order.",0,"A command by one with ascendancy over the actor, given with intent to procure the crime and acted on, is inducement."],
 ["Over drinks, A says, “Someone should teach C a lesson.” Days later, on his own, B beats up C.",1,"A careless remark is not inducement. The words must be the determining cause, uttered with intent to procure the crime."],
 ["A tells B that killing C would be easy. B, who already hated C and had planned to kill him, does it.",1,"B had decided on his own; A's words were not the determining cause. A is not a principal by inducement."]],
"B lends A a gun, knowing A will use it to kill C":[
 ["A bank teller opens the vault, which only she can open, so that B can take the money.",0,"Without her act, the crime could not have been committed: principal by indispensable cooperation (Art. 17(3))."],
 ["B holds the victim's arms so that A, who could not otherwise reach him, can stab him, as they had agreed.",0,"B's act was essential to the killing and was done in concert with A: principal by indispensable cooperation."],
 ["Without any prior agreement, B, knowing of a robbery in progress, keeps watch at the corner.",1,"B knowingly cooperated by a simultaneous act that was helpful but not indispensable: an accomplice (Art. 18)."],
 ["Knowing A's plan, B drives A to the victim's house, which is a short walk away.",1,"The ride made the crime easier but was not essential: an accomplice, punished one degree lower."]],
"After the killing, C helps A bury the body":[
 ["Before the robbery, B lends the robbers his van, knowing what they plan.",0,"B cooperated by a previous act, knowing the criminal design: an accomplice."],
 ["After the robbery, B buys the stolen jewelry, knowing where it came from.",1,"B took part after the crime by profiting from its effects: an accessory (Art. 19(1)). He may also be liable as a fence under PD 1612."],
 ["During a brawl, without any prior agreement, B hands A a stone, and A hits the victim with it.",0,"B cooperated by a simultaneous act, knowing A's purpose: an accomplice."],
 ["Knowing that A committed murder, B, a police officer, helps A flee the country.",1,"A public officer who abuses his functions to help the principal escape is an accessory (Art. 19(3))."]],
"A man buys his brother's stolen cellphones":[
 ["A hides his brother, who has just killed a man, in his attic.",0,"Art. 20 exempts brothers and sisters from liability as accessories when they harbor or conceal the offender."],
 ["A's wife throws away the knife that her husband used in a killing.",0,"A spouse who conceals the instruments of the crime is exempt under Art. 20."],
 ["A's cousin hides A from the police after the crime.",1,"Cousins are not among the relatives listed in Art. 20 (spouse, ascendants, descendants, brothers and sisters, and relatives by affinity within the same degrees). The cousin is liable as an accessory."],
 ["A's father helps A sell the car that A stole, and keeps half of the money.",1,"Even close relatives are not exempt when they profit, or help the offender profit, from the effects of the crime (Art. 19(1))."]],
"A throws a single hand grenade into a group":[
 ["A fires one shot. The bullet passes through B, killing him, and kills C, who was behind him.",0,"One act produced two grave felonies: a compound crime under Art. 48."],
 ["A shoots B, then turns and shoots C with a second shot.",1,"Two separate acts, each producing its own felony, are separate crimes, even if done in quick succession."],
 ["A stabs B, then stabs C, who came to help B.",1,"Each stabbing is a distinct act with its own victim: separate crimes, as in Toling."],
 ["A throws acid at B. It splashes on B and on C beside him, seriously injuring both.",0,"A single act produced two less grave or grave felonies: a compound crime."]],
"Rebels kill soldiers in the course of":[
 ["During a rebellion, a rebel kills a civilian over a private grudge that has nothing to do with the uprising.",1,"Only acts done in furtherance of the rebellion are absorbed. A killing for a personal motive is a separate crime.",["Absorbed in the rebellion","A separate crime"]],
 ["As part of their armed uprising, rebels burn down a military camp.",0,"Acts committed as a means to or in furtherance of the rebellion are absorbed in it.",["Absorbed in the rebellion","A separate crime"]],
 ["Rebels raid a town hall and seize firearms to arm their group.",0,"The raid served the rebellion's political ends, so it is absorbed.",["Absorbed in the rebellion","A separate crime"]],
 ["During the rebellion, a rebel robs a store and keeps the money for himself.",1,"A crime committed for private gain, not for the rebellion, is not absorbed. The accused must show a political motive for absorption.",["Absorbed in the rebellion","A separate crime"]]],
"For a felony, where does the ISL minimum come from":[
 ["Homicide (reclusión temporal) with one aggravating and no mitigating circumstance. The ISL minimum is taken from …",0,"The minimum is anywhere within the penalty next lower to the one prescribed, without regard to periods or to the attending circumstances.",["Prisión mayor, in any period","Reclusión temporal, in its maximum period"]],
 ["A special law punishes an offense with imprisonment of 2 to 6 years. The ISL minimum must be …",0,"For special laws, the minimum must not be less than the minimum term the law prescribes, and the maximum must not exceed its maximum.",["Not less than 2 years","Within the penalty next lower in degree"]],
 ["The accused is a habitual delinquent. Does the ISL apply?",1,"Sec. 2 of the ISL excludes habitual delinquents. Note that recidivists are not excluded.",["Yes, it applies","No, he is excluded"]],
 ["The maximum term imposed does not exceed one year. Does the ISL apply?",1,"The ISL does not apply when the maximum term of imprisonment does not exceed one year (Sec. 2).",["Yes, it applies","No, it does not"]]],
"The accused dies while his appeal from a conviction":[
 ["The accused dies after his conviction for estafa has become final. His civil liability to return the money is …",1,"Death after final judgment does not extinguish the civil liability already adjudged. It is enforced against his estate."],
 ["The accused dies during trial for murder. The victim's heirs want the damages that arise from the crime itself.",0,"Death before final judgment extinguishes the criminal liability and the civil liability based solely on the crime (Bayotas)."],
 ["The accused dies during trial for reckless imprudence. The victim also has a claim based on quasi-delict (Art. 2176).",1,"A claim based on a source other than the crime survives and may be pursued in a separate civil action against the estate (Bayotas)."],
 ["The accused dies after his conviction has become final. The fine imposed in the judgment is …",1,"Pecuniary penalties are extinguished only when death occurs before final judgment (Art. 89(1)). After that, the fine may be collected from the estate."]],
"A grant to a class of rebels":[
 ["After A's conviction for estafa has become final, the President grants him clemency.",1,"An act of grace by the President alone, to an individual, after conviction by final judgment: pardon."],
 ["A proclamation, concurred in by Congress, covers all members of a rebel group who surrender, including those still facing charges.",0,"It covers a class of persons, has Congress's concurrence, and may be granted even before conviction: amnesty."],
 ["Years after being released on a grant of clemency, A is convicted again. His earlier conviction still counts toward recidivism.",1,"A pardon relieves the offender of the penalty but does not erase the effects of the conviction, so it still counts for recidivism."],
 ["The grant looks back and treats the offense as if it had never been committed, so it cannot count toward recidivism.",0,"Amnesty abolishes the offense itself, so the earlier conviction cannot be used for recidivism."]],
"A convict serving a final sentence escapes from prison":[
 ["A committed estafa ten years ago. It was discovered only last month, and no complaint has been filed.",0,"There is no final judgment yet, so the relevant period is the prescription of the crime, which runs from discovery (Art. 91)."],
 ["A complaint is filed with the prosecutor two years after the crime. Which period does the filing interrupt?",0,"Filing the complaint or information interrupts the prescription of the crime (Art. 91)."],
 ["A, serving a final sentence, escapes and is recaptured after three years. The period that ran while he was at large is …",1,"Prescription of the penalty runs from the day the convict evades service of sentence (Art. 93)."],
 ["A escapes while serving a final sentence and flees to a country with no extradition treaty with the Philippines. Which period was running before he left?",1,"The prescription of the penalty was running from his escape. It is interrupted if he goes to a foreign country with which the Philippines has no extradition treaty, or commits another crime (Art. 93)."]],
"A bus driver is convicted of reckless imprudence and is insolvent":[
 ["A taxi driver negligently injures a pedestrian. The pedestrian files a separate civil action against the taxi operator alone.",1,"An independent civil action against the employer is based on quasi-delict under Art. 2180, and the employer's liability is direct and primary."],
 ["A security guard on duty is convicted of reckless imprudence resulting in homicide and cannot pay. The victim's heirs move for execution against the agency in the same case.",0,"The employer's liability that arises from the employee's crime is subsidiary under Art. 103 and is enforced in the same criminal case once the employee is insolvent."],
 ["Sued in a separate civil action, the employer proves that it exercised due diligence in choosing and supervising its driver, and is absolved.",1,"Diligence of a good father of a family is a defense only under Art. 2180. It is not a defense to subsidiary liability under Art. 103."],
 ["The employer's liability can be enforced only after the writ of execution against the convicted employee is returned unsatisfied.",0,"Subsidiary liability under Art. 103 requires the employee's conviction, his insolvency, and that the crime was committed in the discharge of his duties."]]
};
