const QUESTIONS = [
  {
    "category": "Geography & Regional Identity",
    "q": "Which factor most directly shapes the ingredients, techniques and flavor preferences of China's regional cuisines?",
    "options": [
      "Only royal preferences",
      "Climate, terrain and agricultural profile",
      "Modern restaurant trends",
      "Imported kitchen equipment"
    ],
    "answer": 1,
    "why": "The unit explains that geography, climate, agriculture and cultural heritage influence local ingredients, techniques and flavors."
  },
  {
    "category": "Geography & Regional Identity",
    "q": "Which staple foods are especially associated with Northern China?",
    "options": [
      "Rice noodles and sticky rice",
      "Barley and yak butter",
      "Noodles, dumplings and steamed buns",
      "Taro and yam"
    ],
    "answer": 2,
    "why": "Cold winters and wheat cultivation make wheat-based foods such as noodles, dumplings and buns common in the north."
  },
  {
    "category": "Geography & Regional Identity",
    "q": "Which region is associated with rice, tropical fruits and seafood in the unit?",
    "options": [
      "Southern China",
      "Northern China",
      "Western China",
      "Central China"
    ],
    "answer": 0,
    "why": "The humid subtropical south, including Guangdong and Fujian, produces rice, tropical fruits and seafood."
  },
  {
    "category": "Geography & Regional Identity",
    "q": "Western Chinese provinces such as Sichuan and Yunnan are described as having which culinary character?",
    "options": [
      "Mild and buttery",
      "Bold and spicy",
      "Only sweet and sour",
      "Primarily wheat-free"
    ],
    "answer": 1,
    "why": "The unit connects western China's mountainous, landlocked geography with bold, spicy flavors and the use of chili, peppercorns and fermented ingredients."
  },
  {
    "category": "Geography & Regional Identity",
    "q": "Which regional cuisines are described as refined, slightly sweet and associated with fertile plains and river systems?",
    "options": [
      "Hunan and Sichuan",
      "Anhui and Shandong",
      "Jiangsu and Zhejiang",
      "Fujian and Guangdong"
    ],
    "answer": 2,
    "why": "Eastern provinces such as Jiangsu and Zhejiang are associated with fertile plains, river systems, refined flavors and freshwater fish."
  },
  {
    "category": "Geography & Regional Identity",
    "q": "Which region is especially associated with intense spice, pickled vegetables and smoked meats?",
    "options": [
      "Central China",
      "Eastern China",
      "Northern China",
      "Western China"
    ],
    "answer": 0,
    "why": "The unit describes Hunan in Central China as having intense spice, pickled vegetables and smoked meats."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which flavor sensation is characteristic of Sichuan cuisine?",
    "options": [
      "Only sweet",
      "Mala: numbing and spicy",
      "Mild and creamy",
      "Sour and herbal only"
    ],
    "answer": 1,
    "why": "Sichuan peppercorns and chili create the signature mala (numbing-spicy) sensation."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which cuisine emphasizes freshness, subtle seasoning and natural flavors?",
    "options": [
      "Hunan",
      "Shandong",
      "Cantonese",
      "Anhui"
    ],
    "answer": 2,
    "why": "Cantonese cuisine, associated with Guangdong, emphasizes freshness, subtle seasoning and natural flavors."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Sweet and sour carp and braised abalone are listed as signature dishes of which cuisine?",
    "options": [
      "Shandong",
      "Fujian",
      "Zhejiang",
      "Sichuan"
    ],
    "answer": 0,
    "why": "The unit lists sweet and sour carp, braised abalone and Dezhou braised chicken under Shandong cuisine."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which cuisine is known for umami-rich flavors and aromatic broths?",
    "options": [
      "Anhui",
      "Fujian",
      "Hunan",
      "Cantonese"
    ],
    "answer": 1,
    "why": "Fujian cuisine is described as umami-rich, soupy and delicate, with aromatic broths."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Compared with Sichuan cuisine, Hunan cuisine is described as:",
    "options": [
      "Less spicy and more numbing",
      "Even spicier but less numbing",
      "Always sweet",
      "Focused mainly on delicate seafood"
    ],
    "answer": 1,
    "why": "The unit states that Hunan is often even spicier than Sichuan but less numbing."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which cuisine is described as rustic, earthy and herbal, using wild mountain ingredients?",
    "options": [
      "Anhui",
      "Cantonese",
      "Jiangsu",
      "Shandong"
    ],
    "answer": 0,
    "why": "Anhui cuisine draws on wild mountain ingredients and traditional Chinese medicine; slow braising and stewing are favored."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which ingredient creates the signature mala sensation in Sichuan cooking?",
    "options": [
      "Lotus root",
      "Sichuan peppercorns",
      "Rock sugar",
      "Jinhua ham"
    ],
    "answer": 1,
    "why": "Sichuan peppercorns create the numbing component of mala."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Doubanjiang is described in the unit as:",
    "options": [
      "Fermented broad bean paste",
      "Sweet rice wine",
      "Dried shrimp powder",
      "Pickled bamboo shoots"
    ],
    "answer": 0,
    "why": "Doubanjiang is a fermented broad bean paste that provides a deep umami base."
  },
  {
    "category": "Eight Great Cuisines",
    "q": "Which ingredient is used in Fujian cuisine as a savory paste made from soy, garlic and dried seafood?",
    "options": [
      "Char siu sauce",
      "Shacha sauce",
      "Chili oil",
      "Black vinegar"
    ],
    "answer": 1,
    "why": "The unit describes shacha sauce as a savory paste made from soy, garlic and dried seafood."
  },
  {
    "category": "History & Culture",
    "q": "Chinese cuisine is described as dating back over approximately how many years?",
    "options": [
      "500 years",
      "1,000 years",
      "2,000 years",
      "5,000 years"
    ],
    "answer": 3,
    "why": "The historical section states that Chinese cuisine dates back over 5,000 years."
  },
  {
    "category": "History & Culture",
    "q": "Which dynasty emphasized harmony in meals, laying a foundation for culinary philosophy?",
    "options": [
      "Zhou",
      "Ming",
      "Qing",
      "Tang"
    ],
    "answer": 0,
    "why": "The unit attributes the emphasis on harmony in meals to the Zhou Dynasty."
  },
  {
    "category": "History & Culture",
    "q": "Which dynasty expanded trade via the Silk Road, introducing spices, fruits and cooking techniques?",
    "options": [
      "Shang",
      "Han",
      "Ming",
      "Qing"
    ],
    "answer": 1,
    "why": "The unit identifies the Han Dynasty as a period of Silk Road trade expansion."
  },
  {
    "category": "History & Culture",
    "q": "Which philosophy promoted etiquette, balance and communal dining?",
    "options": [
      "Taoism",
      "Buddhism",
      "Confucianism",
      "Legalism"
    ],
    "answer": 2,
    "why": "Confucianism is linked in the unit with etiquette, balance and communal dining."
  },
  {
    "category": "History & Culture",
    "q": "Which food symbol is associated with wealth?",
    "options": [
      "Fish",
      "Dumplings",
      "Rice balls",
      "Noodles"
    ],
    "answer": 1,
    "why": "The unit gives fish = abundance, dumplings = wealth and rice balls = reunion."
  },
  {
    "category": "History & Culture",
    "q": "Which items are specifically mentioned as arriving in China through Silk Road exchange?",
    "options": [
      "Coriander, sesame, grapes and walnuts",
      "Potatoes, tomatoes and corn",
      "Coffee, cocoa and vanilla",
      "Olives, lemons and capers"
    ],
    "answer": 0,
    "why": "The unit lists coriander, sesame, grapes and walnuts as Silk Road introductions."
  },
  {
    "category": "Staple Foods",
    "q": "Which staple foods are associated with Southern China?",
    "options": [
      "Wheat noodles and mantou",
      "White rice, sticky rice and rice noodles",
      "Barley and yak butter",
      "Millet and maize only"
    ],
    "answer": 1,
    "why": "The southern staple list includes white rice, sticky rice and rice noodles."
  },
  {
    "category": "Staple Foods",
    "q": "What is mantou?",
    "options": [
      "A steamed bun",
      "A rice wine",
      "A hot pot broth",
      "A noodle soup"
    ],
    "answer": 0,
    "why": "The northern staple section identifies mantou as steamed buns."
  },
  {
    "category": "Staple Foods",
    "q": "What is tsampa made from, according to the unit?",
    "options": [
      "Rice flour",
      "Barley flour",
      "Wheat starch",
      "Tapioca flour"
    ],
    "answer": 1,
    "why": "The western highland section describes barley flour (tsampa), mixed with salty yak butter tea."
  },
  {
    "category": "Staple Foods",
    "q": "Which staple combination is associated with Central China?",
    "options": [
      "Rice-wheat hybrids, sweet potatoes and millet",
      "Polished rice and rice wine only",
      "Barley, maize and yak butter",
      "Wheat, buns and dumplings only"
    ],
    "answer": 0,
    "why": "The Central China staple list includes rice-wheat hybrids, sweet potatoes and millet."
  },
  {
    "category": "Tools & Techniques",
    "q": "Which utensil is the centrepiece of Sichuan and Hunan cooking and is used for stir-frying, deep-frying and braising?",
    "options": [
      "Bamboo steamer",
      "Wok",
      "Stone mill",
      "Butter churn"
    ],
    "answer": 1,
    "why": "The unit identifies the wok as central to Sichuan and Hunan cooking."
  },
  {
    "category": "Tools & Techniques",
    "q": "What is the stated use of a stone mill in Western China?",
    "options": [
      "Grinding barley into flour for tsampa",
      "Steaming dumplings",
      "Making chili oil",
      "Slicing noodles"
    ],
    "answer": 0,
    "why": "Stone mills are used to grind barley into flour for tsampa."
  },
  {
    "category": "Tools & Techniques",
    "q": "Bamboo steamers are used for which foods in the unit?",
    "options": [
      "Peking duck and char siu",
      "Xiaolongbao and zongzi",
      "Sweet and sour carp",
      "Knife-cut noodles"
    ],
    "answer": 1,
    "why": "The eastern China tools section names xiaolongbao and zongzi among foods prepared in bamboo steamers."
  },
  {
    "category": "Tools & Techniques",
    "q": "Which technique preserves natural flavors and nutrients and is ideal for seafood and rice?",
    "options": [
      "Deep-frying",
      "Smoking",
      "Steaming",
      "Dry-frying"
    ],
    "answer": 2,
    "why": "The unit describes steaming as preserving natural flavors and nutrients."
  },
  {
    "category": "Tools & Techniques",
    "q": "What does red braising combine to create a glossy, rich finish?",
    "options": [
      "Soy sauce, sugar and aromatics",
      "Vinegar, citrus and mint",
      "Chili oil and sesame seeds only",
      "Milk, butter and flour"
    ],
    "answer": 0,
    "why": "Red braising combines soy sauce, sugar and aromatics."
  },
  {
    "category": "Chinese Hot Pot",
    "q": "What does the term huǒ guō literally mean?",
    "options": [
      "Tea house",
      "Fire pot",
      "Small plate",
      "Steamed basket"
    ],
    "answer": 1,
    "why": "The unit translates huǒ guō literally as “fire pot”."
  },
  {
    "category": "Chinese Hot Pot",
    "q": "What is the defining feature of Chinese hot pot dining?",
    "options": [
      "Food is baked in a communal oven",
      "Diners cook raw ingredients in simmering broth at the table",
      "All dishes are served individually pre-cooked",
      "Food is deep-fried at the table"
    ],
    "answer": 1,
    "why": "A simmering pot of broth is placed at the table's center and diners cook raw ingredients in it."
  },
  {
    "category": "Chinese Hot Pot",
    "q": "Which broth is associated with Sichuan mala hot pot?",
    "options": [
      "Chili, Sichuan peppercorns, garlic and fermented bean paste",
      "Only pork bones and goji berries",
      "Clear lamb broth without seasoning",
      "Mushroom broth with cream"
    ],
    "answer": 0,
    "why": "The Sichuan mala soup base is loaded with chili, Sichuan peppercorns, garlic and fermented bean paste."
  },
  {
    "category": "Chinese Hot Pot",
    "q": "What is the purpose of dipping sauces in hot pot?",
    "options": [
      "To cool the broth permanently",
      "To add a personalized final layer of flavor",
      "To replace the broth",
      "To preserve raw ingredients"
    ],
    "answer": 1,
    "why": "Diners customize sauces to add intensity, texture and personal flavor."
  },
  {
    "category": "Chinese Hot Pot",
    "q": "What does the circular hot pot symbolize in the unit's cultural explanation?",
    "options": [
      "Competition",
      "Wholeness and harmony",
      "Wealth from trade",
      "A royal hierarchy"
    ],
    "answer": 1,
    "why": "The circular pot represents wholeness and harmony and hot pot symbolizes reunion."
  },
  {
    "category": "Dim Sum",
    "q": "What does the term Dim Sum translate to?",
    "options": [
      "Fire pot",
      "Touch the heart",
      "Drink tea",
      "Golden parcel"
    ],
    "answer": 1,
    "why": "The unit explains that Dim Sum translates to “touch the heart”."
  },
  {
    "category": "Dim Sum",
    "q": "What does yum cha mean?",
    "options": [
      "Eat rice",
      "Drink tea",
      "Share dumplings",
      "Steam food"
    ],
    "answer": 1,
    "why": "Yum cha means “drink tea” and is the tea-and-togetherness ritual associated with dim sum."
  },
  {
    "category": "Dim Sum",
    "q": "What is the traditional two-finger table tap used to express?",
    "options": [
      "A request for the bill",
      "Thanks when someone refills your tea",
      "A signal to stop ordering",
      "A greeting to the chef"
    ],
    "answer": 1,
    "why": "The unit says tapping two fingers on the table expresses gratitude when tea is poured or refilled."
  },
  {
    "category": "Dim Sum",
    "q": "According to the serving tip, which dishes should generally be ordered first?",
    "options": [
      "Fried and baked items",
      "Desserts",
      "Steamed items",
      "Only meat dishes"
    ],
    "answer": 2,
    "why": "The unit recommends beginning with lighter steamed items, then moving to fried or baked foods."
  },
  {
    "category": "Dim Sum",
    "q": "Which of the following is a signature dim sum dish listed in the unit?",
    "options": [
      "Har Gow",
      "Peking Duck",
      "Mapo Tofu",
      "Sweet and Sour Carp"
    ],
    "answer": 0,
    "why": "Har Gow is listed as shrimp dumplings with translucent skin."
  },
  {
    "category": "Popular Chinese Dishes",
    "q": "Peking Duck is associated with which city or region?",
    "options": [
      "Shanghai",
      "Beijing",
      "Sichuan",
      "Guangzhou"
    ],
    "answer": 1,
    "why": "The unit lists Peking Duck as a Beijing dish."
  },
  {
    "category": "Popular Chinese Dishes",
    "q": "Which dish is a Sichuan stir-fry of diced chicken, peanuts and chilies?",
    "options": [
      "Mapo Tofu",
      "Kung Pao Chicken",
      "Char Siu",
      "Xiaolongbao"
    ],
    "answer": 1,
    "why": "Kung Pao Chicken is described as a spicy stir-fry of diced chicken, peanuts and chilies."
  },
  {
    "category": "Popular Chinese Dishes",
    "q": "Mapo Tofu is characterized by silken tofu in a spicy, oily sauce with minced pork and:",
    "options": [
      "Shacha sauce",
      "Doubanjiang",
      "Hoisin sauce",
      "Char siu glaze"
    ],
    "answer": 1,
    "why": "The unit lists doubanjiang and Sichuan peppercorns among Mapo Tofu's core ingredients."
  },
  {
    "category": "Popular Chinese Dishes",
    "q": "Xiaolongbao are best described as:",
    "options": [
      "Crispy spring rolls",
      "Soup-filled dumplings steamed in bamboo baskets",
      "Roasted duck pancakes",
      "Pan-fried turnip cakes"
    ],
    "answer": 1,
    "why": "Xiaolongbao are delicate Shanghai dumplings filled with meat and hot soup, steamed in bamboo baskets."
  },
  {
    "category": "Popular Chinese Dishes",
    "q": "Which dish is a Cantonese sweet-and-savory roasted pork with a red glaze?",
    "options": [
      "Char Siu",
      "Chow Mein",
      "Mapo Tofu",
      "Hot and Sour Soup"
    ],
    "answer": 0,
    "why": "Char Siu is Cantonese BBQ pork with a sweet and savory red glaze."
  }
];
