// Memory tricks for the enumerations in RJ's master tables. Written for this site (study aids, not law):
// each one only re-orders or nicknames what the table already says. Attached as b.mn to the section's
// "mt" block and rendered, folded, under the table's note.
// Shape: {tag: teaser on the folded bar, tiles: [[icon, word, what it stands for]], line: the hook, extra: one bonus line}
(()=>{const SEC={};window.TOPICS.forEach(c=>c.sec.forEach(s=>SEC[s.id]=s));
const MN={
"a11-1":{tag:"Me, Mom, a Stranger… then Evil, Job, Boss",
 tiles:[["🙋","Me","¶1 self-defense"],["👪","Mom","¶2 relatives"],["🧍","Stranger","¶3"],["⚖️","Lesser evil","¶4"],["👮","Job","¶5 duty, right, office"],["🫡","Boss","¶6 superior's order"]],
 line:"Defend <b>me</b>, my <b>mom</b>, and a random <b>stranger</b>; pick the <b>lesser evil</b>, do my <b>job</b>, obey the <b>boss</b>.",
 extra:"Self-defense needs a <b>URL</b>: <b>U</b>nlawful aggression, <b>R</b>easonable means, <b>L</b>ack of provocation. Only ⚖️ sends someone a bill: whoever benefited pays (Art. 101)."},
"a12-9":{tag:"Fine act, off-the-hook actor, waived penalty",
 tiles:[["✅","Justifying","the act is fine"],["🙈","Exempting","the actor is off the hook"],["🕊️","Absolutory","the penalty is waived"],["⬇️","Mitigating","lower"],["⬆️","Aggravating","higher"],["↕️","Alternative","either"]],
 line:"<b>Justified?</b> Nothing to see here. <b>Exempt?</b> Crime yes, criminal no. <b>Absolutory?</b> Crime yes, penalty no.",
 extra:"Civil liability's odd ones out: <b>4-4-7</b>. Under 11(4) the beneficiaries pay; under 12(4) accident and 12(7) insuperable cause, nobody does."},
"a14-1":{tag:"21 circumstances, one terrible night",
 tiles:[["🎬","Act I","¶¶1–7"],["🔥","Act II","¶¶8–14"],["🪟","Act III","¶¶15–21"]],
 line:"A crooked <b>official</b>¹ <b>mocks the authorities</b>², barges into <b>grandma's house</b>³, <b>betrays his host</b>⁴, even at <b>Malacañang or church</b>⁵, on a <b>dark, empty road with his gang</b>⁶, <b>mid-typhoon</b>⁷. He brings <b>armed goons</b>⁸; he's a <b>repeat offender</b>⁹ <b>twice over</b>¹⁰, <b>paid</b>¹¹ to <b>torch</b>¹² the place, <b>planned it for days</b>¹³, wears a <b>disguise</b>¹⁴. He <b>overpowers</b>¹⁵ the victim <b>from behind</b>¹⁶, <b>humiliates</b>¹⁷ him, <b>sneaks in</b>¹⁸ and <b>smashes the door</b>¹⁹, brings <b>kids and a getaway car</b>²⁰, and makes it <b>hurt slowly</b>²¹.",
 extra:"The superscripts are the paragraph numbers. Three acts of seven: if you remember the scene, you can count your way back."},
"a15-1":{tag:"RID: save you or sink you",
 tiles:[["👨‍👩‍👧","R","Relationship"],["🍺","I","Intoxication"],["🎓","D","Degree of instruction"]],
 line:"<b>RID</b>: each one can save you or sink you.",
 extra:"Steal from family, softer; hurt family, harsher. Drunk? If he says <b>“HI”</b> (<b>H</b>abitual or <b>I</b>ntentional), it aggravates. Educated crook who uses it? Pays more."},
"a16-1":{tag:"The main cast, the helpful friend, the clean-up crew",
 tiles:[["🎬","Do it","principal"],["🗣️","Induce it","principal"],["🧩","Can't do without","principal"],["🤝","Useful","accomplice"],["🧹","After","accessory"]],
 line:"The doer, the inducer, and the one you <b>can't do without</b> are the main cast. The <b>helpful friend</b> is an accomplice. The <b>clean-up crew</b> is an accessory.",
 extra:"Light felony? The clean-up crew goes home: accessories aren't liable (Art. 16)."},
"a16-7":{tag:"Pocket it, Clean it, Hide him",
 tiles:[["💰","P","Pocket the loot"],["🧽","C","Clean up the evidence"],["🏠","H","Hide the offender"]],
 line:"<b>P</b>ocket it, <b>C</b>lean it, <b>H</b>ide him.",
 extra:"🏠 counts only for a public officer abusing his office, or for a private person when the crime is <b>TPMA</b> (<b>T</b>reason, <b>P</b>arricide, <b>M</b>urder, an <b>A</b>ttempt on the Chief Executive) or the offender is a habitual criminal."},
"a6-1":{tag:"Started, did it all, it worked",
 tiles:[["🏁","Attempted","started, didn't finish"],["😤","Frustrated","did it all, nothing happened"],["🎯","Consummated","did it all, it happened"]],
 line:"<b>Started.</b> <b>Did everything, nothing happened.</b> <b>Did everything, it happened.</b>",
 extra:"Rape and theft skip the 😤: no frustrated stage (Orita; Valenzuela)."},
"cx-1":{tag:"What glues the crimes together?",
 tiles:[["💥","One act","compound"],["🔗","A means","complex proper"],["📜","The law","special complex"],["🧠","One mind","continued"],["✂️","No glue","separate"]],
 line:"One <b>act</b>, a <b>means</b>, the <b>law</b>, or one <b>mind</b>. No glue, no combo.",
 extra:"Only 💥 and 🔗 get Art. 48: the worst crime's penalty, in its maximum period."}
};
Object.entries(MN).forEach(([id,mn])=>{const s=SEC[id];if(!s)throw new Error("mnemonics.js: no section "+id);
  const b=s.b.find(x=>x.k==="mt");if(!b)throw new Error("mnemonics.js: no table in "+id);b.mn=mn;});
})();
