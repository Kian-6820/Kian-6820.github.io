// Thi thử 2 – A2 Flyers (Listening + Reading & Writing). Cách viết bài: xem quiz.html (select, mcq, cloze, fill, write; "listen" = bài nghe đọc bằng giọng của máy).
window.QUIZ = {
 "id": "tan-mock2",
 "title": "Thi thử 2 – A2 Flyers (Listening + Reading & Writing)",
 "desc": "Listening 5 phần (15 câu) + Reading & Writing 5 phần (16 câu) + viết truyện. Khoảng 40 phút.",
 "sections": [
  {
   "k": "L1",
   "type": "select",
   "m": 1,
   "title": "Listening Part 1: Listen and match the names to the people. There is one extra person.",
   "list": "lines",
   "listen": [
    "This is our school party. The girl with curly hair is Ella. She's dancing.",
    "Jack is the boy in the striped T-shirt. He's eating a sandwich.",
    "And Mrs Green is the woman with a necklace. She's taking photos."
   ],
   "opts": [
    [
     "A",
     "a girl with curly hair dancing"
    ],
    [
     "B",
     "a boy in a striped T-shirt eating a sandwich"
    ],
    [
     "C",
     "a woman with a necklace taking photos"
    ],
    [
     "D",
     "a man with a moustache singing"
    ]
   ],
   "items": [
    [
     1,
     "Ella"
    ],
    [
     2,
     "Jack"
    ],
    [
     3,
     "Mrs Green"
    ]
   ]
  },
  {
   "k": "L2",
   "type": "fill",
   "m": 1,
   "title": "Listening Part 2: Listen and write a name or a number.",
   "listen": [
    "Hello, I'd like to join the swimming club.",
    "What's your surname?",
    "It's Parker. P-A-R-K-E-R.",
    "How old are you?",
    "I'm twelve.",
    "The class is on Friday at a quarter past five."
   ],
   "items": [
    [
     4,
     "Surname:",
     "",
     ""
    ],
    [
     5,
     "Age:",
     "",
     ""
    ],
    [
     6,
     "Day:",
     "",
     ""
    ]
   ]
  },
  {
   "k": "L3",
   "type": "select",
   "m": 1,
   "title": "Listening Part 3: What did each person take to the beach? Listen and choose. There is one extra thing.",
   "list": "chips",
   "listen": [
    "Mum wanted to take an umbrella, but she took a big hat instead.",
    "Dad took his camera.",
    "My brother didn't take his kite. He took his skateboard."
   ],
   "opts": [
    [
     "a camera",
     "a camera"
    ],
    [
     "a hat",
     "a hat"
    ],
    [
     "a kite",
     "a kite"
    ],
    [
     "a skateboard",
     "a skateboard"
    ]
   ],
   "items": [
    [
     7,
     "Mum"
    ],
    [
     8,
     "Dad"
    ],
    [
     9,
     "My brother"
    ]
   ]
  },
  {
   "k": "L4",
   "type": "mcq",
   "m": 1,
   "title": "Listening Part 4: Listen and choose the right answer (A, B or C).",
   "listen": [
    "One. What time does the film start? — Not at seven. It starts at half past seven.",
    "Two. Where has Lily been? — She hasn't been to the zoo. She's been to the castle.",
    "Three. What does Ben want for his birthday? — Not a helmet. He wants a torch."
   ],
   "items": [
    [
     10,
     "What time does the film start?",
     [
      "7:00",
      "7:30",
      "7:45"
     ]
    ],
    [
     11,
     "Where has Lily been?",
     [
      "the zoo",
      "the museum",
      "the castle"
     ]
    ],
    [
     12,
     "What does Ben want for his birthday?",
     [
      "a torch",
      "a helmet",
      "a kite"
     ]
    ]
   ]
  },
  {
   "k": "L5",
   "type": "select",
   "m": 1,
   "title": "Listening Part 5: Listen. What colour or word goes on each thing? Choose.",
   "list": "chips",
   "listen": [
    "Look at the picture of the park. Colour the kite in the tree orange.",
    "Now the dog next to the bench. Colour it brown.",
    "And write the word STOP on the sign."
   ],
   "opts": [
    [
     "brown",
     "brown"
    ],
    [
     "green",
     "green"
    ],
    [
     "orange",
     "orange"
    ],
    [
     "stop",
     "stop"
    ]
   ],
   "items": [
    [
     13,
     "the kite in the tree"
    ],
    [
     14,
     "the dog next to the bench"
    ],
    [
     15,
     "the sign (write)"
    ]
   ]
  },
  {
   "k": "R1",
   "type": "select",
   "m": 1,
   "title": "Reading Part 1: Read and choose the correct word. There are two extra words.",
   "list": "chips",
   "opts": [
    [
     "a desert",
     "a desert"
    ],
    [
     "a firefighter",
     "a firefighter"
    ],
    [
     "a ladder",
     "a ladder"
    ],
    [
     "a passport",
     "a passport"
    ],
    [
     "a stamp",
     "a stamp"
    ],
    [
     "a volcano",
     "a volcano"
    ],
    [
     "an envelope",
     "an envelope"
    ]
   ],
   "items": [
    [
     16,
     "You need this to travel to another country."
    ],
    [
     17,
     "This person puts out fires."
    ],
    [
     18,
     "This is a very hot, dry place."
    ],
    [
     19,
     "You stick this on an envelope."
    ]
   ]
  },
  {
   "k": "R2",
   "type": "select",
   "m": 1,
   "title": "Reading Part 2: Lucy is talking to Tom. What does Tom say? Choose the best answer.",
   "list": "lines",
   "reply": "Tom:",
   "opts": [
    [
     "A",
     "Yes, I have. It was amazing!"
    ],
    [
     "B",
     "At half past four."
    ],
    [
     "C",
     "My grandma did."
    ],
    [
     "D",
     "Because I was frightened."
    ],
    [
     "E",
     "No, I didn't."
    ]
   ],
   "items": [
    [
     20,
     "Lucy: “Have you ever been on a rollercoaster?”"
    ],
    [
     21,
     "Lucy: “What time does your lesson start?”"
    ],
    [
     22,
     "Lucy: “Who made this cake?”"
    ],
    [
     23,
     "Lucy: “Why didn't you go into the cave?”"
    ]
   ]
  },
  {
   "k": "R4",
   "type": "mcq",
   "m": 1,
   "title": "Reading Part 4: Read the text about castles. Choose the right word (A, B or C).",
   "items": [
    [
     24,
     "Castles are big buildings ___ kings and queens lived.",
     [
      "where",
      "who",
      "what"
     ]
    ],
    [
     25,
     "Most castles ___ built a long time ago.",
     [
      "was",
      "are",
      "were"
     ]
    ],
    [
     26,
     "Have you ___ visited a castle?",
     [
      "yet",
      "ever",
      "just"
     ]
    ],
    [
     27,
     "The ___ castle in the world is in the Czech Republic.",
     [
      "biggest",
      "bigger",
      "big"
     ]
    ]
   ]
  },
  {
   "k": "R6",
   "type": "cloze",
   "m": 1,
   "title": "Reading Part 6: Read the diary. Write ONE word. The first letter is there to help you.",
   "head": "Sunday",
   "paras": [
    "Today I went to the jungle {28} my family. We saw a monkey {29} was eating a banana!",
    "I have {30} seen such a funny animal. Tomorrow we are going {31} visit a cave."
   ],
   "hint": {
    "28": "w _ _ _",
    "29": "t _ _ _",
    "30": "n _ _ _ _",
    "31": "t _"
   }
  },
  {
   "k": "R7",
   "type": "write",
   "m": 0,
   "min": 20,
   "title": "Reading & Writing Part 7: Look at the three pictures: 👦🐕🏖️ → 🐕🕳️ → 👦💰😄. Write about this story. Write 20 or more words."
  }
 ],
 "key": {
  "1": "A",
  "2": "B",
  "3": "C",
  "4": [
   "parker"
  ],
  "5": [
   "12",
   "twelve"
  ],
  "6": [
   "friday"
  ],
  "7": [
   "a hat"
  ],
  "8": [
   "a camera"
  ],
  "9": [
   "a skateboard"
  ],
  "13": [
   "orange"
  ],
  "14": [
   "brown"
  ],
  "15": [
   "stop"
  ],
  "16": [
   "a passport"
  ],
  "17": [
   "a firefighter"
  ],
  "18": [
   "a desert"
  ],
  "19": [
   "a stamp"
  ],
  "20": "A",
  "21": "B",
  "22": "C",
  "23": "D",
  "28": [
   "with"
  ],
  "29": [
   "that",
   "which"
  ],
  "30": [
   "never"
  ],
  "31": [
   "to"
  ],
  "10": "B",
  "11": "C",
  "12": "A",
  "24": "A",
  "25": "C",
  "26": "B",
  "27": "A"
 }
};
