import { useState, useEffect, useRef } from "react";

// ══════════════════════════════════════════════════════════════════
//  QUESTION BANK
// ══════════════════════════════════════════════════════════════════

const T1_REASONING = [
  { id:"R1", q:"If PENCIL → QFODJM, then ERASER → ?", opts:["FSBSFT","FSBSFS","FTBTFS","FSBQFS"], ans:1 },
  { id:"R2", q:"Odd one out: 17, 23, 31, 37, 39", opts:["17","31","37","39"], ans:3 },
  { id:"R3", q:"Pointing to a man, Asha said 'His mother is the only daughter of my mother.' How is Asha related to the man?", opts:["Grandmother","Mother","Aunt","Sister"], ans:1 },
  { id:"R4", q:"Series: 3, 8, 15, 24, 35, ?", opts:["45","46","48","50"], ans:2 },
  { id:"R5", q:"If '+' = '÷', '÷' = '−', '−' = '×', '×' = '+', then 15 + 3 − 4 × 2 ÷ 1 = ?", opts:["18","19","21","25"], ans:1 },
  { id:"R6", q:"Book : Library :: Painting : ?", opts:["Museum","Gallery","Canvas","Artist"], ans:1 },
  { id:"R7", q:"Complete: Z, X, V, T, R, ?", opts:["O","P","Q","S"], ans:1 },
  { id:"R8", q:"A cube painted red on all faces is cut into 27 small cubes. How many have exactly 2 faces painted?", opts:["8","12","16","4"], ans:1 },
  { id:"R9", q:"If South-East becomes North, what does North-East become?", opts:["South","West","North-West","South-West"], ans:1 },
  { id:"R10", q:"A is 40 m south of B. C is 40 m east of B. D is 20 m north of C. Distance of A from D?", opts:["60 m","20√10 m","50 m","40√2 m"], ans:1 },
  { id:"R11", q:"Statements: All cats are dogs. All dogs are birds. Conclusion I: All cats are birds. Conclusion II: All birds are cats.", opts:["Only I","Only II","Both","Neither"], ans:0 },
  { id:"R12", q:"How many triangles in a regular hexagon with all diagonals drawn?", opts:["18","24","36","48"], ans:1 },
  { id:"R13", q:"Water image of '2026':", opts:["9097","2026 inverted","6202","2026"], ans:1 },
  { id:"R14", q:"If 5×3=28, 7×4=46, then 9×5=?", opts:["68","72","64","56"], ans:0 },
  { id:"R15", q:"Select odd pair: (144,12),(256,16),(225,15),(198,14)", opts:["(144,12)","(256,16)","(225,15)","(198,14)"], ans:3 },
  { id:"R16", q:"Clock shows 3:25. Angle between minute and hour hand?", opts:["47.5°","52.5°","55°","57.5°"], ans:1 },
  { id:"R17", q:"Day before yesterday was Thursday. What day is day after tomorrow?", opts:["Monday","Sunday","Tuesday","Wednesday"], ans:0 },
  { id:"R18", q:"Which word CANNOT be made from 'EXAMINATION'?", opts:["MOTION","NATION","STATION","MATIN"], ans:2 },
  { id:"R19", q:"Arrange: 1-Seed, 2-Plant, 3-Fruit, 4-Flower, 5-Tree", opts:["1,2,3,4,5","1,2,5,4,3","1,5,2,4,3","1,2,4,5,3"], ans:1 },
  { id:"R20", q:"If 'MANGO' is coded as 'NBOHP', then 'GRAPE' is coded as?", opts:["HSBQF","HSBRF","ITBQF","HSBPF"], ans:0 },
  { id:"R21", q:"A person moves 3 km East, then 4 km North. Net displacement from start?", opts:["5 km","7 km","6 km","8 km"], ans:0 },
  { id:"R22", q:"Mirror image of 'EDUCATION' when mirror is on right:", opts:["NOITACUDE","UOCATIDEN","EDNOITACU","EITACUDNO"], ans:0 },
  { id:"R23", q:"Find missing number: 6:222 :: 7:?", opts:["336","343","349","350"], ans:0 },
  { id:"R24", q:"If 1 is opposite 6, 2 opposite 5, 3 opposite 4, when 2 is on top and 3 faces you, what is opposite 4?", opts:["1","3","5","6"], ans:1 },
  { id:"R25", q:"Logical order: 1-Diagnosis, 2-Symptoms, 3-Treatment, 4-Recovery, 5-Illness", opts:["2,5,1,3,4","5,2,1,3,4","2,1,5,3,4","1,2,5,3,4"], ans:0 },
];

const T1_GK = [
  { id:"G1", q:"Which Article of the Indian Constitution abolishes 'untouchability'?", opts:["Art 14","Art 15","Art 17","Art 19"], ans:2 },
  { id:"G2", q:"'Doctrine of Lapse' was introduced by:", opts:["Lord Dalhousie","Lord Curzon","Lord Wellesley","Lord Rippon"], ans:0 },
  { id:"G3", q:"Which planet is known as the 'Morning Star'?", opts:["Mars","Jupiter","Venus","Mercury"], ans:2 },
  { id:"G4", q:"Chemical formula of Baking Soda:", opts:["Na₂CO₃","NaHCO₃","NaCl","NaOH"], ans:1 },
  { id:"G5", q:"Who wrote 'Discovery of India'?", opts:["Mahatma Gandhi","B.R. Ambedkar","Jawaharlal Nehru","Subhas Chandra Bose"], ans:2 },
  { id:"G6", q:"Fundamental Duties are in which Part of the Constitution?", opts:["Part III","Part IV","Part IV-A","Part V"], ans:2 },
  { id:"G7", q:"Photosynthesis takes place in:", opts:["Mitochondria","Ribosome","Chloroplast","Nucleus"], ans:2 },
  { id:"G8", q:"Longest river in India:", opts:["Godavari","Yamuna","Ganga","Indus"], ans:2 },
  { id:"G9", q:"'Chipko Movement' was related to:", opts:["Water Conservation","Forest Conservation","Soil Conservation","Animal Conservation"], ans:1 },
  { id:"G10", q:"Author of 'Wings of Fire':", opts:["Amartya Sen","A.P.J. Abdul Kalam","Ratan Tata","Narayan Murthy"], ans:1 },
  { id:"G11", q:"Newton's Second Law of Motion defines:", opts:["Inertia","Force","Momentum","Acceleration"], ans:1 },
  { id:"G12", q:"State with longest coastline in India:", opts:["Kerala","Tamil Nadu","Andhra Pradesh","Gujarat"], ans:3 },
  { id:"G13", q:"Right to Education Act was passed in:", opts:["2005","2007","2009","2011"], ans:2 },
  { id:"G14", q:"Headquarters of ISRO is in:", opts:["Mumbai","Ahmedabad","Bengaluru","Hyderabad"], ans:2 },
  { id:"G15", q:"Gas that causes Greenhouse Effect most significantly:", opts:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], ans:2 },
  { id:"G16", q:"Preamble of Indian Constitution was amended in:", opts:["1952","1962","1976","1984"], ans:2 },
  { id:"G17", q:"Deficiency of Vitamin D causes:", opts:["Scurvy","Rickets","Pellagra","Beriberi"], ans:1 },
  { id:"G18", q:"Battle of Plassey was fought in:", opts:["1757","1761","1764","1775"], ans:0 },
  { id:"G19", q:"Article dealing with Election Commission of India:", opts:["Art 315","Art 324","Art 330","Art 343"], ans:1 },
  { id:"G20", q:"Kudankulam Nuclear Power Plant is in:", opts:["Karnataka","Gujarat","Tamil Nadu","Maharashtra"], ans:2 },
  { id:"G21", q:"Who invented the World Wide Web?", opts:["Bill Gates","Tim Berners-Lee","Vint Cerf","Steve Jobs"], ans:1 },
  { id:"G22", q:"GDP stands for:", opts:["Gross Domestic Product","General Domestic Product","Gross Development Product","General Development Product"], ans:0 },
  { id:"G23", q:"Tropic of Cancer passes through how many Indian states?", opts:["6","7","8","9"], ans:2 },
  { id:"G24", q:"Which is the highest civilian award in India?", opts:["Padma Vibhushan","Bharat Ratna","Padma Bhushan","Padma Shri"], ans:1 },
  { id:"G25", q:"'Silent Valley' national park is in:", opts:["Karnataka","Kerala","Tamil Nadu","Andhra Pradesh"], ans:1 },
];

