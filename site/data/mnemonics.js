// Memory hooks for the enumerations in RJ's master tables. Written for this site (study aids, not law):
// each one only re-orders or abbreviates what the table already says. Attached as b.mn to the
// section's "mt" block and rendered under the table's note.
(()=>{const SEC={};window.TOPICS.forEach(c=>c.sec.forEach(s=>SEC[s.id]=s));
const k=s=>`<b class="mn-k">${s}</b>`; // the letter or word to remember
const MN={
"a11-1":{h:`${k("Me")}, my ${k("family")}, a ${k("stranger")}; then the ${k("lesser evil")}, my ${k("duty")}, my ${k("boss's order")}.`,
 sub:"Three people you may defend (¶¶1–3), then three reasons you may act (¶¶4–6).",
 rows:[
  [`Self-defense: ${k("URL")}`,`${k("U")}nlawful aggression, ${k("R")}easonable necessity of the means, ${k("L")}ack of sufficient provocation`],
  ["Relatives and strangers","Same U and R; only the third requisite changes: the relative-defender took no part in the provocation; the stranger-defender had no evil motive"],
  [`Greater evil: ${k("Real, Greater, No other way")}`,"The evil actually exists; it is greater than the injury done; there is no other practical, less harmful means"],
  [`Duty: ${k("Duty + Necessary consequence")}`,"Due performance of a duty or lawful exercise of a right or office, and the injury is its necessary consequence"],
  [`Obedience: ${k("Order, Lawful purpose, Lawful means")}`,"An order from a superior, for a lawful purpose, carried out by lawful means"]],
 tip:`Only ${k("¶4")} leaves civil liability, and the people who benefited pay it (Art. 101).`},
"a12-9":{h:`${k("Justifying")} justifies the act. ${k("Exempting")} exempts the actor. ${k("Absolutory")} absolves the penalty.`,
 sub:"Then the three that move the penalty: Mitigating lowers it, Aggravating raises it, Alternative can go either way.",
 rows:[
  [`No crime`,"Only justifying: the act itself is lawful"],
  [`Crime, no criminal liability`,"Exempting and absolutory"],
  [`Civil liability exceptions: ${k("4 · 4 · 7")}`,"Art. 11(4) makes the beneficiaries pay; Art. 12(4) accident and Art. 12(7) insuperable cause carry no civil liability"]]},
"a14-1":{h:`The 21 aggravating circumstances as one crime story, in order, in three acts of seven.`,
 rows:[
  [`${k("Act I")} · ¶¶1–7`,`A ${k("public official")} (1) ${k("insults")} the authorities (2), ignores ${k("rank, age, and sex")} and enters a ${k("dwelling")} (3), ${k("abusing confidence")} (4), even at the ${k("Palace")} or a ${k("church")} (5), at ${k("night")} with a ${k("band")} in a ${k("lonely place")} (6), during a ${k("calamity")} (7)`],
  [`${k("Act II")} · ¶¶8–14`,`He brings ${k("armed men")} (8); he is a ${k("recidivist")} (9) and a ${k("habitual")} offender (10), ${k("paid a price")} (11), using ${k("fire or poison")} (12), after ${k("evident premeditation")} (13), in ${k("disguise")} (14)`],
  [`${k("Act III")} · ¶¶15–21`,`He uses ${k("superior strength")} (15) and ${k("treachery")} (16), adds ${k("ignominy")} (17), ${k("enters unlawfully")} (18), ${k("breaks a window")} (19), uses ${k("minors")} and a ${k("motor vehicle")} (20), and ends with ${k("cruelty")} (21)`]],},
"a15-1":{h:`${k("RID")}: ${k("R")}elationship, ${k("I")}ntoxication, ${k("D")}egree of instruction. Each can cut either way.`,
 rows:[
  [`Relationship: ${k("Property pardons, Persons punish")}`,"Generally mitigating in crimes against property and aggravating in crimes against persons (see the table for the degree rules)"],
  [`Intoxication: say ${k("\"HI\"")} and it aggravates`,`${k("H")}abitual or ${k("I")}ntentional intoxication aggravates; otherwise it mitigates, if it impaired his will`],
  [`Instruction: ${k("low helps, high hurts")}`,"Low instruction mitigates if it bears on the crime; high instruction aggravates when used to commit it"]]},
"a16-1":{h:`Principals ${k("Do it")}, ${k("Induce it")}, or are ${k("Indispensable")} to it. Accomplices are ${k("useful")}. Accessories come ${k("after")}.`,
 rows:[
  [`${k("Before or during")}`,"Principal or accomplice: the test is indispensable versus merely useful cooperation"],
  [`${k("After")}`,"Accessory: knows the crime was committed and acts afterward (Art. 19)"],
  [`Light felonies: ${k("accessories walk")}`,"Principals and accomplices are liable; accessories are not (Art. 16)"]]},
"a16-7":{h:`${k("P")}-${k("C")}-${k("H")}: ${k("Pocket")} the loot, ${k("Cover up")} the evidence, ${k("Hide")} the offender.`,
 rows:[
  [`${k("Hide")} is restricted`,"A public officer who abuses his functions (any crime except a light felony), or a private person only for the crimes below"],
  [`${k("TPMA")} plus habitual`,`${k("T")}reason, ${k("P")}arricide, ${k("M")}urder, an ${k("A")}ttempt on the Chief Executive's life, or a principal known to be habitually guilty of some other crime`]]},
"a6-1":{h:`${k("Started")}, ${k("Finished")}, ${k("Succeeded")}.`,
 sub:"Attempted: began but did not perform all the acts. Frustrated: performed all the acts, but no result. Consummated: all the acts, and the result.",
 rows:[
  [`${k("Who stopped it?")}`,"Attempted: a cause other than his own spontaneous desistance. Frustrated: causes independent of his will"],
  [`${k("Rape and Theft skip the F")}`,"No frustrated rape (Orita) and no frustrated theft (Valenzuela)"]]},
"cx-1":{h:`What binds the crimes together? ${k("One Act")}, a ${k("Means")}, the ${k("Law")}, or ${k("One Mind")}. If nothing binds them, they are ${k("Separate")}.`,
 rows:[
  [`${k("One Act")}`,"Compound crime"],
  [`${k("Means")}`,"Complex crime proper: one offense is a necessary means to commit the other"],
  [`${k("Law")}`,"Special complex crime: the law fuses them, so Art. 48 does not apply"],
  [`${k("One Mind")}`,"Continued crime: a series of acts from one criminal resolution, violating one penal provision"]],
 tip:`Only the first two use ${k("Art. 48")}: the most serious crime's penalty, in its maximum period.`}
};
Object.entries(MN).forEach(([id,mn])=>{const s=SEC[id];if(!s)throw new Error("mnemonics.js: no section "+id);
  const b=s.b.find(x=>x.k==="mt");if(!b)throw new Error("mnemonics.js: no table in "+id);b.mn=mn;});
})();
