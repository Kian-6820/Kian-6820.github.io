// Bài 22 – Sân chơi. Cách viết bài: xem quiz.html (select, mcq, cloze, fill, write; "listen" = bài nghe đọc bằng giọng của máy).
window.QUIZ = {
 "id": "tan-hw22",
 "title": "Bài 22 – Sân chơi",
 "desc": "Nghe tô màu và viết (Listening Part 5), từ vựng sân chơi, vị trí, điền từ Part 6. 15 câu, khoảng 20 phút.",
 "sections": [
  {
   "k": "A",
   "type": "select",
   "m": 1,
   "title": "Listen. What colour or word goes on each thing? Choose.",
   "list": "chips",
   "listen": [
    "Look at the picture of the park. Can you see the boy on the roundabout? Colour his helmet orange.",
    "Now find the two kites. Colour the kite next to the bird purple.",
    "There’s a skateboard behind the tree. Write the word ZOOM on it.",
    "Can you see the puppet on the bench? Colour it pink.",
    "And the swing between the trees. Colour it brown."
   ],
   "opts": [
    [
     "blue",
     "blue"
    ],
    [
     "brown",
     "brown"
    ],
    [
     "orange",
     "orange"
    ],
    [
     "pink",
     "pink"
    ],
    [
     "purple",
     "purple"
    ],
    [
     "zoom",
     "zoom"
    ]
   ],
   "items": [
    [
     1,
     "the helmet of the boy on the roundabout"
    ],
    [
     2,
     "the kite next to the bird"
    ],
    [
     3,
     "the skateboard behind the tree (write)"
    ],
    [
     4,
     "the puppet on the bench"
    ],
    [
     5,
     "the swing between the trees"
    ]
   ]
  },
  {
   "k": "B",
   "type": "mcq",
   "m": 1,
   "title": "Look: 🌳 tree – 🛝 swing – 🎠 roundabout (in a line). ⛑️ helmet is under the swing. Choose the right word.",
   "items": [
    [
     6,
     "The swing is ___ the tree and the roundabout.",
     [
      "behind",
      "between",
      "on"
     ]
    ],
    [
     7,
     "The helmet is ___ the swing.",
     [
      "under",
      "on",
      "in"
     ]
    ],
    [
     8,
     "The roundabout is next ___ the swing.",
     [
      "of",
      "at",
      "to"
     ]
    ],
    [
     9,
     "The kite is flying ___ the sky.",
     [
      "in",
      "on",
      "under"
     ]
    ],
    [
     10,
     "There’s a cat sitting ___ the bench.",
     [
      "in",
      "between",
      "on"
     ]
    ]
   ]
  },
  {
   "k": "C",
   "type": "cloze",
   "m": 1,
   "title": "Read the diary. Write ONE word. The first letter is there to help you.",
   "head": "At the park",
   "paras": [
    "Today I went to the park {11} my cousin. We played on the swings and then we flew a kite.",
    "The wind was very strong, {12} the kite went really high! Then it got stuck {13} a tree.",
    "My cousin climbed up and got it. Next time I’m going to bring {14} skateboard. I’ll {15} my helmet too!"
   ],
   "hint": {
    "11": "w _ _ _",
    "12": "s _",
    "13": "i _",
    "14": "m _",
    "15": "w _ _ _"
   }
  }
 ],
 "key": {
  "1": [
   "orange"
  ],
  "2": [
   "purple"
  ],
  "3": [
   "zoom"
  ],
  "4": [
   "pink"
  ],
  "5": [
   "brown"
  ],
  "11": [
   "with"
  ],
  "12": [
   "so"
  ],
  "13": [
   "in"
  ],
  "14": [
   "my"
  ],
  "15": [
   "wear"
  ],
  "6": "B",
  "7": "A",
  "8": "C",
  "9": "A",
  "10": "C"
 }
};