const T1_QUANT = [
  { id:"Q1", q:"A train 150m long passes a pole in 15 sec. Its speed is:", opts:["10 m/s","36 km/h","Both (a) & (b)","45 km/h"], ans:2 },
  { id:"Q2", q:"√(0.0064) = ?", opts:["0.008","0.08","0.8","8"], ans:1 },
  { id:"Q3", q:"Shopkeeper buys for ₹800, sells for ₹1000. Profit %:", opts:["20%","25%","15%","30%"], ans:1 },
  { id:"Q4", q:"If 3x+5y=11 and xy=2, find 9x²+25y².", opts:["61","81","91","101"], ans:0 },
  { id:"Q5", q:"A does work in 12 days, B in 15 days. Together in how many days?", opts:["6⅔","7","7½","8"], ans:0 },
  { id:"Q6", q:"SI on ₹5000 at 8% p.a. for 3 years:", opts:["₹1000","₹1200","₹1500","₹2000"], ans:1 },
  { id:"Q7", q:"Average of 5 consecutive odd numbers is 11. Largest number:", opts:["13","15","17","11"], ans:1 },
  { id:"Q8", q:"Angles of a triangle are in ratio 3:4:5. Largest angle:", opts:["60°","75°","80°","90°"], ans:1 },
  { id:"Q9", q:"Area of circle is 616 cm². Its circumference (π=22/7):", opts:["78 cm","88 cm","98 cm","108 cm"], ans:1 },
  { id:"Q10", q:"If x + 1/x = 5, find x² + 1/x².", opts:["23","25","27","31"], ans:0 },
  { id:"Q11", q:"CI on ₹10,000 at 10% p.a. for 2 years:", opts:["₹2000","₹2100","₹2200","₹2500"], ans:1 },
  { id:"Q12", q:"If sin θ = 3/5, find cos θ.", opts:["4/5","3/4","5/4","5/3"], ans:0 },
  { id:"Q13", q:"Rice ₹60/kg mixed with ₹80/kg to get ₹70/kg. Ratio:", opts:["1:1","2:1","1:2","3:2"], ans:0 },
  { id:"Q14", q:"Volume of cone, radius=7cm, height=9cm (π=22/7):", opts:["426 cm³","462 cm³","468 cm³","480 cm³"], ans:1 },
  { id:"Q15", q:"HCF of 56, 84, and 126:", opts:["12","14","16","28"], ans:1 },
  { id:"Q16", q:"Pipes A & B fill tank in 20 & 30 min. C empties in 15 min. All 3 open, tank fills in:", opts:["60 min","90 min","120 min","Can't fill"], ans:2 },
  { id:"Q17", q:"A→B at 60 km/h, returns at 40 km/h. Average speed:", opts:["48 km/h","50 km/h","52 km/h","54 km/h"], ans:0 },
  { id:"Q18", q:"If (a+b)²=169 and ab=30, find a²+b².", opts:["99","109","119","129"], ans:1 },
  { id:"Q19", q:"Diagonal of square is 12√2 cm. Area:", opts:["72 cm²","100 cm²","144 cm²","288 cm²"], ans:2 },
  { id:"Q20", q:"tan 45° + cot 45° = ?", opts:["1","√2","2","2√2"], ans:2 },
  { id:"Q21", q:"20% of x = 15% of y, find x:y.", opts:["3:4","4:3","2:3","3:2"], ans:0 },
  { id:"Q22", q:"Data: 4,7,8,6,9,7,5,7. Mode:", opts:["6","7","8","9"], ans:1 },
  { id:"Q23", q:"A sum doubles in 5 years at SI. In how many years will it triple?", opts:["10","12","15","8"], ans:0 },
  { id:"Q24", q:"LCM of 12, 18, and 24:", opts:["48","72","36","96"], ans:1 },
  { id:"Q25", q:"If 5ˣ = 3125, then x =", opts:["4","5","6","3"], ans:1 },
];

const T1_ENGLISH = [
  { id:"E1", q:"Correct spelling:", opts:["Accomodation","Accommodation","Acommodation","Acomodation"], ans:1 },
  { id:"E2", q:"Antonym of BENEVOLENT:", opts:["Generous","Kind","Malevolent","Caring"], ans:2 },
  { id:"E3", q:"Synonym of EPHEMERAL:", opts:["Eternal","Transient","Robust","Ancient"], ans:1 },
  { id:"E4", q:"Error: 'She do not (A)/ know what (B)/ I am talking about (C)/ No error (D)'", opts:["A","B","C","No Error"], ans:0 },
  { id:"E5", q:"Fill in: 'He was accused ___ stealing.'", opts:["for","of","on","with"], ans:1 },
  { id:"E6", q:"Passive of 'They are building a new hospital':", opts:["A new hospital is built by them","A new hospital was being built","A new hospital is being built by them","A new hospital has been built"], ans:2 },
  { id:"E7", q:"He said, 'I am very tired.' (Indirect speech)", opts:["He said that he is very tired","He said that he was very tired","He said that he were very tired","He said that he had been tired"], ans:1 },
  { id:"E8", q:"One-word: 'A place where animals are kept for exhibition':", opts:["Aquarium","Sanctuary","Zoo","Aviary"], ans:2 },
  { id:"E9", q:"Idiom — 'To burn the midnight oil' means:", opts:["Waste resources","Work very hard late at night","Light a fire","Be lazy"], ans:1 },
  { id:"E10", q:"Correct sentence:", opts:["The news are bad","The news is bad","The news were bad","News are bad"], ans:1 },
  { id:"E11", q:"Fill in: 'Neither the boys nor the teacher ___ present.'", opts:["are","were","is","have"], ans:2 },
  { id:"E12", q:"Antonym of PROLIFIC:", opts:["Fertile","Creative","Barren","Productive"], ans:2 },
  { id:"E13", q:"Para-jumble correct order: Q-A letter in his mailbox. P-He opened it carefully. R-He was surprised. S-He read every word twice.", opts:["QPRS","PQSR","QPSR","PRQS"], ans:0 },
  { id:"E14", q:"Cloze: 'Success comes to those who ___ hard.'", opts:["plays","worked","work","working"], ans:2 },
  { id:"E15", q:"'Under the weather' means:", opts:["Standing in rain","Feeling unwell","During storm","Good weather"], ans:1 },
  { id:"E16", q:"Correct comparative: 'She is ___ than her sister.'", opts:["more intelligent","most intelligent","intelligenter","intelligently"], ans:0 },
  { id:"E17", q:"Identify the Gerund: 'Swimming is a good exercise.'", opts:["Swimming","good","exercise","is"], ans:0 },
  { id:"E18", q:"Synonym of GREGARIOUS:", opts:["Solitary","Social","Aggressive","Timid"], ans:1 },
  { id:"E19", q:"One-word: 'Fear of water':", opts:["Claustrophobia","Hydrophobia","Acrophobia","Xenophobia"], ans:1 },
  { id:"E20", q:"Sentence improvement: 'I have seen him yesterday.'", opts:["No improvement","I saw him yesterday","I had seen him yesterday","I have been seeing him yesterday"], ans:1 },
  { id:"E21", q:"Fill in: 'The committee ___ its decision.'", opts:["have announced","are announcing","has announced","were announced"], ans:2 },
  { id:"E22", q:"Antonym of VERBOSE:", opts:["Talkative","Concise","Garrulous","Wordy"], ans:1 },
  { id:"E23", q:"Idiom: 'To put the cart before the horse' means:", opts:["Working efficiently","Doing things in wrong order","Making quick progress","Helping others"], ans:1 },
  { id:"E24", q:"Spot error: 'She has been working here since (A)/ three years (B)/ and is dedicated. (C)/ No error (D)'", opts:["A","B","C","No Error"], ans:1 },
  { id:"E25", q:"Synonym of MAGNANIMOUS:", opts:["Petty","Generous","Selfish","Cruel"], ans:1 },
];

