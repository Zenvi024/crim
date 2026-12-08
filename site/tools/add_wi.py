#!/usr/bin/env python3
"""Add the "Which is it?" checks: a two-choice question at the end of the sections people confuse most.
WI(question, [option0, option1], index of the right option, reason shown right after answering)."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from place import place

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
FILES = ["reviewer.js", "reviewer2.js", "reviewer3.js", "reviewer_finals.js"]

W = [
 ("a3-8", "A stabs B because B insulted his sister. The insult is A's …", ["intent", "motive"], 1,
  "Motive is the reason that moves a person to act; intent is the purpose to bring about a result by a particular means. Motive is generally immaterial to guilt, but it matters when the identity of the offender is in doubt."),
 ("a4a-5", "A aims at B and fires, but the bullet hits C, who was standing beside B.", ["Error in personae", "Aberratio ictus"], 1,
  "The blow missed its mark, so it is aberratio ictus (mistake in the blow). In error in personae, the blow lands on the person aimed at, who turns out to be someone else."),
 ("a4b-6", "A pours what he believes is arsenic into B's coffee. It is only sugar, and B is unharmed.", ["Attempted murder", "Impossible crime"], 1,
  "The means were ineffectual from the start, so the crime could never have been produced: an impossible crime (Art. 4(2)). An attempted felony is one that was possible but was not produced for a cause other than spontaneous desistance."),
 ("a6-6", "A stabs B in the chest, a mortal wound. B survives only because of prompt surgery.", ["Attempted", "Frustrated"], 1,
  "A performed all the acts of execution (a mortal wound), and death did not follow because of a cause independent of his will: frustrated. Had the wound not been mortal, it would be attempted (Sy Pio)."),
 ("a6-8", "A thief wheels boxes of detergent to a taxi but is stopped before it leaves the parking lot.", ["Frustrated theft", "Consummated theft"], 1,
  "Theft is consummated the moment the offender gains possession of the thing, even without the chance to dispose of it. There is no frustrated theft (Valenzuela)."),
 ("a8-2", "B stands near the scene while A stabs C. B says nothing and does nothing.", ["Co-conspirator", "Not liable as a conspirator"], 1,
  "Conspiracy needs an agreement shown by overt acts in pursuit of the common design. Mere presence, knowledge, acquiescence or approval is not enough."),
 ("a11-3", "From across the road, unarmed, B shouts “I'll kill you!” at A, then walks away.", ["Unlawful aggression", "Mere threat, no aggression"], 1,
  "Unlawful aggression must be an actual or imminent attack that puts life or limb in real peril. Words, or a merely threatening attitude, are not enough."),
 ("a12-1", "In which kind of defense is there a crime but no criminal, and civil liability generally remains?", ["Justifying", "Exempting"], 1,
  "Exempting: the act is wrongful, but the actor lacks a condition of voluntariness, so civil liability generally stays (except Art. 12(4) and (7)). Justifying: the act is lawful, so there is no crime and, as a rule, no civil liability (except a state of necessity, where the beneficiaries pay)."),
 ("a12-4", "A 16-year-old commits homicide, and the prosecution proves he acted with discernment.", ["Exempt", "Liable, with a privileged mitigating circumstance"], 1,
  "Under RA 9344, as amended, a child above 15 and below 18 is exempt unless he acted with discernment. If he did, he is liable, but minority lowers the penalty by one degree."),
 ("a12-6", "Robbers grip A's hand on a pistol and squeeze his finger on the trigger.", ["Irresistible force", "Uncontrollable fear"], 0,
  "Physical compulsion that makes A a mere instrument is irresistible force. Uncontrollable fear is a threat of an equal or greater evil that intimidates A into acting himself."),
 ("a12-8", "An agent poses as a buyer, and a known pusher offers to sell him shabu.", ["Entrapment", "Instigation"], 0,
  "The criminal design came from the accused; the officer only supplied the means to catch him in the act: entrapment, no defense (Lua Chu). In instigation, the officer conceives the crime and induces the accused to commit it (Phelps)."),
 ("a13-1", "Incomplete self-defense: unlawful aggression and one other requisite are present.", ["Ordinary mitigating", "Privileged mitigating"], 1,
  "With unlawful aggression and a majority of the requisites, Art. 69 lowers the penalty by one or two degrees, and an aggravating circumstance cannot offset it. An ordinary mitigating circumstance only moves the penalty within its periods."),
 ("a13-7", "A finds his live-in partner in bed with another man and kills her at once.", ["Passion or obfuscation", "Immediate vindication of a grave offense"], 0,
  "The sudden discovery naturally produced passion or obfuscation (U.S. v. De la Cruz). The same facts cannot be counted twice as both."),
 ("a14-8", "A served a sentence for theft. He is now on trial for estafa.", ["Recidivism", "Reiteracion"], 0,
  "Theft and estafa fall under the same title (crimes against property), and the earlier conviction is final: recidivism. Reiteracion requires a sentence served for an offense of equal or greater penalty, or two lighter ones, under any title."),
 ("a14-12", "After a heated quarrel, B charges A with a knife while A is facing him and has seen it coming.", ["Treachery", "No treachery"], 1,
  "The victim was forewarned and could defend himself. Treachery needs a mode of attack deliberately adopted to ensure the killing without risk from the defense the victim might make."),
 ("a16-4", "During a fight already under way, A shouts “Hit him and kill him!” and B strikes the victim.", ["Principal by inducement", "Not a principal by inducement"], 1,
  "Words make one a principal by inducement only if they are the determining cause of the crime, said with intent to procure it, by one with ascendancy over the actor (Omine). Here B had his own reason to strike."),
 ("a16-6", "B lends A a gun, knowing A will use it to kill C. A could easily have found another gun.", ["Principal by indispensable cooperation", "Accomplice"], 1,
  "B's help was useful but not indispensable, so he is an accomplice, one degree lower. If the crime could not have been committed without his act, he would be a principal (Art. 17(3))."),
 ("a16-7", "After the killing, C helps A bury the body to hide the crime.", ["Accomplice", "Accessory"], 1,
  "C took part after the crime was committed, knowing of it, by concealing the body of the crime: an accessory (Art. 19(2)). An accomplice cooperates before or during the crime."),
 ("a16-8", "A man buys his brother's stolen cellphones, knowing they were stolen.", ["Exempt under Art. 20", "Liable as an accessory"], 1,
  "Art. 20 exempts relatives, but not those who profit, or help the offender profit, from the effects of the crime (Art. 19(1))."),
 ("cx-2", "A throws a single hand grenade into a group, killing three and wounding two.", ["One compound crime", "Separate crimes"], 0,
  "A single act producing two or more grave or less grave felonies is a compound crime under Art. 48: the penalty for the most serious crime, in its maximum period. Compare Toling, where each stabbing was a separate act."),
 ("cx-3", "Rebels kill soldiers in the course of, and in furtherance of, a rebellion.", ["Rebellion complexed with murder", "Simple rebellion; the killings are absorbed"], 1,
  "Killings done in furtherance of a rebellion are absorbed in it; there is no complex crime of rebellion with murder (Hernandez, reaffirmed in Enrile v. Salazar)."),
 ("apen-6", "For a felony, where does the ISL minimum come from?", ["The penalty next lower in degree to the one prescribed", "The lowest period of the penalty imposed"], 0,
  "The minimum is within the range of the penalty next lower to that prescribed by the Code for the offense, without regard to periods. The maximum is the penalty properly imposable after considering the attending circumstances."),
 ("a89-2", "The accused dies while his appeal from a conviction is pending. His civil liability based solely on the crime is …", ["Extinguished", "Enforceable against his estate"], 0,
  "Death before final judgment extinguishes the criminal liability and the civil liability based solely on the crime (Bayotas). A claim on another source of obligation survives in a separate civil action."),
 ("a89-3", "A grant to a class of rebels, with the concurrence of Congress, before any conviction.", ["Amnesty", "Pardon"], 0,
  "Amnesty covers classes of persons, usually for political offenses, needs Congress's concurrence, may come before or after conviction, and wipes out the offense. Pardon is for an individual, by the President alone, only after conviction by final judgment."),
 ("a89-5", "A convict serving a final sentence escapes from prison. Which prescription now runs?", ["Prescription of the crime", "Prescription of the penalty"], 1,
  "The penalty prescribes from the day the culprit evades service of sentence (Art. 93). The crime prescribes from its discovery, and the period is interrupted by filing the complaint (Art. 91)."),
 ("a100-3", "A bus driver is convicted of reckless imprudence and is insolvent. The victim asks the same court for execution against the bus company.", ["Subsidiary liability (Art. 103)", "Direct liability for quasi-delict (Art. 2180)"], 0,
  "Art. 103 liability arises from the employee's crime, is subsidiary, and is enforced in the same criminal case once the employee cannot pay (Carpio v. Doroja). Art. 2180 is primary liability for quasi-delict, in a separate civil action, where the employer may prove diligence."),
]

def js(s): return json.dumps(s, ensure_ascii=False)

for sec, q, opts, k, why in W:
    block = f"WI({js(q)},{js(opts)},{k},{js(why)})"
    for f in FILES:
        p = DATA / f
        if f'S("{sec}",' in p.read_text(encoding="utf-8"):
            print(sec, place(str(p), sec, block, "end")); break
    else:
        print("NO SECTION", sec)
