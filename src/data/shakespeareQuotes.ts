import { ShakespeareQuote } from '../types';

export const INITIAL_QUOTES: ShakespeareQuote[] = [
  {
    id: 'hamlet-to-be',
    quote: `To be, or not to be, that is the question:
Whether 'tis nobler in the mind to suffer
The slings and arrows of outrageous fortune,
Or to take arms against a sea of troubles
And by opposing end them. To die—to sleep,
No more; and by a sleep to say we end
The heart-ache and the thousand natural shocks
That flesh is heir to: 'tis a consummation
Devoutly to be wish’d.`,
    play: 'Hamlet',
    category: 'Tragedy',
    subjects: ['Mortality & Death', 'Fate & Free Will', 'Human Nature & Madness'],
    speaker: 'Hamlet',
    listener: 'Soliloquy',
    location: 'Act III, Scene 1, lines 56-64',
    modernTranslation: `The real question is whether it's better to live and suffer life's cruel twists of fate, or to fight back against a wave of troubles and put an end to them once and for all. Death is like sleeping—nothing more. If sleeping could end our emotional suffering and all the physical pain that comes with being human, that would be a dream come true.`,
    archaicWords: [
      { word: "'tis", definition: "It is." },
      { word: "slings and arrows", definition: "Metaphor for sudden, painful attacks of bad fortune." },
      { word: "consummation", definition: "The final completion or perfect outcome." }
    ],
    literaryContext: {
      summary: "Hamlet contemplates the fundamental existential dilemma of human existence: whether life's inherent suffering is preferable to the dark unknown of death.",
      dramaticSituation: "Prince Hamlet is tormented by his father's murder, his mother's hasty marriage to his uncle Claudius, and the ghost's demand for revenge. Unaware that Claudius and Polonius are spying on him, he speaks alone in the palace hall.",
      characterMotivation: "Paralyzed by grief, moral doubt, and intellectual over-thinking, Hamlet is wrestling with suicidal ideation versus the fear of eternal damnation and what lies beyond death.",
      literaryDevices: "Extended metaphor comparing death to sleep; antithesis ('To be, or not to be'); vivid military imagery ('slings and arrows', 'take arms').",
      historicalBackground: "Reflects Renaissance humanism and Christian theology regarding suicide. In Elizabethan England, suicide was considered a deadly sin, adding intense moral weight to Hamlet's thoughts.",
      keyTakeaway: "A timeless exploration of existential dread, hesitation, and the fear of the unknown that stays the hand of action."
    },
    popularity: 100
  },
  {
    id: 'macbeth-tomorrow',
    quote: `Tomorrow, and tomorrow, and tomorrow,
Creeps in this petty pace from day to day
To the last syllable of recorded time,
And all our yesterdays have lighted fools
The way to dusty death. Out, out, brief candle!
Life's but a walking shadow, a poor player
That struts and frets his hour upon the stage
And then is heard no more: it is a tale
Told by an idiot, full of sound and fury,
Signifying nothing.`,
    play: 'Macbeth',
    category: 'Tragedy',
    subjects: ['Ambition & Power', 'Time & Change', 'Mortality & Death', 'Fate & Free Will'],
    speaker: 'Macbeth',
    listener: 'Seyton / Soliloquy',
    location: 'Act V, Scene 5, lines 19-28',
    modernTranslation: `Time drags on, day after boring day, until the very end of history. Everything we've done in the past has only guided foolish mortals toward death. Extinguish that short-lived candle! Life is nothing more than a passing shadow, an actor who struts around nervously on stage for an hour and then is forgotten. Life is a story told by an idiot—loud, angry, and completely meaningless.`,
    archaicWords: [
      { word: "petty pace", definition: "Small, slow, insignificant creeping movement." },
      { word: "frets", definition: "Worry, fuss, or express irritation." },
      { word: "signifying", definition: "Meaning or representing." }
    ],
    literaryContext: {
      summary: "Upon hearing news of Lady Macbeth's death as the enemy army approaches, Macbeth experiences total nihilistic despair.",
      dramaticSituation: "Birnam Wood appears to move toward Dunsinane castle. Macbeth's tyrannical reign is collapsing, his wife has died, and his bloody ambition has yielded only loneliness and ruin.",
      characterMotivation: "Macbeth realizes the ultimate futility of his ruthless ambition; he gained the crown through murder only to find life stripped of all purpose, joy, and love.",
      literaryDevices: "Metatheatrical metaphor ('poor player upon the stage'); personification of time and death; vivid light and darkness imagery ('brief candle', 'walking shadow').",
      historicalBackground: "Resonates with Jacobean theatrical culture. Shakespeare regularly used theatrical meta-references to remind audiences of the fleeting nature of earthly glory.",
      keyTakeaway: "A hauntingly eloquent meditation on nihilism, the tragedy of unbridled ambition, and the illusion of worldly power."
    },
    popularity: 98
  },
  {
    id: 'romeo-juliet-rose',
    quote: `O Romeo, Romeo! wherefore art thou Romeo?
Deny thy father and refuse thy name;
Or, if thou wilt not, be but sworn my love,
And I'll no longer be a Capulet.
'Tis but thy name that is my enemy;
Thou art thyself, though not a Montague.
What's in a name? that which we call a rose
By any other name would smell as sweet.`,
    play: 'Romeo and Juliet',
    category: 'Tragedy',
    subjects: ['Love & Passion', 'Honor & Duty', 'Fate & Free Will'],
    speaker: 'Juliet',
    listener: 'Soliloquy (Romeo listening in secret)',
    location: 'Act II, Scene 2, lines 33-44',
    modernTranslation: `Oh, Romeo, Romeo! Why do you have to be a Montague? Disown your family and reject your family name. Or, if you won't do that, just promise that you love me, and I will stop being a Capulet. It is only your family name that is my enemy; you are still yourself even if you weren't a Montague. What does a name matter anyway? A rose would smell just as sweet even if we called it something else.`,
    archaicWords: [
      { word: "wherefore", definition: "WHY (not 'where')." },
      { word: "art thou", definition: "Are you." },
      { word: "thy", definition: "Your." },
      { word: "wilt", definition: "Will." }
    ],
    literaryContext: {
      summary: "Juliet questions the arbitrary social barriers created by family feuds, arguing that true character exists independently of labels.",
      dramaticSituation: "After meeting Romeo at the Capulet ball, Juliet steps onto her balcony at night, unaware that Romeo is hiding in the orchard below, overhearing her private thoughts.",
      characterMotivation: "Juliet is falling deeply in love with her family's mortal enemy and tries to rationalize her feelings by separating Romeo's personal essence from his family title.",
      literaryDevices: "Famous floral metaphor ('a rose by any other name'); apostrophe (addressing Romeo in his absence); dramatic irony (audience knows Romeo is beneath the balcony).",
      historicalBackground: "In Renaissance Italy and Elizabethan England, family lineage and honor dictates social duty, marriage alliances, and feuds. Juliet's perspective was radical for her era.",
      keyTakeaway: "A profound critique of tribal loyalty and social prejudice, celebrating intrinsic human value over inherited labels."
    },
    popularity: 99
  },
  {
    id: 'as-you-like-it-stage',
    quote: `All the world's a stage,
And all the men and women merely players:
They have their exits and their entrances;
And one man in his time plays many parts,
His acts being seven ages. At first the infant,
Mewling and puking in the nurse's arms...
And then the lover,
Sighing like furnace...
Last scene of all,
That ends this strange eventful history,
Is second childishness and mere oblivion,
Sans teeth, sans eyes, sans taste, sans everything.`,
    play: 'As You Like It',
    category: 'Comedy',
    subjects: ['Human Nature & Madness', 'Time & Change', 'Foolery & Wit'],
    speaker: 'Jaques',
    listener: 'Duke Senior & Orlando',
    location: 'Act II, Scene 7, lines 139-166',
    modernTranslation: `The whole world is just a theater stage, and all men and women are simply actors. They enter life and leave it, and throughout a lifetime one person plays many different roles divided into seven stages. First, the crying baby throwing up in the nurse's arms; then the lovesick youth sighing like a hot furnace; and finally the last scene of all, closing this strange life story, returning to a second childhood without teeth, without eyes, without taste, without anything at all.`,
    archaicWords: [
      { word: "merely", definition: "Simply, purely." },
      { word: "mewling", definition: "Whimpering or crying faintly like a kitten." },
      { word: "sans", definition: "Without (from French)." }
    ],
    literaryContext: {
      summary: "The melancholic philosopher Jaques outlines the seven ages of human life from infancy to frail old age.",
      dramaticSituation: "Deep in the Forest of Arden, Duke Senior remarks on the world's unhappiness. Jaques responds with this sweeping, cynical monologue comparing human life to a staged performance.",
      characterMotivation: "Jaques takes pride in his cynical detachment, observing human vanity and mortality with theatrical amusement.",
      literaryDevices: "Extended theatrical conceit ('all the world's a stage'); repetitive parallel structure ('sans... sans...'); vivid sensory progression across the stages of life.",
      historicalBackground: "The motto of Shakespeare's Globe Theatre was 'Totus mundus agit histrionem' (All the world plays the actor), making this speech a direct wink to the Globe's audience.",
      keyTakeaway: "A witty yet sobering reflection on life's cyclical nature, vanity, and the inevitability of physical decline."
    },
    popularity: 96
  },
  {
    id: 'othello-jealousy',
    quote: `O, beware, my lord, of jealousy;
It is the green-ey'd monster which doth mock
The meat it feeds on. That cuckold lives in bliss
Who, certain of his fate, loves not his wronger;
But, O, what damnèd minutes tells he o'er
Who dotes, yet doubts, suspects, yet strongly loves!`,
    play: 'Othello',
    category: 'Tragedy',
    subjects: ['Jealousy & Betrayal', 'Human Nature & Madness', 'Love & Passion'],
    speaker: 'Iago',
    listener: 'Othello',
    location: 'Act III, Scene 3, lines 165-170',
    modernTranslation: `Oh, my lord, watch out for jealousy! It is a green-eyed monster that torments and mocks the victim it consumes. A husband who knows for sure his wife is unfaithful is almost at peace if he stops loving her; but oh, what hellish torment someone suffers when he adores his wife yet doubts her, suspects her yet still loves her passionately!`,
    archaicWords: [
      { word: "doth", definition: "Does." },
      { word: "cuckold", definition: "A man whose wife is unfaithful." },
      { word: "tells he o'er", definition: "Counts over (minutes)." },
      { word: "dotes", definition: "Loves excessively or obsessively." }
    ],
    literaryContext: {
      summary: "Iago poisonously instills jealousy in Othello while pretending to warn him against it.",
      dramaticSituation: "Iago begins his masterstroke of psychological manipulation, planting subtle doubts about Desdemona's fidelity with Cassio while posing as Othello's devoted friend.",
      characterMotivation: "Iago seeks to destroy Othello out of envy and malice. He uses reverse psychology—warning Othello about jealousy—to guarantee that Othello becomes obsessed with it.",
      literaryDevices: "Famous zoomorphic metaphor ('green-eyed monster'); psychological paradox ('dotes yet doubts'); dramatic irony.",
      historicalBackground: "In Renaissance color symbolism, green was associated with envy and sickness. Shakespeare coined the enduring idiom 'green-eyed monster' in this line.",
      keyTakeaway: "A masterclass in psychological manipulation and the self-destructive power of ungrounded suspicion."
    },
    popularity: 95
  },
  {
    id: 'julius-caesar-cowards',
    quote: `Cowards die many times before their deaths;
The valiant never taste of death but once.
Of all the wonders that I yet have heard,
It seems to me most strange that men should fear;
Seeing that death, a necessary end,
Will come when it will come.`,
    play: 'Julius Caesar',
    category: 'History',
    subjects: ['Honor & Duty', 'Fate & Free Will', 'Mortality & Death', 'Ambition & Power'],
    speaker: 'Julius Caesar',
    listener: 'Calpurnia',
    location: 'Act II, Scene 2, lines 32-37',
    modernTranslation: `Cowards die a little bit inside every time they shrink away in fear, but brave people only experience death once. Of all the strange things I've heard in the world, it seems most bizarre that people fear death, knowing that death is inevitable and will come whenever it is destined to come.`,
    archaicWords: [
      { word: "valiant", definition: "Brave, courageous, heroic." },
      { word: "seeing that", definition: "Given that / since." }
    ],
    literaryContext: {
      summary: "Caesar rejects his wife Calpurnia's pleas to stay home from the Senate following terrifying nightmares and omens.",
      dramaticSituation: "On the Ides of March, ominous storms and nightmares haunt Rome. Calpurnia begs Caesar not to go to the Capitol, but Caesar insists that stoic dignity demands courage.",
      characterMotivation: "Caesar is driven by supreme pride and stoic resolve. He refuses to show weakness or acknowledge mortal danger.",
      literaryDevices: "Metaphorical death of courage vs physical death; antithesis between coward and valiant; fatalistic stoicism.",
      historicalBackground: "Reflects Roman Stoic philosophy (associated with writers like Seneca), which held that death was natural and fear of death was irrational.",
      keyTakeaway: "A heroic statement on courage and stoicism, highlighting that living in constant fear deprives life of its true spirit."
    },
    popularity: 94
  },
  {
    id: 'twelfth-night-music',
    quote: `If music be the food of love, play on;
Give me excess of it, that, surfeiting,
The appetite may sicken, and so die.
That strain again! it had a dying fall:
O, it came o'er my ear like the sweet sound,
That breathes upon a bank of violets,
Stealing and giving odour!`,
    play: 'Twelfth Night',
    category: 'Comedy',
    subjects: ['Love & Passion', 'Foolery & Wit', 'Nature & Cosmos'],
    speaker: 'Duke Orsino',
    listener: 'Curio and Musicians',
    location: 'Act I, Scene 1, lines 1-7',
    modernTranslation: `If music is what fuels love, keep playing! Give me so much of it that I get completely sick of it and my romantic craving dies out. Play that melody again! It had a lovely fading cadence. Oh, it drifted into my ears like a gentle breeze blowing over a bed of violets, carrying away sweet scents and spreading them around!`,
    archaicWords: [
      { word: "surfeiting", definition: "Overindulging to the point of sickness." },
      { word: "strain", definition: "Melody or musical passage." },
      { word: "dying fall", definition: "Fading or descending musical cadence." },
      { word: "o'er", definition: "Over." }
    ],
    literaryContext: {
      summary: "Duke Orsino opens the play reveling in his self-indulgent, melodramatic lovesickness for Countess Olivia.",
      dramaticSituation: "The opening scene of Illyria. Orsino sits surrounded by musicians, wallowing in romantic melancholy over the grieving Olivia, who has rejected his advances.",
      characterMotivation: "Orsino is in love with the *idea* of being in love. He dramatically feeds his own passions through music and romantic posture.",
      literaryDevices: "Sensory synesthesia (blending music, taste, and smell); floral simile ('breathes upon a bank of violets'); personification of music.",
      historicalBackground: "In Elizabethan court culture, romantic melancholy was considered a fashionable, aristocratic pastime associated with music and poetry.",
      keyTakeaway: "An iconic opening line exploring the intoxicating, dramatic, and self-indulgent nature of romantic desire."
    },
    popularity: 97
  },
  {
    id: 'henry-v-band-brothers',
    quote: `We few, we happy few, we band of brothers;
For he to-day that sheds his blood with me
Shall be my brother; be he ne'er so vile,
This day shall gentle his condition:
And gentlemen in England now a-bed
Shall think themselves accursed they were not here,
And hold their manhoods cheap whiles any speaks
That fought with us upon Saint Crispin's day.`,
    play: 'Henry V',
    category: 'History',
    subjects: ['Honor & Duty', 'Friendship & Loyalty', 'Ambition & Power'],
    speaker: 'King Henry V',
    listener: 'Westmorland and the English Army',
    location: 'Act IV, Scene 3, lines 60-67',
    modernTranslation: `We are a small group, a fortunate few, a true band of brothers. Anyone who bleeds with me today becomes my brother, no matter how humble his social standing; today's fight will raise his social rank. And men back in England lying comfortably in bed will regret that they weren't here with us, feeling ashamed of their manhood whenever someone talks about fighting beside us on Saint Crispin's Day.`,
    archaicWords: [
      { word: "ne'er so vile", definition: "No matter how low-born or humble." },
      { word: "gentle his condition", definition: "Elevate his social rank to nobleman." },
      { word: "hold their manhoods cheap", definition: "Feel lesser or inferior in bravery." }
    ],
    literaryContext: {
      summary: "King Henry V delivers a legendary motivational speech to his outnumbered troops on the morning of the Battle of Agincourt.",
      dramaticSituation: "The exhausted, disease-ridden English army faces a vastly superior French force on Saint Crispin's Day. Lord Westmorland wishes they had ten thousand more soldiers, prompting Henry's speech.",
      characterMotivation: "Henry reframes overwhelming odds into a glorious privilege, forging aristocratic and common soldiers into a unified brotherhood bound by shared honor.",
      literaryDevices: "Anaphora ('We few, we happy few'); democratic rhetoric ('gentle his condition'); powerful emotional appeal to legacy and honor.",
      historicalBackground: "The 1415 Battle of Agincourt was a pivotal English victory in the Hundred Years' War. Shakespeare wrote this speech during the reign of Elizabeth I to stoke national unity.",
      keyTakeaway: "The ultimate rally cry on brotherhood, leadership, and transforming adversity into immortal honor."
    },
    popularity: 96
  },
  {
    id: 'merchant-venice-mercy',
    quote: `The quality of mercy is not strain'd,
It droppeth as the gentle rain from heaven
Upon the place beneath: it is twice blest;
It blesseth him that gives and him that takes:
'Tis mightiest in the mightiest: it becomes
The throned monarch better than his crown;
His sceptre shows the force of temporal power...
But mercy is above this sceptred sway;
It is enthroned in the hearts of kings,
It is an attribute to God himself.`,
    play: 'The Merchant of Venice',
    category: 'Comedy',
    subjects: ['Honor & Duty', 'Human Nature & Madness', 'Fate & Free Will'],
    speaker: 'Portia (disguised as Balthazar)',
    listener: 'Shylock, Antonio, and the Venetian Court',
    location: 'Act IV, Scene 1, lines 184-197',
    modernTranslation: `Mercy cannot be forced; it falls freely like soft rain from the sky onto the earth below. Mercy brings a double blessing: it blesses the person who shows it and the person who receives it. It is most majestic when displayed by those with the greatest power. It suits a crowned king even better than his crown. A king's rod represents earthly power, but mercy is higher than royal power—it lives in the hearts of rulers and is a divine quality of God Himself.`,
    archaicWords: [
      { word: "strain'd", definition: "Forced, constrained, compelled." },
      { word: "becomes", definition: "Suits or enhances the appearance of." },
      { word: "temporal", definition: "Earthly, worldly (as opposed to eternal)." },
      { word: "sceptred sway", definition: "Royal rule represented by a king's staff." }
    ],
    literaryContext: {
      summary: "Portia, disguised as a young lawyer, appeals to Shylock to show compassion to Antonio rather than demanding his literal pound of flesh.",
      dramaticSituation: "In the Venetian court, Shylock demands execution of his bond against Antonio. Portia arrives disguised as a legal scholar to mediate the trial.",
      characterMotivation: "Portia attempts to resolve the conflict through moral persuasion before resorting to legal loopholes.",
      literaryDevices: "Simile comparing mercy to gentle rain; divine analogy ('attribute to God himself'); contrast between temporal law and spiritual grace.",
      historicalBackground: "Explores the tension between strict legalism (Old Testament law) and Christian concepts of mercy and grace in Renaissance theology.",
      keyTakeaway: "An eloquent defense of compassion, highlighting that true power lies not in vengeance or strict enforcement, but in mercy."
    },
    popularity: 93
  },
  {
    id: 'midsummer-love-course',
    quote: `For aught that I could ever read,
Could ever hear by tale or history,
The course of true love never did run smooth;
But, either it was different in blood...
Or else misgraffed in respect of years...
Or else it stood upon the choice of friends...
Swift as a shadow, short as any dream;
Brief as the lightning in the collied night.`,
    play: "A Midsummer Night's Dream",
    category: 'Comedy',
    subjects: ['Love & Passion', 'Fate & Free Will', 'Nature & Cosmos'],
    speaker: 'Lysander',
    listener: 'Hermia',
    location: 'Act I, Scene 1, lines 132-145',
    modernTranslation: `From everything I've ever read, heard in stories, or learned from history, the path of true love has never been smooth or easy. There's always an obstacle: either the lovers were from different social classes, or their ages didn't match, or their parents disapproved. True love is as fleeting as a shadow, short as a dream, and quick as lightning in the dark night sky.`,
    archaicWords: [
      { word: "aught", definition: "Anything at all." },
      { word: "misgraffed", definition: "Badly matched or grafted together." },
      { word: "collied", definition: "Dark, murky, blackened (like coal)." }
    ],
    literaryContext: {
      summary: "Lysander comforts Hermia after her father demands she marry Demetrius on pain of death or life in a convent.",
      dramaticSituation: "Duke Theseus has ordered Hermia to obey her father Egeus. Lysander and Hermia are left alone in distress and decide to flee Athens into the magical forest.",
      characterMotivation: "Lysander reassures Hermia that love's hardships are universal, preparing her for their romantic escape.",
      literaryDevices: "Famous proverbial romantic maxim ('course of true love never did run smooth'); rapid similes ('shadow', 'dream', 'lightning').",
      historicalBackground: "Reflects classical romantic tropes from Ovid's Metamorphoses, which Shakespeare drew upon heavily for his comedic plots.",
      keyTakeaway: "An immortal romantic truth acknowledging that authentic devotion must endure obstacles to thrive."
    },
    popularity: 92
  },
  {
    id: 'richard-iii-discontent',
    quote: `Now is the winter of our discontent
Made glorious summer by this sun of York;
And all the clouds that lour'd upon our house
In the deep bosom of the ocean buried.
Now are our brows bound with victorious wreaths;
Our bruised arms hung up for monuments;
Our stern alarums changed to merry meetings,
Our dreadful marches to delightful measures.`,
    play: 'Richard III',
    category: 'History',
    subjects: ['Ambition & Power', 'Jealousy & Betrayal', 'Honor & Duty'],
    speaker: 'Richard, Duke of Gloucester (later Richard III)',
    listener: 'Soliloquy',
    location: 'Act I, Scene 1, lines 1-8',
    modernTranslation: `Now the cold winter of our unhappiness has been turned into a bright summer by our king, the son of York; and all the dark storm clouds that hung over our family are buried deep in the ocean. Now our foreheads are crowned with victory wreaths, our battered weapons are hung up as trophies, our harsh war trumpets have changed to joyful parties, and our terrifying marches have turned to graceful dances.`,
    archaicWords: [
      { word: "lour'd", definition: "Lowered or frowned darkly." },
      { word: "sun of York", definition: "Pun on 'son' (King Edward IV) and the York family emblem (a blazing sun)." },
      { word: "alarums", definition: "Calls to arms or war trumpets." },
      { word: "measures", definition: "Stately dances." }
    ],
    literaryContext: {
      summary: "Richard opens the play setting the stage for his villainous plot to seize the throne of England.",
      dramaticSituation: "The Wars of the Roses have ended with victory for the House of York. While the court celebrates peace, the deformed Richard secretly plots to destroy his own family.",
      characterMotivation: "Bitter over his physical deformities and exclusion from romantic pleasures, Richard resolves 'to prove a villain' and manipulate his way to supreme power.",
      literaryDevices: "Pun on 'sun/son'; antithesis between war ('bruised arms', 'alarums') and peace ('wreaths', 'merry meetings').",
      historicalBackground: "Tudor historians portrayed Richard III as a Machiavellian tyrant to legitimize the ruling Tudor dynasty (Elizabeth I's grandfather defeated Richard at Bosworth Field).",
      keyTakeaway: "A chillingly brilliant opening soliloquy revealing how resentment and ambition can poison times of peace."
    },
    popularity: 94
  },
  {
    id: 'tempest-dreams',
    quote: `Our revels now are ended. These our actors,
As I foretold you, were all spirits and
Are melted into air, into thin air:
And, like the baseless fabric of this vision,
The cloud-capp'd towers, the gorgeous palaces,
The solemn temples, the great globe itself,
Yea, all which it inherit, shall dissolve
And, like this insubstantial pageant faded,
Leave not a rack behind. We are such stuff
As dreams are made on, and our little life
Is rounded with a sleep.`,
    play: 'The Tempest',
    category: 'Comedy',
    subjects: ['Time & Change', 'Mortality & Death', 'Nature & Cosmos', 'Fate & Free Will'],
    speaker: 'Prospero',
    listener: 'Ferdinand and Miranda',
    location: 'Act IV, Scene 1, lines 148-158',
    modernTranslation: `Our celebration has ended. These actors of ours were all spirits, just as I told you, and they have dissolved into air—into thin air. And just like the fragile material of this magical illusion, high towers touching the clouds, magnificent palaces, sacred temples, and the huge Earth itself—yes, everything on it—will completely dissolve. Like this phantom show fading away, it won't leave even a wisp of smoke behind. We are made of the exact same stuff that dreams are made of, and our brief life is surrounded by sleep.`,
    archaicWords: [
      { word: "revels", definition: "Festivities, magical entertainments." },
      { word: "baseless", definition: "Without physical foundation; imaginary." },
      { word: "insubstantial pageant", definition: "Illusionary theatrical show without solid substance." },
      { word: "rack", definition: "A wispy cloud or fragment of smoke." }
    ],
    literaryContext: {
      summary: "Prospero dismisses his magical masque entertainment, reflecting on the impermanence of illusion, art, and human life.",
      dramaticSituation: "Prospero creates a magical pageant celebrating Ferdinand and Miranda's betrothal, but suddenly remembers Caliban's conspiracy against his life and abruptly halts the magic.",
      characterMotivation: "Prospero realizes that magic and earthly power are temporary, preparing to give up his magic staff and return to mortal life in Milan.",
      literaryDevices: "Double meaning of 'the great globe itself' (referring both to planet Earth and Shakespeare's Globe Theatre); metaphysical dream metaphor.",
      historicalBackground: "Widely regarded as Shakespeare's personal farewell to the theater, written near the end of his career before retiring to Stratford-upon-Avon.",
      keyTakeaway: "A poetic masterpiece on impermanence, art, and the magical transience of human existence."
    },
    popularity: 95
  },
  {
    id: 'sonnet-18-summer',
    quote: `Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date...
But thy eternal summer shall not fade
Nor lose possession of that fair thou ow'st;
Nor shall Death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st:
So long as men can breathe or eyes can see,
So long lives this and this gives life to thee.`,
    play: 'Sonnet 18',
    category: 'Sonnet',
    subjects: ['Love & Passion', 'Time & Change', 'Nature & Cosmos'],
    speaker: 'The Poet',
    listener: 'The Fair Youth',
    location: 'Lines 1-4, 9-14',
    modernTranslation: `Should I compare you to a summer day? You are much more lovely and more constant. Rough winds shake the sweet flowers of May, and summer passes far too quickly. But your beauty's summer will never fade, nor will you lose the beauty you possess. Death will never boast that you wander in his dark shadow, because you will live forever in these poetic verses. As long as humans breathe or eyes can see, this poem will live on and give eternal life to you.`,
    archaicWords: [
      { word: "temperate", definition: "Gentle, calm, balanced, constant." },
      { word: "lease", definition: "Duration or allotted period of time." },
      { word: "fair thou ow'st", definition: "Beauty that you possess." }
    ],
    literaryContext: {
      summary: "The speaker immortalizes his beloved's beauty through the power of poetry, triumphing over time and death.",
      dramaticSituation: "Part of Shakespeare's 154 sonnets. The speaker reflects on how nature's beauty is fleeting, but art can confer immortality.",
      characterMotivation: "Driven by intense affection and a desire to preserve his subject's youth against the ravages of time.",
      literaryDevices: "Shakespearean sonnet form (ABAB CDCD EFEF GG); personification of Death and Summer; meta-poetic climax.",
      historicalBackground: "Published in 1609. The Renaissance belief in 'immortal verse' was a central theme among European poets.",
      keyTakeaway: "An enduring celebration of love and the unique power of art to defeat mortality."
    },
    popularity: 98
  },
  {
    id: 'sonnet-116-love',
    quote: `Let me not to the marriage of true minds
Admit impediments. Love is not love
Which alters when it alteration finds,
Or bends with the remover to remove:
O no! it is an ever-fixed mark
That looks on tempests and is never shaken;
It is the star to every wand'ring bark,
Whose worth's unknown, although his height be taken.
Love's not Time's fool, though rosy lips and cheeks
Within his bending sickle's compass come;
Love alters not with his brief hours and weeks,
But bears it out even to the edge of doom.`,
    play: 'Sonnet 116',
    category: 'Sonnet',
    subjects: ['Love & Passion', 'Time & Change', 'Friendship & Loyalty'],
    speaker: 'The Poet',
    listener: 'Universal Reader',
    location: 'Lines 1-12',
    modernTranslation: `Let me never admit that anything can get in the way of two true minds coming together. Love isn't real love if it changes whenever circumstances change, or if it fades when someone tries to pull away. Oh no! True love is a permanent lighthouse that stands through storms and is never shaken. It is the North Star guiding every lost ship—its value is immeasurable even if scientists can measure its position. Love isn't controlled by Time, even though youth and beauty fall under Time's sharp scythe. True love doesn't change over brief days and weeks, but lasts all the way to the end of time itself.`,
    archaicWords: [
      { word: "impediments", definition: "Obstacles, barriers, or legal hindrances." },
      { word: "ever-fixed mark", definition: "A permanent sea-mark or lighthouse." },
      { word: "bark", definition: "A sailing ship." },
      { word: "sickle's compass", definition: "The curved reach of Father Time's scythe." },
      { word: "edge of doom", definition: "Doomsday or the end of the world." }
    ],
    literaryContext: {
      summary: "A passionate definition of ideal, steadfast love that resists time, age, and circumstance.",
      dramaticSituation: "A solemn, philosophical meditation on the unshakeable nature of genuine love.",
      characterMotivation: "The poet seeks to define true devotion in its highest form, setting a standard against counterfeit emotion.",
      literaryDevices: "Nautical navigation metaphor ('star to every wand'ring bark'); personification of Time with his scythe; strong spatial imagery.",
      historicalBackground: "The phrase 'marriage of true minds' echoes the Anglican Book of Common Prayer marriage liturgy.",
      keyTakeaway: "The classic definition of unconditional, eternal love that stands unyielding against trials."
    },
    popularity: 97
  },
  {
    id: 'king-lear-serpent',
    quote: `Hear, nature, hear; dear goddess, hear!
Suspend thy purpose, if thou didst intend
To make this creature fruitful!
Into her womb convey sterility...
If she must teem,
Create her child of spleen; that it may live,
And be a thwart disnatur'd torment to her!
How sharper than a serpent's tooth it is
To have a thankless child!`,
    play: 'King Lear',
    category: 'Tragedy',
    subjects: ['Grief & Sorrow', 'Human Nature & Madness', 'Nature & Cosmos', 'Honor & Duty'],
    speaker: 'King Lear',
    listener: 'Goneril, Albany, and Nature',
    location: 'Act I, Scene 4, lines 275-288',
    modernTranslation: `Listen, Nature, listen! Dear goddess, hear me! Cancel your plans if you ever intended to make this woman fertile! Send sterility into her womb... And if she must give birth, let her child be filled with malice, so that it grows up to be a twisted, unnatural torture to her! Oh, how much sharper than a venomous snake's fangs it is to have an ungrateful child!`,
    archaicWords: [
      { word: "teem", definition: "Give birth or breed." },
      { word: "spleen", definition: "Malice, anger, bad temper." },
      { word: "thwart disnatur'd", definition: "Perverse, twisted, unnatural." }
    ],
    literaryContext: {
      summary: "Lear curses his eldest daughter Goneril after she reduces his retinue and treats him with cold contempt.",
      dramaticSituation: "Lear has foolishly divided his kingdom between Goneril and Regan, banishing Cordelia. Once Goneril gains power, she strips Lear of his authority and disrespects him, driving Lear toward madness.",
      characterMotivation: "Lear feels betrayed by his own flesh and blood, calling upon pagan forces of Nature to avenge his shattered pride.",
      literaryDevices: "Venomous snake metaphor ('serpent's tooth'); apostrophe invoking Nature; fierce hyperbole.",
      historicalBackground: "Reflects ancient British myth and Jacobean family hierarchy where filial ingratitude was viewed as a violation of cosmic order.",
      keyTakeaway: "A raw, agonizing cry on betrayal, parent-child conflict, and the agony of ingratitude."
    },
    popularity: 91
  },
  {
    id: 'hamlet-brevity',
    quote: `Therefore, since brevity is the soul of wit,
And tediousness the limbs and outward flourishes,
I will be brief: your noble son is mad:
Mad call I it; for, to define true madness,
What is't but to be nothing else but mad?`,
    play: 'Hamlet',
    category: 'Tragedy',
    subjects: ['Foolery & Wit', 'Human Nature & Madness'],
    speaker: 'Polonius',
    listener: 'King Claudius and Queen Gertrude',
    location: 'Act II, Scene 2, lines 90-94',
    modernTranslation: `Therefore, since conciseness is the essence of true wisdom and intelligence, and rambling is just meaningless decoration, I will get right to the point: your noble son Hamlet is insane. I call it madness, because to define true madness, what else is it except being completely out of one's mind?`,
    archaicWords: [
      { word: "brevity", definition: "Shortness of time, conciseness in speech." },
      { word: "wit", definition: "Intellect, wisdom, cleverness." },
      { word: "tediousness", definition: "Boresome, overly long speech." }
    ],
    literaryContext: {
      summary: "Polonius ironically preaches the importance of brevity while giving an absurdly long-winded report about Hamlet's madness.",
      dramaticSituation: "Polonius comes to inform King Claudius and Queen Gertrude that Hamlet has gone mad, bringing love letters Hamlet wrote to Ophelia as proof.",
      characterMotivation: "Polonius wants to impress the King and Queen with his pompous intellect and political utility.",
      literaryDevices: "Dramatic irony (Polonius claims brevity is key while being extremely long-winded); tautology ('What is't but to be nothing else but mad').",
      historicalBackground: "Polonius represents the verbose, overly calculating court counselors common in Renaissance political satire.",
      keyTakeaway: "Coined the famous phrase 'brevity is the soul of wit'—reminding us that true insight is clear and concise."
    },
    popularity: 95
  },
  {
    id: 'hamlet-polonius-true',
    quote: `This above all: to thine own self be true,
And it must follow, as the night the day,
Thou canst not then be false to any man.
Farewell: my blessing season this in thee!`,
    play: 'Hamlet',
    category: 'Tragedy',
    subjects: ['Honor & Duty', 'Human Nature & Madness', 'Friendship & Loyalty'],
    speaker: 'Polonius',
    listener: 'Laertes',
    location: 'Act I, Scene 3, lines 78-81',
    modernTranslation: `And above everything else: be true to yourself and your own values. If you do that, then just as surely as night follows day, you won't be false or deceptive to anyone else. Goodbye; may my blessing help this advice sink into your heart!`,
    archaicWords: [
      { word: "thine own", definition: "Your own." },
      { word: "canst not", definition: "Cannot." },
      { word: "season this", definition: "Ripen or make fruitful in you." }
    ],
    literaryContext: {
      summary: "Polonius gives parting fatherly advice to his son Laertes as Laertes prepares to sail to France.",
      dramaticSituation: "Laertes is leaving Elsinore for Paris. Polonius dispenses a series of moral aphorisms on money, clothing, friendship, and personal integrity.",
      characterMotivation: "Polonius wants his son to maintain a respectable reputation in French society so as not to bring embarrassment upon their family name.",
      literaryDevices: "Natural simile ('as the night the day'); imperative didactic tone; moral aphorism.",
      historicalBackground: "Echoes classical conduct manuals (like Castiglione's Book of the Courtier) that prescribed moral rules for young gentlemen.",
      keyTakeaway: "A timeless moral lesson on authenticity, personal integrity, and living true to one's values."
    },
    popularity: 98
  },
  {
    id: 'romeo-juliet-light',
    quote: `But, soft! what light through yonder window breaks?
It is the east, and Juliet is the sun.
Arise, fair sun, and kill the envious moon,
Who is already sick and pale with grief,
That thou her maid art far more fair than she.`,
    play: 'Romeo and Juliet',
    category: 'Tragedy',
    subjects: ['Love & Passion', 'Nature & Cosmos'],
    speaker: 'Romeo',
    listener: 'Soliloquy (observing Juliet)',
    location: 'Act II, Scene 2, lines 2-6',
    modernTranslation: `Quiet! What light is breaking through that window over there? It's the east, and Juliet is the rising sun! Rise up, beautiful sun, and banish the jealous moon, who is already pale and sick with envy because you, her maiden, are so much more beautiful than she is.`,
    archaicWords: [
      { word: "soft", definition: "Wait, hold on, or speak softly." },
      { word: "yonder", definition: "Over there in the distance." },
      { word: "fair", definition: "Beautiful, lovely." }
    ],
    literaryContext: {
      summary: "Romeo catches sight of Juliet at her balcony and breaks into an ecstatic, poetic description comparing her to the sun.",
      dramaticSituation: "After the Capulet feast, Romeo sneaks into the Capulet orchard at night. Juliet appears on her high balcony, bathed in light.",
      characterMotivation: "Romeo is consumed by transcendent, intoxicating romantic adoration for Juliet.",
      literaryDevices: "Extended celestial metaphor (Juliet as the sun, Diana/moon as jealous); light versus darkness imagery.",
      historicalBackground: "Petrarchan poetry tradition heavily relied on solar and celestial metaphors to praise a beloved's radiant beauty.",
      keyTakeaway: "One of the most famous romantic openings in literature, capturing the dazzling illumination of first love."
    },
    popularity: 99
  },
  {
    id: 'julius-caesar-friends',
    quote: `Friends, Romans, countrymen, lend me your ears;
I come to bury Caesar, not to praise him.
The evil that men do lives after them;
The good is oft interred with their bones;
So let it be with Caesar. The noble Brutus
Hath told you Caesar was ambitious:
If it were so, it was a grievous fault,
And grievously hath Caesar answer'd it.`,
    play: 'Julius Caesar',
    category: 'History',
    subjects: ['Honor & Duty', 'Ambition & Power', 'Friendship & Loyalty'],
    speaker: 'Mark Antony',
    listener: 'The Roman Citizens',
    location: 'Act III, Scene 2, lines 73-80',
    modernTranslation: `Friends, fellow Romans, countrymen, listen to me closely; I have come here to bury Caesar, not to deliver a speech praising him. The bad things people do are remembered long after they die, while the good they did is often buried with their bones. Let it be the same with Caesar. The noble Brutus told you Caesar was dangerously ambitious. If that was true, it was a terrible flaw, and Caesar has paid a terrible price for it.`,
    archaicWords: [
      { word: "interred", definition: "Buried in the earth." },
      { word: "oft", definition: "Often." },
      { word: "grievous", definition: "Severe, terrible, causing great sorrow." }
    ],
    literaryContext: {
      summary: "Mark Antony begins his funeral oration, subtly turning the Roman mob against Brutus and the conspirators.",
      dramaticSituation: "Caesar has been assassinated. Brutus has just spoken to the crowd, convincing them that Caesar's murder was necessary. Antony steps up holding Caesar's blood-stained cloak.",
      characterMotivation: "Antony seeks to incite a violent rebellion against Brutus and Cassio without openly violating his promise to Brutus not to blame the conspirators.",
      literaryDevices: "Irony ('The noble Brutus'); rhetorical repetition; masterly crowd psychology.",
      historicalBackground: "Draws on Plutarch's Lives and classical Roman rhetoric, showing how public speeches can sway political destiny.",
      keyTakeaway: "A masterpiece of political rhetoric, showing how ironical praise and emotional appeals can sway an entire populace."
    },
    popularity: 98
  },
  {
    id: 'othello-loved-not-wisely',
    quote: `I pray you, in your letters,
When you shall these unlucky deeds relate,
Speak of me as I am; nothing extenuate,
Nor set down aught in malice: then must you speak
Of one that loved not wisely but too well;
Of one not easily jealous, but being wrought,
Perplex'd in the extreme; of one whose hand,
Like the base Indian, threw a pearl away
Richer than all his tribe.`,
    play: 'Othello',
    category: 'Tragedy',
    subjects: ['Jealousy & Betrayal', 'Love & Passion', 'Grief & Sorrow', 'Honor & Duty'],
    speaker: 'Othello',
    listener: 'Lodovico, Cassio, and the Venetian Officers',
    location: 'Act V, Scene 2, lines 340-348',
    modernTranslation: `I beg you, in your official reports when you describe these tragic events, describe me exactly as I am. Don't make excuses for me, but don't write anything out of hatred either. You must speak of a man who loved not wisely, but too passionately; a man who was not naturally jealous, but once manipulated, became utterly confused and tormented; a man who, like a foolish tribesman, threw away a pearl far more valuable than his whole nation.`,
    archaicWords: [
      { word: "extenuate", definition: "Lessen the seriousness of a crime with excuses." },
      { word: "wrought", definition: "Worked upon, manipulated, stirred up." },
      { word: "perplex'd", definition: "Confused, mentally tormented, bewildered." }
    ],
    literaryContext: {
      summary: "Othello's final speech before taking his own life after realizing Desdemona was completely innocent.",
      dramaticSituation: "Desdemona lies dead. Emilia has exposed Iago's evil plot with the handkerchief. Othello realizes he was deceived into murdering his pure wife.",
      characterMotivation: "Othello wishes to reclaim his tragic dignity and ensure his legacy is judged truthfully, acknowledging his terrible mistake.",
      literaryDevices: "Simile comparing Desdemona to a priceless pearl ('threw a pearl away'); poignant self-assessment ('loved not wisely but too well').",
      historicalBackground: "Reflects the tragic hero's anagnorisis (moment of critical discovery and realization) in classical tragedy.",
      keyTakeaway: "A heartbreaking final statement on the tragedy of misplaced trust and devastating remorse."
    },
    popularity: 96
  },
  {
    id: 'twelfth-night-greatness',
    quote: `Be not afraid of greatness:
some are born great,
some achieve greatness,
and some have greatness thrust upon 'em.
Thy fates open their hands; let thy blood and spirit embrace them.`,
    play: 'Twelfth Night',
    category: 'Comedy',
    subjects: ['Ambition & Power', 'Foolery & Wit', 'Fate & Free Will'],
    speaker: 'Malvolio (reading Maria\'s forged letter)',
    listener: 'Soliloquy (Toby, Andrew, and Fabian watching hidden)',
    location: 'Act II, Scene 5, lines 140-144',
    modernTranslation: `Don't be afraid of high status and greatness: some people are born into royal greatness, some achieve greatness through their own hard work, and some have greatness forced upon them. Your destiny is opening its hands to you; let your courageous spirit embrace the opportunity!`,
    archaicWords: [
      { word: "thrust upon 'em", definition: "Forced or placed upon them." },
      { word: "fates", definition: "Destiny or cosmic forces." }
    ],
    literaryContext: {
      summary: "The arrogant steward Malvolio reads a forged love letter, believing his mistress Countess Olivia is madly in love with him.",
      dramaticSituation: "Maria has written a fake love letter in Olivia's handwriting and dropped it in the garden path to prank the pompous, puritanical Malvolio.",
      characterMotivation: "Malvolio's absurd social ambition and vanity blind him to the joke, leading him to believe he is destined to become a nobleman.",
      literaryDevices: "Tripartite parallel structure ('some are born great...'); dramatic irony; comedic satire on social climbing.",
      historicalBackground: "Satirizes rigid Elizabethan class structures and puritanical arrogance through Malvolio's delusions of grandeur.",
      keyTakeaway: "An iconic quote often quoted seriously, though originally written as a comedic trick on social pretension."
    },
    popularity: 97
  }
];