const T2_MATH = [
  { id:"M1", q:"If roots of x²−5x+k=0 are equal, find k.", opts:["25/4","5/4","25","5"], ans:0 },
  { id:"M2", q:"Area of equilateral triangle with side 8 cm:", opts:["16√3 cm²","32√3 cm²","8√3 cm²","24 cm²"], ans:0 },
  { id:"M3", q:"If tan θ = 4/3, find sin θ.", opts:["3/5","4/5","5/4","5/3"], ans:1 },
  { id:"M4", q:"CSA of cylinder, r=7cm, h=10cm (π=22/7):", opts:["440 cm²","460 cm²","480 cm²","500 cm²"], ans:0 },
  { id:"M5", q:"Median of: 3,7,5,1,9,2,6", opts:["5","6","7","4"], ans:0 },
  { id:"M6", q:"If x% of 400=60, find x.", opts:["15","12","18","20"], ans:0 },
  { id:"M7", q:"Probability of drawing an Ace from a standard deck:", opts:["1/13","4/52","1/4","Both (a) & (b)"], ans:3 },
  { id:"M8", q:"₹20,000 at 12% CI annually — amount after 2 years:", opts:["₹25,088","₹24,800","₹25,000","₹24,500"], ans:0 },
  { id:"M9", q:"Train 200m long at 72 km/h crosses bridge of 300m. Time?", opts:["25 sec","20 sec","30 sec","15 sec"], ans:0 },
  { id:"M10", q:"Two numbers in ratio 3:5. LCM=75. HCF=?", opts:["3","5","15","25"], ans:1 },
  { id:"M11", q:"Interior angle of regular polygon=135°. Number of sides:", opts:["6","8","10","12"], ans:1 },
  { id:"M12", q:"A tap fills tank in 6 hrs, another empties in 8 hrs. Net fill time:", opts:["24 hrs","20 hrs","18 hrs","12 hrs"], ans:0 },
  { id:"M13", q:"Perimeter of rhombus with diagonals 12cm and 16cm:", opts:["40 cm","48 cm","56 cm","60 cm"], ans:0 },
  { id:"M14", q:"If 4sin²θ=3, find θ.", opts:["30°","45°","60°","90°"], ans:2 },
  { id:"M15", q:"Ratio of volumes of cone and cylinder of same base and height:", opts:["1:2","1:3","2:3","3:1"], ans:1 },
  { id:"M16", q:"Find x if 2x−3(x−2)=10.", opts:["-4","4","-8","8"], ans:0 },
  { id:"M17", q:"Marked 25% above cost, 10% discount given. Profit %:", opts:["10.5%","12.5%","15%","17.5%"], ans:1 },
  { id:"M18", q:"Sum of exterior angles of any polygon:", opts:["180°","270°","360°","Depends on polygon"], ans:2 },
  { id:"M19", q:"Boat speed=15 km/h, stream=5 km/h. Upstream speed:", opts:["20 km/h","10 km/h","25 km/h","5 km/h"], ans:1 },
  { id:"M20", q:"Surface area of cube=96 cm². Volume:", opts:["64 cm³","32 cm³","128 cm³","48 cm³"], ans:0 },
  { id:"M21", q:"cos 0° + sin 90° = ?", opts:["0","1","2","√2"], ans:2 },
  { id:"M22", q:"Range of: 7,14,3,22,8,11", opts:["19","22","14","17"], ans:0 },
  { id:"M23", q:"Which is NOT a Pythagorean triplet?", opts:["(3,4,5)","(5,12,13)","(8,15,17)","(6,9,12)"], ans:3 },
  { id:"M24", q:"A+B finish in 10 days. B+C in 12. A+C in 15. All three together:", opts:["8","9⅔","10","11"], ans:1 },
  { id:"M25", q:"(a−b)²+(b−c)²+(c−a)² when a=5,b=3,c=1:", opts:["16","24","8","20"], ans:1 },
  { id:"M26", q:"Simplify: (2³×3²×5)/(6×10)", opts:["6","12","3","4"], ans:0 },
  { id:"M27", q:"x+1/x=5. Find x³+1/x³.", opts:["110","115","125","130"], ans:0 },
  { id:"M28", q:"A class of 40 has avg marks 52. Top scorer (90) excluded. New avg:", opts:["50","51","50.97","49.5"], ans:2 },
  { id:"M29", q:"Find the value of: sin²30° + cos²60° + tan²45°", opts:["1.5","2","2.5","1"], ans:1 },
  { id:"M30", q:"Curved surface area of a sphere with radius 7cm (π=22/7):", opts:["154 cm²","308 cm²","616 cm²","462 cm²"], ans:2 },
];

const T2_ENGLISH = [
  { id:"TE1", q:"'Economic growth without environmental protection is unsustainable.' Author's argument:", opts:["Economy > environment","Environment > economy","Both must balance","Growth is impossible"], ans:2 },
  { id:"TE2", q:"Most appropriate: 'The politician's speech was full of ___ (empty talk).'", opts:["Rhetoric","Soliloquy","Ballad","Epitaph"], ans:0 },
  { id:"TE3", q:"Antonym of REPUDIATE:", opts:["Deny","Reject","Embrace","Refuse"], ans:2 },
  { id:"TE4", q:"Correction: 'The data was analysed and it were found to be incorrect.'", opts:["data were analysed, it was found","data was analysed, it was found","data were analysed, it were found","No correction"], ans:1 },
  { id:"TE5", q:"Fill in: 'The judge acquitted him ___ all charges.'", opts:["from","of","on","against"], ans:1 },
  { id:"TE6", q:"Figure of speech: 'The wind whispered through the trees.'", opts:["Simile","Metaphor","Personification","Alliteration"], ans:2 },
  { id:"TE7", q:"One-word: 'A person who pretends to be what he is not':", opts:["Pedant","Hypocrite","Narcissist","Cynic"], ans:1 },
  { id:"TE8", q:"'I wish I ___ a millionaire.'", opts:["am","was","were","be"], ans:2 },
  { id:"TE9", q:"Active voice: 'The letter was written by him.'", opts:["He wrote the letter.","He has written the letter.","He writes the letter.","He had written the letter."], ans:0 },
  { id:"TE10", q:"Synonym of ACRIMONIOUS:", opts:["Sweet","Bitter","Pleasant","Mild"], ans:1 },
  { id:"TE11", q:"Antonym of TACITURN:", opts:["Silent","Reserved","Talkative","Shy"], ans:2 },
  { id:"TE12", q:"Fill in: 'He is too weak ___ walk.'", opts:["for","to","that","so as"], ans:1 },
  { id:"TE13", q:"Synonym of MAGNANIMOUS:", opts:["Petty","Generous","Selfish","Cruel"], ans:1 },
  { id:"TE14", q:"Correctly spelt word:", opts:["Occassion","Ocassion","Occasion","Occasiion"], ans:2 },
  { id:"TE15", q:"Para-jumble: P-It spread rapidly. Q-A fire broke out. R-Everyone evacuated. S-Help arrived.", opts:["QPRS","QRPS","PQRS","RQPS"], ans:0 },
  { id:"TE16", q:"Correct grammar: Neither he nor his friends ___", opts:["are responsible","is responsible","was responsible","were responsible"], ans:0 },
  { id:"TE17", q:"Idiom: 'Bite the bullet' means:", opts:["To eat slowly","To endure pain bravely","To shoot someone","To be aggressive"], ans:1 },
  { id:"TE18", q:"One-word: 'A government by the people':", opts:["Monarchy","Oligarchy","Democracy","Theocracy"], ans:2 },
  { id:"TE19", q:"Antonym of LOQUACIOUS:", opts:["Talkative","Verbose","Taciturn","Garrulous"], ans:2 },
  { id:"TE20", q:"'That honesty is the best policy ___ well known.'", opts:["what","which","is","are"], ans:2 },
];

const T2_GK = [
  { id:"GK1", q:"Which Schedule deals with languages recognized by the Constitution?", opts:["6th","7th","8th","9th"], ans:2 },
  { id:"GK2", q:"'Operation Flood' was related to:", opts:["Flood control","Milk production","Irrigation","River linking"], ans:1 },
  { id:"GK3", q:"The concept of 'Directive Principles' was borrowed from:", opts:["USA","Ireland","UK","Australia"], ans:1 },
  { id:"GK4", q:"Speed of light in vacuum (approximately):", opts:["3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s","3×10⁴ m/s"], ans:1 },
  { id:"GK5", q:"'Pradhan Mantri Jan Dhan Yojana' launched in:", opts:["2012","2013","2014","2015"], ans:2 },
  { id:"GK6", q:"Which High Court has jurisdiction over the most states?", opts:["Allahabad HC","Guwahati HC","Bombay HC","Calcutta HC"], ans:1 },
  { id:"GK7", q:"India's first satellite 'Aryabhata' was launched in:", opts:["1972","1975","1980","1984"], ans:1 },
  { id:"GK8", q:"The 'Rowlatt Act' was passed in:", opts:["1915","1917","1919","1921"], ans:2 },
  { id:"GK9", q:"Which metal is liquid at room temperature?", opts:["Iron","Mercury","Aluminium","Copper"], ans:1 },
  { id:"GK10", q:"The 'Green Revolution' in India is associated with:", opts:["M.S. Swaminathan","C.V. Raman","Homi Bhabha","Vikram Sarabhai"], ans:0 },
];

const T2_COMPUTER = [
  { id:"C1", q:"Full form of CPU:", opts:["Central Processing Unit","Computer Processing Unit","Central Program Unit","Central Processor Utility"], ans:0 },
  { id:"C2", q:"Which is NOT an input device?", opts:["Keyboard","Mouse","Monitor","Scanner"], ans:2 },
  { id:"C3", q:"What does HTTP stand for?", opts:["HyperText Transfer Protocol","High Transfer Text Protocol","HyperText Technical Protocol","High Text Transfer Protocol"], ans:0 },
  { id:"C4", q:"1 GB = ?", opts:["1024 KB","1024 MB","1000 MB","512 MB"], ans:1 },
  { id:"C5", q:"Which MS Office tool is used for presentations?", opts:["Word","Excel","PowerPoint","Access"], ans:2 },
  { id:"C6", q:"Keyboard shortcut to UNDO:", opts:["Ctrl+Z","Ctrl+Y","Ctrl+X","Ctrl+U"], ans:0 },
  { id:"C7", q:"VIRUS stands for:", opts:["Virtual Information Resources Under Seize","Vital Information Resources Under Seige","Virtual Integrated Resources Under System","None"], ans:1 },
  { id:"C8", q:"Which language is understood directly by the computer?", opts:["C++","Java","Machine Language","Assembly Language"], ans:2 },
  { id:"C9", q:"ROM stands for:", opts:["Read Only Memory","Random Only Memory","Read Output Memory","Random Output Memory"], ans:0 },
  { id:"C10", q:"What is the purpose of a Firewall?", opts:["Speed up internet","Protect from unauthorized access","Increase storage","Display graphics"], ans:1 },
];

// TIER 2 PAPER II — JSO Statistics
const T2_P2_STATS = [
  { id:"S1", q:"The mean of first 10 natural numbers is:", opts:["4.5","5","5.5","6"], ans:2 },
  { id:"S2", q:"Which measure of central tendency is most affected by extreme values?", opts:["Mean","Median","Mode","None"], ans:0 },
  { id:"S3", q:"Standard Deviation is the square root of:", opts:["Mean","Variance","Range","Coefficient of variation"], ans:1 },
  { id:"S4", q:"A coin is tossed 3 times. Probability of getting exactly 2 heads:", opts:["1/4","3/8","1/2","5/8"], ans:1 },
  { id:"S5", q:"If r=0, correlation between two variables is:", opts:["Perfect positive","Perfect negative","No correlation","Strong"], ans:2 },
  { id:"S6", q:"The formula for Karl Pearson's coefficient of correlation:", opts:["Σxy/n","Σxy/√(Σx²·Σy²)","Σd/n","None of these"], ans:1 },
  { id:"S7", q:"The sum of deviations from the mean is always:", opts:["1","−1","0","Undefined"], ans:2 },
  { id:"S8", q:"Which sampling is done without replacement?", opts:["Cluster","Stratified","Simple Random (SRSWOR)","Systematic"], ans:2 },
  { id:"S9", q:"Index number measures changes in:", opts:["Absolute values","Relative values over time","Fixed values","None"], ans:1 },
  { id:"S10", q:"Normal distribution curve is:", opts:["Skewed right","Skewed left","Symmetric (bell-shaped)","Uniform"], ans:2 },
  { id:"S11", q:"The coefficient of variation = (SD/Mean) × ?", opts:["10","100","1000","1"], ans:1 },
  { id:"S12", q:"Laspeyres' index uses ___ period weights:", opts:["Current","Base","Both","None"], ans:1 },
  { id:"S13", q:"Regression line always passes through:", opts:["(0,0)","(x̄,ȳ)","(1,1)","Origin"], ans:1 },
  { id:"S14", q:"A bag has 5 red and 3 blue balls. P(drawing red):", opts:["3/8","5/8","5/3","1/2"], ans:1 },
  { id:"S15", q:"The range of a data set 4,7,13,2,1,9 is:", opts:["11","12","13","9"], ans:1 },
  { id:"S16", q:"Chi-square test is used for:", opts:["Comparing means","Testing goodness of fit","Finding regression","Measuring SD"], ans:1 },
  { id:"S17", q:"For a positively skewed distribution: Mean ___ Median ___ Mode.", opts:["<","=",">","≤"], ans:2 },
  { id:"S18", q:"Stratified sampling ensures:", opts:["Random selection only","Representation of all strata","Equal sample from each group","Cluster selection"], ans:1 },
  { id:"S19", q:"If two events A and B are mutually exclusive, P(A∪B)=?", opts:["P(A)·P(B)","P(A)+P(B)","P(A)−P(B)","P(A)/P(B)"], ans:1 },
  { id:"S20", q:"The median divides the distribution into:", opts:["Two equal halves","Quartiles","Deciles","Percentiles"], ans:0 },
  { id:"S21", q:"Spearman's rank correlation is used when data is:", opts:["Normally distributed","Ordinal/ranked","Continuous","Grouped"], ans:1 },
  { id:"S22", q:"Which is a measure of dispersion?", opts:["Mean","Median","Quartile Deviation","Mode"], ans:2 },
  { id:"S23", q:"P(A|B) = P(A∩B)/P(B). This is:", opts:["Marginal probability","Joint probability","Conditional probability","Bayes theorem"], ans:2 },
  { id:"S24", q:"Scatter diagram is used to study:", opts:["Trend","Correlation","Index numbers","Averages"], ans:1 },
  { id:"S25", q:"Bowley's coefficient of skewness uses:", opts:["Mean and SD","Quartiles","Mode and Median","None"], ans:1 },
];

// TIER 2 PAPER III — AAO (Finance & Accounts)
const T2_P3_FINANCE = [
  { id:"F1", q:"The 'Golden Rule' of accounting states:", opts:["Debit all assets","Credit all incomes","Dr. what comes in, Cr. what goes out","Dr. receiver, Cr. giver"], ans:2 },
  { id:"F2", q:"Which financial statement shows the financial position on a specific date?", opts:["P&L Account","Cash Flow Statement","Balance Sheet","Trial Balance"], ans:2 },
  { id:"F3", q:"Depreciation is charged on:", opts:["Current assets","Fixed assets","Liquid assets","Fictitious assets"], ans:1 },
  { id:"F4", q:"The concept of 'Going Concern' assumes:", opts:["Business will close soon","Business will continue indefinitely","Assets are at market value","Liabilities exceed assets"], ans:1 },
  { id:"F5", q:"GST stands for:", opts:["General Sales Tax","Goods and Services Tax","Gross Service Tax","Government Service Tax"], ans:1 },
  { id:"F6", q:"Which account has a credit balance normally?", opts:["Asset account","Expense account","Liability account","Loss account"], ans:2 },
  { id:"F7", q:"'Double Entry' bookkeeping means:", opts:["Recording in two books","Every transaction has equal debit and credit","Two people record transactions","Both (a) and (b)"], ans:1 },
  { id:"F8", q:"Income Tax in India is levied by:", opts:["State Government","Local Bodies","Central Government","Both Central & State"], ans:2 },
  { id:"F9", q:"The Budget is presented in Parliament under Article:", opts:["110","112","113","116"], ans:1 },
  { id:"F10", q:"Working Capital = ", opts:["Fixed Assets − Current Liabilities","Current Assets − Current Liabilities","Total Assets − Total Liabilities","Fixed Assets − Long-term Liabilities"], ans:1 },
  { id:"F11", q:"SEBI is the regulator of:", opts:["Banks","Insurance companies","Capital markets","Mutual funds only"], ans:2 },
  { id:"F12", q:"Which is NOT a direct tax?", opts:["Income Tax","Wealth Tax","GST","Corporate Tax"], ans:2 },
  { id:"F13", q:"The 'Accrual Concept' means:", opts:["Record when cash is received/paid","Record when income is earned/expense incurred","Record only profits","None"], ans:1 },
  { id:"F14", q:"RBI was established in:", opts:["1930","1935","1940","1947"], ans:1 },
  { id:"F15", q:"Fiscal Deficit = Total Expenditure − ?", opts:["Total Revenue","Revenue Receipts","Total Receipts excluding borrowings","Tax Revenue"], ans:2 },
  { id:"F16", q:"Treasury Bills are issued for a maximum period of:", opts:["91 days","182 days","364 days","1 year"], ans:2 },
  { id:"F17", q:"CAG of India is appointed by:", opts:["Prime Minister","Finance Minister","President of India","Parliament"], ans:2 },
  { id:"F18", q:"Which principle says 'expenses should be matched with revenues'?", opts:["Going concern","Matching principle","Consistency","Conservatism"], ans:1 },
  { id:"F19", q:"The 14th Finance Commission was chaired by:", opts:["Y.V. Reddy","C. Rangarajan","Vijay Kelkar","Bimal Jalan"], ans:0 },
  { id:"F20", q:"NFRA stands for:", opts:["National Financial Reporting Authority","National Finance Review Association","Net Fiscal Revenue Account","None"], ans:0 },
  { id:"F21", q:"Equity share capital appears on which side of Balance Sheet?", opts:["Asset side","Liability side","Both","P&L only"], ans:1 },
  { id:"F22", q:"Which is an example of intangible asset?", opts:["Land","Machinery","Goodwill","Stock"], ans:2 },
  { id:"F23", q:"The base year for India's GDP calculation (current series):", opts:["2004-05","2010-11","2011-12","2015-16"], ans:2 },
  { id:"F24", q:"Statutory Liquidity Ratio (SLR) is maintained by:", opts:["RBI","Commercial Banks","SEBI","Finance Ministry"], ans:1 },
  { id:"F25", q:"CRR is the minimum percentage of deposits that banks must keep with:", opts:["Finance Ministry","SEBI","RBI","Other banks"], ans:2 },
];

// ══════════════════════════════════════════════════════════════════
//  TIER CONFIG
// ══════════════════════════════════════════════════════════════════
const TIERS = [
  {
    id:"T1", label:"Tier 1", subtitle:"Prelims — All Posts",
    time:3600, neg:0.5, marksPer:2,
    color:"#3B82F6", gradient:"linear-gradient(135deg,#1D4ED8,#3B82F6)",
    icon:"🎯",
    sections:[
      { name:"General Intelligence & Reasoning", color:"#8B5CF6", qs:T1_REASONING },
      { name:"General Awareness", color:"#06B6D4", qs:T1_GK },
      { name:"Quantitative Aptitude", color:"#10B981", qs:T1_QUANT },
      { name:"English Comprehension", color:"#F59E0B", qs:T1_ENGLISH },
    ]
  },
  {
    id:"T2P1", label:"Tier 2 — Paper I", subtitle:"All Posts (Compulsory)",
    time:5400, neg:1, marksPer:3,
    color:"#8B5CF6", gradient:"linear-gradient(135deg,#6D28D9,#8B5CF6)",
    icon:"📐",
    sections:[
      { name:"Mathematics", color:"#10B981", qs:T2_MATH },
      { name:"English Language", color:"#F59E0B", qs:T2_ENGLISH },
      { name:"General Knowledge", color:"#06B6D4", qs:T2_GK },
      { name:"Computer Knowledge", color:"#EF4444", qs:T2_COMPUTER },
    ]
  },
  {
    id:"T2P2", label:"Tier 2 — Paper II", subtitle:"JSO Post Only (Statistics)",
    time:4500, neg:0.5, marksPer:2,
    color:"#F59E0B", gradient:"linear-gradient(135deg,#D97706,#F59E0B)",
    icon:"📊",
    sections:[
      { name:"Statistics", color:"#F59E0B", qs:T2_P2_STATS },
    ]
  },
  {
    id:"T2P3", label:"Tier 2 — Paper III", subtitle:"AAO Post Only (Finance & Accounts)",
    time:4500, neg:0.5, marksPer:2,
    color:"#EF4444", gradient:"linear-gradient(135deg,#B91C1C,#EF4444)",
    icon:"💰",
    sections:[
      { name:"Finance & Accounts", color:"#EF4444", qs:T2_P3_FINANCE },
    ]
  }
];

// ══════════════════════════════════════════════════════════════════
//  HELPERS
// ══════════════════════════════════════════════════════════════════
function flatQuestions(tier){
  return tier.sections.flatMap((s,si)=>s.qs.map((q,qi)=>({...q,section:s.name,secColor:s.color,globalIdx:si*100+qi})));
}
function fmtTime(s){
  const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;
  if(h>0) return `${h}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
  return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}
function calcResult(tier,answers){
  const qs=flatQuestions(tier);
  let correct=0,wrong=0,skip=0;
  qs.forEach(q=>{
    if(answers[q.id]===undefined) skip++;
    else if(answers[q.id]===q.ans) correct++;
    else wrong++;
  });
  const score=Math.max(0,correct*tier.marksPer - wrong*tier.neg);
  return {correct,wrong,skip,score,total:qs.length*tier.marksPer,qs};
}

// ══════════════════════════════════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════════════════════════════════
export default function App(){
  const [screen,setScreen]=useState("home");
  const [tier,setTier]=useState(null);
  const [answers,setAnswers]=useState({});
  const [flagged,setFlagged]=useState({});
  const [qIdx,setQIdx]=useState(0);
  const [timeLeft,setTimeLeft]=useState(0);
  const [result,setResult]=useState(null);
  const [reviewOpen,setReviewOpen]=useState(false);
  const timerRef=useRef(null);

  const questions=tier?flatQuestions(tier):[];

  const stopTimer=()=>{ if(timerRef.current){ clearInterval(timerRef.current); timerRef.current=null; } };

  const submitExam=()=>{
    stopTimer();
    setResult(calcResult(tier,answers));
    setScreen("result");
  };

  const startExam=(t)=>{
    setTier(t); setAnswers({}); setFlagged({}); setQIdx(0); setTimeLeft(t.time); setReviewOpen(false);
    setScreen("instructions");
  };

  const beginExam=()=>{
    setScreen("exam");
    timerRef.current=setInterval(()=>{
      setTimeLeft(prev=>{
        if(prev<=1){ submitExam(); return 0; }
        return prev-1;
      });
    },1000);
  };

  useEffect(()=>()=>stopTimer(),[]);

  const urgent=timeLeft<300 && timeLeft>0;
  const q=questions[qIdx];

  const qColor=(idx)=>{
    const qq=questions[idx];
    if(idx===qIdx) return "#3B82F6";
    if(flagged[qq?.id]) return "#F59E0B";
    if(answers[qq?.id]!==undefined) return "#10B981";
    return "#1E293B";
  };

  // ── HOME ────────────────────────────────────────────────────────
  if(screen==="home") return (
    <div style={S.page}>
      <header style={S.header}>
        <div style={S.headerInner}>
          <div style={S.emblem}>🇮🇳</div>
          <div>
            <div style={S.orgSmall}>Staff Selection Commission</div>
            <div style={S.orgBig}>Combined Graduate Level 2026</div>
            <div style={S.orgSub}>OFFICIAL MOCK EXAMINATION PORTAL</div>
          </div>
        </div>
      </header>

      <div style={S.homeSub}>Select a Tier to begin your mock examination</div>

      <div style={S.tierGrid}>
        {TIERS.map(t=>(
          <div key={t.id} style={S.tierCard}>
            <div style={{...S.tierTop,background:t.gradient}}>
              <div style={S.tierIcon}>{t.icon}</div>
              <div style={S.tierLabel}>{t.label}</div>
              <div style={S.tierSub}>{t.subtitle}</div>
            </div>
            <div style={S.tierBody}>
              <div style={S.tierStats}>
                <Stat icon="📝" val={flatQuestions(t).length} label="Questions"/>
                <Stat icon="🏆" val={flatQuestions(t).length*t.marksPer} label="Max Marks"/>
                <Stat icon="⏱" val={`${t.time/60} min`} label="Duration"/>
                <Stat icon="❌" val={`−${t.neg}`} label="Neg. Mark"/>
              </div>
              <div style={S.secList}>
                {t.sections.map(s=>(
                  <div key={s.name} style={{...S.secChip,borderLeft:`3px solid ${s.color}`}}>
                    <span style={{color:s.color,fontWeight:700,fontSize:11}}>{s.name}</span>
                    <span style={{color:"#64748B",fontSize:11}}>{s.qs.length} Qs</span>
                  </div>
                ))}
              </div>
              <button style={{...S.btn,background:t.gradient}} onClick={()=>startExam(t)}>
                Start {t.label} →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={S.footer}>
        <strong>Important:</strong> This mock follows official SSC CGL 2026 exam pattern with real negative marking, timed sections, and a live question palette. Treat every attempt as the real exam.
      </div>
    </div>
  );

  // ── INSTRUCTIONS ────────────────────────────────────────────────
  if(screen==="instructions") return (
    <div style={S.page}>
      <header style={S.header}>
        <div style={S.headerInner}>
          <button style={S.backBtn} onClick={()=>setScreen("home")}>← Back</button>
          <div style={{...S.emblem,fontSize:28}}>{tier.icon}</div>
          <div>
            <div style={S.orgSmall}>SSC CGL 2026 Mock Exam</div>
            <div style={S.orgBig}>{tier.label} — General Instructions</div>
          </div>
        </div>
      </header>
      <div style={S.instrWrap}>
        <div style={S.instrGrid}>
          {[
            ["📝","Total Questions",flatQuestions(tier).length],
            ["🏆","Maximum Marks",flatQuestions(tier).length*tier.marksPer],
            ["⏱","Time Allowed",`${tier.time/60} Minutes`],
            ["✅","Correct Answer",`+${tier.marksPer} Marks`],
            ["❌","Wrong Answer",`−${tier.neg} Mark`],
            ["⬜","Unattempted","0 Marks"],
          ].map(([ic,lbl,val])=>(
            <div key={lbl} style={S.instrCard}>
              <div style={S.instrIco}>{ic}</div>
              <div style={{color:"#94A3B8",fontSize:11}}>{lbl}</div>
              <div style={{color:"#E2E8F0",fontWeight:800,fontSize:16}}>{val}</div>
            </div>
          ))}
        </div>
        <div style={S.instrBox}>
          <div style={S.instrTitle}>📋 Instructions</div>
          {[
            "Each question has 4 options — select only ONE.",
            "You can freely navigate between all questions.",
            "Use 'Flag for Review' to mark questions to revisit.",
            "The timer auto-submits the paper when time expires.",
            "Use the Question Palette on the right to jump to any question.",
            "Sections are colour-coded for easy navigation.",
            "Click 'Clear Response' to deselect your chosen option.",
          ].map((txt,i)=>(
            <div key={i} style={S.instrLine}><span style={S.instrDot}>•</span>{txt}</div>
          ))}
        </div>
        <div style={S.legend}>
          {[["#10B981","Answered"],["#EF4444","Not Answered"],["#F59E0B","Flagged for Review"],["#1E293B","Not Visited"],["#3B82F6","Current"]].map(([c,l])=>(
            <div key={l} style={S.legendItem}><div style={{...S.dot,background:c}}/>{l}</div>
          ))}
        </div>
        <button style={{...S.btn,background:tier.gradient,width:"100%",padding:"14px",fontSize:16}} onClick={beginExam}>
          🚀 Begin Examination Now
        </button>
      </div>
    </div>
  );

  // ── RESULT ──────────────────────────────────────────────────────
  if(screen==="result"){
    const pct=Math.round(result.score/result.total*100);
    const grade=pct>=70?{label:"Excellent 🌟",col:"#10B981"}:pct>=50?{label:"Good 👍",col:"#3B82F6"}:pct>=35?{label:"Average ⚠️",col:"#F59E0B"}:{label:"Needs Work 📚",col:"#EF4444"};
    const secStats={};
    tier.sections.forEach(s=>{
      secStats[s.name]={total:s.qs.length,correct:0,wrong:0,color:s.color};
    });
    result.qs.forEach(q=>{
      if(answers[q.id]===q.ans) secStats[q.section].correct++;
      else if(answers[q.id]!==undefined) secStats[q.section].wrong++;
    });
    return (
      <div style={S.page}>
        <header style={S.header}>
          <div style={S.headerInner}>
            <div style={{...S.emblem,fontSize:28}}>📊</div>
            <div>
              <div style={S.orgSmall}>SSC CGL 2026 Mock Exam</div>
              <div style={S.orgBig}>{tier.label} — Your Result</div>
            </div>
          </div>
        </header>
        <div style={S.instrWrap}>
          {/* Score hero */}
          <div style={S.scoreHero}>
            <div style={{fontSize:72,fontWeight:900,color:grade.col,lineHeight:1}}>{result.score.toFixed(1)}</div>
            <div style={{color:"#64748B",fontSize:15,marginTop:4}}>out of {result.total} marks</div>
            <div style={{display:"inline-block",background:grade.col,color:"#fff",padding:"4px 18px",borderRadius:20,marginTop:8,fontWeight:700}}>{grade.label}</div>
            <div style={{marginTop:12,background:"#0F172A",borderRadius:8,height:12,width:"100%",overflow:"hidden"}}>
              <div style={{width:`${pct}%`,height:"100%",background:grade.col,borderRadius:8,transition:"width 1s"}}/>
            </div>
            <div style={{color:"#64748B",fontSize:12,marginTop:4}}>{pct}% scored</div>
          </div>

          {/* Stats */}
          <div style={{...S.instrGrid,marginBottom:20}}>
            <div style={{...S.instrCard,borderTop:`3px solid #10B981`}}><div style={S.instrIco}>✅</div><div style={{color:"#94A3B8",fontSize:11}}>Correct</div><div style={{color:"#10B981",fontWeight:900,fontSize:22}}>{result.correct}</div><div style={{color:"#64748B",fontSize:11}}>+{(result.correct*tier.marksPer).toFixed(1)} marks</div></div>
            <div style={{...S.instrCard,borderTop:`3px solid #EF4444`}}><div style={S.instrIco}>❌</div><div style={{color:"#94A3B8",fontSize:11}}>Wrong</div><div style={{color:"#EF4444",fontWeight:900,fontSize:22}}>{result.wrong}</div><div style={{color:"#64748B",fontSize:11}}>−{(result.wrong*tier.neg).toFixed(1)} marks</div></div>
            <div style={{...S.instrCard,borderTop:`3px solid #94A3B8`}}><div style={S.instrIco}>⬜</div><div style={{color:"#94A3B8",fontSize:11}}>Skipped</div><div style={{color:"#94A3B8",fontWeight:900,fontSize:22}}>{result.skip}</div><div style={{color:"#64748B",fontSize:11}}>0 marks</div></div>
          </div>

          {/* Section wise */}
          <div style={{background:"#1E293B",borderRadius:12,padding:20,marginBottom:20,border:"1px solid #334155"}}>
            <div style={{fontWeight:700,color:"#E2E8F0",marginBottom:14,fontSize:14}}>Section-wise Performance</div>
            {Object.entries(secStats).map(([sec,st])=>{
              const p=Math.round(st.correct/st.total*100);
              return (
                <div key={sec} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                    <span style={{color:st.color,fontWeight:700}}>{sec}</span>
                    <span style={{color:"#94A3B8"}}>{st.correct}/{st.total} ({p}%)</span>
                  </div>
                  <div style={{background:"#0F172A",borderRadius:4,height:6,overflow:"hidden"}}>
                    <div style={{width:`${p}%`,height:"100%",background:st.color,borderRadius:4}}/>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{display:"flex",gap:10,marginBottom:20}}>
            <button style={{...S.btn,background:"#334155",flex:1}} onClick={()=>setReviewOpen(!reviewOpen)}>
              {reviewOpen?"Hide":"📝 Review"} Answers
            </button>
            <button style={{...S.btn,background:tier.gradient,flex:1}} onClick={()=>setScreen("home")}>
              🏠 Home
            </button>
          </div>

          {reviewOpen && (
            <div>
              <div style={{fontWeight:700,color:"#E2E8F0",marginBottom:16,fontSize:15}}>Detailed Answer Review</div>
              {result.qs.map((qq,i)=>{
                const ua=answers[qq.id];
                const ok=ua===qq.ans;
                const sk=ua===undefined;
                return (
                  <div key={qq.id} style={{background:"#0F172A",borderRadius:10,padding:14,marginBottom:10,borderLeft:`4px solid ${sk?"#94A3B8":ok?"#10B981":"#EF4444"}`}}>
                    <div style={{fontSize:11,color:qq.secColor,fontWeight:700,marginBottom:4}}>[{qq.section}] Q{i+1}</div>
                    <div style={{color:"#CBD5E1",fontSize:13,marginBottom:8}}>{qq.q}</div>
                    {sk && <div style={{color:"#94A3B8",fontSize:12}}>⬜ Not Attempted</div>}
                    {!sk && <div style={{color:ok?"#86EFAC":"#FCA5A5",fontSize:12}}>
                      {ok?"✅":"❌"} Your answer: {qq.opts[ua]}
                    </div>}
                    {!ok && <div style={{color:"#86EFAC",fontSize:12,marginTop:4}}>✓ Correct: {qq.opts[qq.ans]}</div>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── EXAM ────────────────────────────────────────────────────────
  const sections=tier.sections;
  const answered=Object.keys(answers).length;

  return (
    <div style={S.examRoot}>
      {/* Top bar */}
      <div style={S.topBar}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{fontSize:18}}>{tier.icon}</div>
          <div>
            <div style={{fontSize:11,color:"#64748B"}}>SSC CGL 2026</div>
            <div style={{fontSize:13,fontWeight:800,color:"#E2E8F0"}}>{tier.label}</div>
          </div>
        </div>
        <div style={{...S.timerBox,color:urgent?"#EF4444":"#10B981",borderColor:urgent?"#7F1D1D":"#14532D"}}>
          <span style={{fontSize:10,color:"#64748B",display:"block"}}>TIME LEFT</span>
          <span style={{fontSize:20,fontWeight:900,fontFamily:"monospace"}}>{fmtTime(timeLeft)}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:10,color:"#64748B"}}>Question</div>
            <div style={{fontSize:13,fontWeight:800,color:"#E2E8F0"}}>{qIdx+1}/{questions.length}</div>
          </div>
          <button style={{...S.btn,background:"#EF4444",padding:"8px 14px",fontSize:12}} onClick={submitExam}>Submit</button>
        </div>
      </div>

      <div style={S.examBody}>
        {/* Question panel */}
        <div style={S.qPanel}>
          {/* Section tabs */}
          <div style={S.secTabs}>
            {sections.map((sec,si)=>{
              const done=sec.qs.filter(qq=>answers[qq.id]!==undefined).length;
              return (
                <button key={sec.name} style={{...S.secTab,borderBottom:`2px solid ${sec.color}`,color:sec.color}}
                  onClick={()=>{ const fi=questions.findIndex(qq=>qq.section===sec.name); setQIdx(fi); }}>
                  {sec.name.split(" ")[0]} ({done}/{sec.qs.length})
                </button>
              );
            })}
          </div>

          {/* Question card */}
          <div style={S.qCard}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
              <span style={{...S.secBadge,background:q.secColor}}>{q.section}</span>
              <div style={{display:"flex",gap:6}}>
                {flagged[q.id]&&<span style={{...S.secBadge,background:"#F59E0B"}}>🔖 Flagged</span>}
                <span style={{color:"#64748B",fontSize:12}}>+{tier.marksPer} / −{tier.neg}</span>
              </div>
            </div>
            <div style={S.qText}>{q.q}</div>
            <div style={S.opts}>
              {q.opts.map((opt,i)=>(
                <button key={i} style={{...S.opt,...(answers[q.id]===i?S.optSel:{})}}
                  onClick={()=>setAnswers(p=>({...p,[q.id]:i}))}>
                  <span style={{...S.optLbl,...(answers[q.id]===i?{background:"#3B82F6",color:"#fff"}:{})}}>{["A","B","C","D"][i]}</span>
                  <span style={{flex:1}}>{opt}</span>
                </button>
              ))}
            </div>
            <div style={{display:"flex",gap:8,marginBottom:16}}>
              <button style={{...S.smallBtn,background:"#334155"}} onClick={()=>setAnswers(p=>{ const n={...p}; delete n[q.id]; return n; })}>Clear</button>
              <button style={{...S.smallBtn,background:flagged[q.id]?"#D97706":"#334155"}}
                onClick={()=>setFlagged(p=>{ const n={...p}; n[q.id]?delete n[q.id]:n[q.id]=true; return n; })}>
                {flagged[q.id]?"🔖 Flagged":"Flag for Review"}
              </button>
            </div>
            <div style={S.navRow}>
              <button style={{...S.navBtn,opacity:qIdx===0?0.3:1}} disabled={qIdx===0} onClick={()=>setQIdx(i=>i-1)}>← Prev</button>
              <div style={{display:"flex",gap:6}}>
                {qIdx>0&&<button style={{...S.smallBtn,background:"#334155",fontSize:11}} onClick={()=>{ if(answers[q.id]!==undefined) setQIdx(i=>Math.min(questions.length-1,i+1)); }}>Save & Next</button>}
              </div>
              <button style={{...S.navBtn,background:tier.color,opacity:qIdx===questions.length-1?0.3:1}} disabled={qIdx===questions.length-1} onClick={()=>setQIdx(i=>i+1)}>Next →</button>
            </div>
          </div>
        </div>

        {/* Palette */}
        <div style={S.palPanel}>
          <div style={{fontWeight:700,color:"#E2E8F0",fontSize:13,marginBottom:10}}>Question Palette</div>
          <div style={S.palStats}>
            <div style={S.palStat}><span style={{color:"#10B981",fontWeight:800}}>{answered}</span><br/><span style={{fontSize:10,color:"#64748B"}}>Done</span></div>
            <div style={S.palStat}><span style={{color:"#EF4444",fontWeight:800}}>{questions.length-answered}</span><br/><span style={{fontSize:10,color:"#64748B"}}>Left</span></div>
            <div style={S.palStat}><span style={{color:"#F59E0B",fontWeight:800}}>{Object.keys(flagged).length}</span><br/><span style={{fontSize:10,color:"#64748B"}}>Flagged</span></div>
          </div>
          {sections.map((sec,si)=>(
            <div key={sec.name} style={{marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:sec.color,marginBottom:6}}>{sec.name}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {questions.map((qq,i)=>qq.section===sec.name?(
                  <button key={i} style={{...S.palBtn,background:qColor(i),outline:i===qIdx?"2px solid #fff":"none",outlineOffset:1}}
                    onClick={()=>setQIdx(i)}>
                    {i+1}
                  </button>
                ):null)}
              </div>
            </div>
          ))}
          <button style={{...S.btn,background:"#EF4444",width:"100%",marginTop:8,padding:"10px",fontSize:13}} onClick={submitExam}>
            Submit Paper
          </button>
        </div>
      </div>

      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:#0F172A}
        ::-webkit-scrollbar-thumb{background:#334155;border-radius:3px}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.4}}
      `}</style>
    </div>
  );
}

function Stat({icon,val,label}){
  return (
    <div style={{textAlign:"center",padding:"8px 4px"}}>
      <div style={{fontSize:18}}>{icon}</div>
      <div style={{color:"#E2E8F0",fontWeight:800,fontSize:14}}>{val}</div>
      <div style={{color:"#64748B",fontSize:10}}>{label}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  STYLES
// ══════════════════════════════════════════════════════════════════
const S={
  page:{background:"#0F172A",minHeight:"100vh",fontFamily:"'Georgia',serif",color:"#E2E8F0",paddingBottom:40},
  header:{background:"#1E293B",borderBottom:"1px solid #334155",padding:"16px 20px",position:"sticky",top:0,zIndex:20},
  headerInner:{display:"flex",alignItems:"center",gap:14,maxWidth:1100,margin:"0 auto"},
  emblem:{fontSize:36},
  orgSmall:{fontSize:11,color:"#64748B",letterSpacing:2,textTransform:"uppercase"},
  orgBig:{fontSize:20,fontWeight:900,color:"#E2E8F0"},
  orgSub:{fontSize:11,color:"#F59E0B",letterSpacing:3,fontWeight:700},
  backBtn:{background:"#334155",border:"none",color:"#94A3B8",padding:"6px 12px",borderRadius:6,cursor:"pointer",fontSize:12,marginRight:4},
  homeSub:{textAlign:"center",color:"#64748B",padding:"24px 0 16px",fontSize:14,letterSpacing:1},
  tierGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:20,padding:"0 20px",maxWidth:1100,margin:"0 auto"},
  tierCard:{background:"#1E293B",borderRadius:14,overflow:"hidden",border:"1px solid #334155"},
  tierTop:{padding:"20px 20px 16px"},
  tierIcon:{fontSize:32,marginBottom:8},
  tierLabel:{fontSize:18,fontWeight:900,color:"#fff"},
  tierSub:{fontSize:12,color:"rgba(255,255,255,0.7)",marginTop:2},
  tierBody:{padding:16},
  tierStats:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",marginBottom:14,background:"#0F172A",borderRadius:8},
  secList:{display:"flex",flexDirection:"column",gap:6,marginBottom:14},
  secChip:{background:"#0F172A",borderRadius:6,padding:"6px 10px",display:"flex",justifyContent:"space-between",alignItems:"center"},
  btn:{border:"none",color:"#fff",fontWeight:700,padding:"10px 20px",borderRadius:8,cursor:"pointer",fontSize:14},
  footer:{margin:"20px auto 0",maxWidth:1100,padding:"12px 20px",background:"#1E293B",borderRadius:8,color:"#94A3B8",fontSize:13,border:"1px solid #334155"},
  instrWrap:{maxWidth:700,margin:"20px auto",padding:"0 20px"},
  instrGrid:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20},
  instrCard:{background:"#1E293B",borderRadius:10,padding:16,textAlign:"center",border:"1px solid #334155"},
  instrIco:{fontSize:24,marginBottom:6},
  instrBox:{background:"#1E293B",borderRadius:10,padding:20,marginBottom:16,border:"1px solid #334155"},
  instrTitle:{fontWeight:700,marginBottom:12,color:"#E2E8F0",fontSize:14},
  instrLine:{color:"#94A3B8",fontSize:13,lineHeight:2,display:"flex",gap:8},
  instrDot:{color:"#3B82F6",fontWeight:700},
  legend:{display:"flex",flexWrap:"wrap",gap:12,marginBottom:20,padding:"12px 0"},
  legendItem:{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#94A3B8"},
  dot:{width:10,height:10,borderRadius:"50%",flexShrink:0},
  scoreHero:{background:"#1E293B",borderRadius:12,padding:24,textAlign:"center",marginBottom:20,border:"1px solid #334155"},
  examRoot:{background:"#0F172A",height:"100vh",display:"flex",flexDirection:"column",fontFamily:"'Georgia',serif",color:"#E2E8F0",overflow:"hidden"},
  topBar:{background:"#1E293B",borderBottom:"1px solid #334155",padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0},
  timerBox:{border:"1px solid",borderRadius:8,padding:"4px 14px",textAlign:"center"},
  examBody:{display:"flex",flex:1,overflow:"hidden"},
  qPanel:{flex:1,overflow:"auto",padding:"0 16px 20px"},
  secTabs:{display:"flex",flexWrap:"wrap",gap:4,padding:"12px 0",borderBottom:"1px solid #1E293B",marginBottom:14},
  secTab:{background:"transparent",border:"none",padding:"4px 10px",cursor:"pointer",fontSize:10,fontWeight:800,borderRadius:"4px 4px 0 0"},
  qCard:{background:"#1E293B",borderRadius:12,padding:22,border:"1px solid #334155"},
  secBadge:{fontSize:11,padding:"3px 10px",borderRadius:10,color:"#fff",fontWeight:700},
  qText:{fontSize:15,lineHeight:1.7,color:"#E2E8F0",marginBottom:20,fontWeight:500},
  opts:{display:"grid",gap:9,marginBottom:16},
  opt:{background:"#0F172A",border:"1px solid #334155",borderRadius:10,padding:"11px 14px",cursor:"pointer",color:"#CBD5E1",textAlign:"left",display:"flex",alignItems:"center",gap:12,fontSize:13,transition:"all 0.15s"},
  optSel:{background:"#1E3A5F",border:"1px solid #3B82F6",color:"#E2E8F0"},
  optLbl:{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:11,background:"#334155",color:"#94A3B8",flexShrink:0},
  smallBtn:{border:"none",color:"#fff",padding:"7px 14px",borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:600},
  navRow:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:4},
  navBtn:{background:"#334155",border:"none",color:"#fff",padding:"9px 18px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13},
  palPanel:{width:200,background:"#1E293B",borderLeft:"1px solid #334155",padding:14,overflow:"auto",flexShrink:0},
  palStats:{display:"flex",gap:6,marginBottom:14},
  palStat:{flex:1,background:"#0F172A",borderRadius:6,padding:"8px 4px",textAlign:"center",fontSize:14},
  palBtn:{width:26,height:26,border:"none",borderRadius:4,color:"#fff",fontSize:9,fontWeight:700,cursor:"pointer"},
};
