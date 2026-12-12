window.RECOMP_DATA = {
  profile: {
    age: 36,
    height: "6'2\"",
    startWeight: 203,
    goalWeight: 190,
    goalWaistDrop: "3.5 - 4.5 in",
    dietRule: "Strictly NO Beef, NO Pork, NO Turkey",
    macros: {
      training: { kcal: 2350, protein: 200, carbs: 225, fat: 72 },
      recovery: { kcal: 2150, protein: 200, carbs: 175, fat: 72 }
    },
    weeklyQuota: {
      wod: 3,
      run: 3,
      ruck: 1
    }
  },

  videos: {
    warmup: { id: "sI8h1xNUxcE", title: "CrossFit Warm-Up with Matt Chan", category: "Warm-Up" },
    mobility: { id: "n7Qnv3HfMqw", title: "CrossFit Stretching & Hip Mobility (Kelly Starrett)", category: "Stretch" },
    samson: { id: "lQhBLId_y6s", title: "Samson Hip Flexor & Overhead Stretch", category: "Stretch" },
    deadlift: { id: "1ZXobu7JvvE", title: "The Deadlift — Official CrossFit Demo", category: "Barbell" },
    powerClean: { id: "KwYJTpQ_x5A", title: "The Power Clean — Official CrossFit Demo", category: "Barbell" },
    squatClean: { id: "Ty14ogq_Vok", title: "The Clean — Official CrossFit Demo", category: "Barbell" },
    frontSquat: { id: "uYumuL_G_V0", title: "The Front Squat — Official CrossFit Demo", category: "Barbell" },
    pushPress: { id: "iaBVSJm78ko", title: "The Push Press — Official CrossFit Demo", category: "Barbell" },
    pushJerk: { id: "VrHNJXoSyXw", title: "The Push Jerk — Official CrossFit Demo", category: "Barbell" },
    thruster: { id: "aea5BGj9a8Y", title: "The Thruster — CrossFit Foundational Movement", category: "Barbell" },
    powerSnatch: { id: "TL8SMp7RdXQ", title: "The Power Snatch — Official CrossFit Demo", category: "Barbell" },
    ohs: { id: "pn8mqlG0nkE", title: "The Overhead Squat — Official CrossFit Demo", category: "Barbell" },
    sdhp: { id: "gh55vVlwlQg", title: "Sumo Deadlift High Pull — Official CrossFit Demo", category: "Barbell" },
    kbSwing: { id: "mKDIuUbH94Q", title: "The Kettlebell Swing — Official CrossFit Demo", category: "Kettlebell" },
    dbSnatch: { id: "3mlhF3dptAo", title: "The Dumbbell Power Snatch — Official CrossFit Demo", category: "Dumbbell" },
    boxJump: { id: "52r_Ul5k03g", title: "The Box Jump — Official CrossFit Demo", category: "Plyo / Gymnastics" },
    rowing: { id: "fxfhQMbATCw", title: "Rowing Technique Tips — Official CrossFit Demo", category: "Conditioning" },
    airSquat: { id: "a_fb6Kz7FQg", title: "The Air Squat with Chris Spealler — CrossFit", category: "Bodyweight" },
    pushUp: { id: "0pkjOk0EiAk", title: "The Push-Up — Official CrossFit Demo", category: "Gymnastics" },
    burpee: { id: "auBLPXO8Fww", title: "The Burpee — Official CrossFit Demo", category: "Bodyweight" },
    lunge: { id: "DlhojghkaQ0", title: "The Walking Lunge — Official CrossFit Demo", category: "Bodyweight" },
    hspu: { id: "qbRbM6d5ddM", title: "Handstand Push-Up Variations — Official CrossFit", category: "Gymnastics" },
    hollow: { id: "BvqWqzB4OXY", title: "Gymnastics Hollow Body Position — Official CrossFit", category: "Gymnastics / Core" },
    plank: { id: "Og6zTet9Mdg", title: "Plank Variations — Official CrossFit Demo", category: "Gymnastics / Core" },
    sitUp: { id: "q4ap_8wpaF8", title: "Sit-Up Mechanics — Official CrossFit Demo", category: "Gymnastics / Core" }
  },

  // COMPLETE RECIPE LIBRARY (21 full recipes — Breakfasts, Shakes, Lunches, Dinners & Snacks)
  // Zero beef, pork, or turkey. Every recipe automatically drives macros & dynamic grocery list!
  recipes: {
    // ===== BREAKFASTS (5) =====
    "bf-oats-eggs": {
      id: "bf-oats-eggs",
      slotType: "breakfast",
      cuisine: "Mediterranean",
      title: "Eggs, Egg Whites & Berry Cinnamon Oats",
      prepTime: "12 min",
      summary: "2 whole eggs + 3/4 cup liquid egg whites with spinach alongside warm blueberry cinnamon oats.",
      macros: { kcal: 550, p: 45, c: 56, f: 15 },
      ingredients: [
        { qty: "2 large", item: "Pasture-raised whole eggs", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "3/4 cup (180 ml)", item: "Liquid 100% egg whites", cat: "Proteins & Dairy", gKey: "Liquid Egg Whites" },
        { qty: "1 cup", item: "Fresh baby spinach", cat: "Produce", gKey: "Baby Spinach" },
        { qty: "1/2 cup (40 g)", item: "Dry rolled oats", cat: "Grains & Legumes", gKey: "Rolled Oats" },
        { qty: "3/4 cup", item: "Fresh or frozen blueberries", cat: "Produce", gKey: "Blueberries" },
        { qty: "1/2 tsp", item: "Ground cinnamon + pinch sea salt", cat: "Spices & Pantry", gKey: "Cinnamon & Basic Spices" }
      ],
      steps: [
        "Bring 1 cup water and a pinch of salt to a boil in a small saucepan. Stir in 1/2 cup rolled oats and cinnamon; simmer 5 minutes until creamy.",
        "Fold 3/4 cup blueberries into the warm oats and remove from heat.",
        "Lightly coat a nonstick skillet with avocado oil spray over medium heat. Wilt baby spinach for 45 seconds.",
        "Whisk 2 whole eggs + 3/4 cup liquid egg whites with salt and black pepper, pour over spinach, and scramble gently for 2–3 minutes until just set.",
        "Serve savory eggs alongside warm berry oats."
      ]
    },
    "bf-moong-chilla": {
      id: "bf-moong-chilla",
      slotType: "breakfast",
      cuisine: "Indian",
      title: "Moong Dal Chillas & Spiced Egg-White Bhurji",
      prepTime: "18 min",
      summary: "2 crisp Vitamix yellow moong dal savory crepes paired with masala onion-tomato egg bhurji.",
      macros: { kcal: 515, p: 46, c: 46, f: 15 },
      ingredients: [
        { qty: "1/2 cup (95 g)", item: "Split yellow moong dal (soaked 2+ hrs or overnight)", cat: "Grains & Legumes", gKey: "Split Yellow Moong Dal" },
        { qty: "2 large", item: "Whole eggs", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "3/4 cup (180 ml)", item: "Liquid egg whites", cat: "Proteins & Dairy", gKey: "Liquid Egg Whites" },
        { qty: "1/4 cup", item: "Finely chopped red onion + 1/2 tomato + cilantro", cat: "Produce", gKey: "Red Onions & Tomatoes" },
        { qty: "1/2 inch", item: "Fresh ginger + 1 green chili + 1/2 tsp cumin & turmeric", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" },
        { qty: "1 tsp", item: "Avocado or olive oil", cat: "Spices & Pantry", gKey: "Extra-Virgin Olive / Avocado Oil" }
      ],
      steps: [
        "Drain soaked moong dal and blend in your Vitamix 5200 with ginger, 1/4 tsp cumin, pinch of salt, and 1/3 cup water until smooth pancake-like batter.",
        "Heat a nonstick tawa/skillet on medium, lightly brush with 1/2 tsp oil, pour half the batter and spread thin into a crisp crepe. Cook 2.5 min per side; repeat for 2nd chilla.",
        "In the same pan with remaining 1/2 tsp oil, sauté chopped onion, tomato, turmeric, and green chili for 2 minutes.",
        "Pour in 2 whole eggs + 3/4 cup liquid egg whites, scramble into fluffy masala bhurji (2–3 min), garnish with fresh cilantro, and serve with hot chillas."
      ]
    },
    "bf-paneer-bhurji": {
      id: "bf-paneer-bhurji",
      slotType: "breakfast",
      cuisine: "Indian",
      title: "Masala Paneer & Egg-White Bhurji with Sweet Potato",
      prepTime: "16 min",
      summary: "Low-fat crumbled paneer & egg-white masala scramble with crispy roasted sweet potato cubes.",
      macros: { kcal: 540, p: 46, c: 48, f: 17 },
      ingredients: [
        { qty: "80 g (3 oz)", item: "Low-fat paneer, crumbled", cat: "Proteins & Dairy", gKey: "Low-Fat Paneer" },
        { qty: "1 cup (240 ml)", item: "Liquid egg whites + 1 whole egg", cat: "Proteins & Dairy", gKey: "Liquid Egg Whites" },
        { qty: "1 large", item: "Whole egg", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "200 g (1 med)", item: "Sweet potato, diced small", cat: "Produce", gKey: "Sweet Potatoes" },
        { qty: "1/3 cup", item: "Diced onion, tomato, green chili & cilantro", cat: "Produce", gKey: "Red Onions & Tomatoes" },
        { qty: "1 tsp", item: "Avocado oil + cumin, turmeric & garam masala", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Toss diced sweet potato with cooking spray, salt, and cumin; air-fry at 400°F for 12 minutes (or microwave 4 min then crisp in pan).",
        "Heat 1 tsp oil in a skillet over medium heat. Add cumin seeds, diced onion, and green chili; sauté 2 minutes until translucent.",
        "Stir in chopped tomato, 1/4 tsp turmeric, and 1/4 tsp garam masala; cook 1 minute until soft.",
        "Add crumbled low-fat paneer and cook 2 minutes, then pour in 1 whole egg + 1 cup liquid egg whites and scramble until cooked through.",
        "Top with cilantro and serve alongside crispy sweet potato hash."
      ]
    },
    "bf-vitamix-pancakes": {
      id: "bf-vitamix-pancakes",
      slotType: "breakfast",
      cuisine: "Vitamix",
      title: "Vitamix Protein Banana-Oat Pancakes",
      prepTime: "12 min",
      summary: "Fluffy high-protein blender pancakes made in your Vitamix 5200 with Ascent Whey, oats & berries.",
      macros: { kcal: 550, p: 46, c: 62, f: 13 },
      ingredients: [
        { qty: "2/3 cup (55 g)", item: "Rolled oats", cat: "Grains & Legumes", gKey: "Rolled Oats" },
        { qty: "1 scoop (31 g)", item: "Ascent Whey Protein (Vanilla)", cat: "Proteins & Dairy", gKey: "Ascent Whey Protein" },
        { qty: "1 large", item: "Whole egg", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "1/2 cup (120 ml)", item: "Liquid egg whites", cat: "Proteins & Dairy", gKey: "Liquid Egg Whites" },
        { qty: "1/2 medium", item: "Ripe banana + 3/4 cup fresh berries", cat: "Produce", gKey: "Bananas" },
        { qty: "1/2 tsp", item: "Baking powder + cinnamon + 1/4 cup almond milk", cat: "Spices & Pantry", gKey: "Unsweetened Almond Milk" }
      ],
      steps: [
        "Add oats, Ascent Whey, whole egg, liquid egg whites, 1/2 banana, almond milk, baking powder, and cinnamon to your Vitamix 5200.",
        "Blend on Variable 5–7 for 20–25 seconds until smooth batter forms (let rest 2 minutes to thicken).",
        "Heat a nonstick griddle over medium-low heat and lightly mist with avocado oil spray.",
        "Pour 3–4 pancakes, cook 2 minutes until bubbles appear on top, flip and cook 1.5 minutes more.",
        "Top with 3/4 cup mixed berries and a dusting of cinnamon."
      ]
    },
    "bf-shakshuka": {
      id: "bf-shakshuka",
      slotType: "breakfast",
      cuisine: "Mediterranean",
      title: "Weekend Shakshuka Eggs & Whites with Sourdough",
      prepTime: "18 min",
      summary: "Eggs & egg whites poached in spiced tomato-bell-pepper sauce with crumbled feta and toasted sourdough.",
      macros: { kcal: 560, p: 44, c: 54, f: 18 },
      ingredients: [
        { qty: "2 large", item: "Whole eggs", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "3/4 cup (180 ml)", item: "Liquid egg whites", cat: "Proteins & Dairy", gKey: "Liquid Egg Whites" },
        { qty: "1 cup", item: "Crushed tomatoes + 1/2 diced red bell pepper", cat: "Produce", gKey: "Bell Peppers & Tomatoes" },
        { qty: "1 oz (28 g)", item: "Crumbled feta cheese", cat: "Proteins & Dairy", gKey: "Feta Cheese" },
        { qty: "2 slices", item: "Sprouted Ezekiel or artisan sourdough bread", cat: "Grains & Legumes", gKey: "Sourdough / Sprouted Bread" },
        { qty: "1 tsp", item: "Olive oil + garlic, smoked paprika & cumin", cat: "Spices & Pantry", gKey: "Extra-Virgin Olive / Avocado Oil" }
      ],
      steps: [
        "Warm 1 tsp olive oil in a skillet over medium heat; sauté diced bell pepper and 2 minced garlic cloves for 3 minutes.",
        "Add 1 cup crushed tomatoes, 1/2 tsp cumin, 1/2 tsp smoked paprika, salt, and pepper. Simmer 5 minutes until thickened.",
        "Pour liquid egg whites evenly into the sauce, then make 2 small wells and crack whole eggs inside.",
        "Cover skillet with a lid and cook 4–5 minutes until whites are set and yolks are jammy.",
        "Crumble 1 oz feta on top and serve hot with 2 slices toasted sourdough."
      ]
    },

    // ===== VITAMIX 5200 + ASCENT WHEY SHAKES (4) =====
    "sh-recovery": {
      id: "sh-recovery",
      slotType: "shake",
      cuisine: "Vitamix",
      title: "Post-WOD Berry-Banana Recovery Blast",
      prepTime: "3 min",
      summary: "Fast-digesting native Ascent Whey, banana, wild blueberries, spinach & chia for post-barbell recovery.",
      macros: { kcal: 430, p: 46, c: 48, f: 7 },
      ingredients: [
        { qty: "1.5 scoops", item: "Ascent Whey Protein (Vanilla or Chocolate) + 5g Creatine", cat: "Proteins & Dairy", gKey: "Ascent Whey Protein" },
        { qty: "1 cup", item: "Unsweetened almond milk + 1/2 cup cold water + 4 ice cubes", cat: "Spices & Pantry", gKey: "Unsweetened Almond Milk" },
        { qty: "1 medium", item: "Frozen banana", cat: "Produce", gKey: "Bananas" },
        { qty: "3/4 cup", item: "Frozen wild blueberries", cat: "Produce", gKey: "Blueberries" },
        { qty: "1 big handful", item: "Fresh baby spinach", cat: "Produce", gKey: "Baby Spinach" },
        { qty: "1 tbsp", item: "Chia seeds + pinch of sea salt", cat: "Spices & Pantry", gKey: "Chia / Flax Seeds" }
      ],
      steps: [
        "Add almond milk, cold water, spinach, Ascent Whey, creatine, and chia seeds to the Vitamix 5200 container first.",
        "Add frozen banana, frozen wild blueberries, and ice cubes on top.",
        "Start on Variable 1, quickly ramp to Variable 10, then flip to High for 45 seconds until silky smooth."
      ]
    },
    "sh-lassi": {
      id: "sh-lassi",
      slotType: "shake",
      cuisine: "Indian Vitamix",
      title: "High-Protein Mango-Cardamom Whey Lassi",
      prepTime: "3 min",
      summary: "Creamy café-style Indian mango lassi powered by 0% Greek yogurt (dahi), Ascent Whey & cardamom.",
      macros: { kcal: 410, p: 47, c: 38, f: 8 },
      ingredients: [
        { qty: "1 scoop", item: "Ascent Whey Protein (Vanilla) + 5g Creatine", cat: "Proteins & Dairy", gKey: "Ascent Whey Protein" },
        { qty: "3/4 cup (170 g)", item: "0% Plain Greek Yogurt (Dahi)", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" },
        { qty: "3/4 cup", item: "Frozen mango chunks", cat: "Produce", gKey: "Frozen Mango" },
        { qty: "3/4 cup", item: "Unsweetened almond milk or cold water + 5 ice cubes", cat: "Spices & Pantry", gKey: "Unsweetened Almond Milk" },
        { qty: "1 tbsp", item: "Ground flaxseed or chia seeds", cat: "Spices & Pantry", gKey: "Chia / Flax Seeds" },
        { qty: "1/4 tsp", item: "Ground cardamom (elaichi) + pinch of turmeric", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Place liquid, 0% Greek yogurt, Ascent Whey, creatine, cardamom, turmeric, and flax/chia into the Vitamix 5200.",
        "Top with frozen mango chunks and ice cubes.",
        "Blend Variable 1 → 9 for 40 seconds until thick, frothy, and cold."
      ]
    },
    "sh-green": {
      id: "sh-green",
      slotType: "shake",
      cuisine: "Vitamix",
      title: "Belly-Fat Shredder Green Avocado Smoothie",
      prepTime: "3 min",
      summary: "Lower-carb anti-inflammatory green protein shake with avocado, pineapple, ginger, lemon & spinach.",
      macros: { kcal: 390, p: 42, c: 28, f: 12 },
      ingredients: [
        { qty: "1.5 scoops", item: "Ascent Whey Protein (Vanilla or Unflavored) + 5g Creatine", cat: "Proteins & Dairy", gKey: "Ascent Whey Protein" },
        { qty: "1/3 medium", item: "Ripe avocado", cat: "Produce", gKey: "Avocados" },
        { qty: "1/2 cup", item: "Frozen pineapple chunks", cat: "Produce", gKey: "Frozen Pineapple" },
        { qty: "1.5 cups", item: "Fresh spinach or kale", cat: "Produce", gKey: "Baby Spinach" },
        { qty: "1/2 inch", item: "Fresh ginger root + juice of 1/2 lemon", cat: "Produce", gKey: "Lemons & Limes" },
        { qty: "1.25 cups", item: "Cold water + 5 ice cubes", cat: "Spices & Pantry", gKey: "Cinnamon & Basic Spices" }
      ],
      steps: [
        "Pour cold water and fresh lemon juice into your Vitamix 5200.",
        "Add spinach, peeled ginger, avocado, Ascent Whey, creatine, frozen pineapple, and ice.",
        "Ramp Variable 1 → High and blend 50 seconds until bright emerald and completely smooth."
      ]
    },
    "sh-mocha": {
      id: "sh-mocha",
      slotType: "shake",
      cuisine: "Vitamix",
      title: "Iced Mocha-Almond Muscle Shake",
      prepTime: "3 min",
      summary: "Pre-workout or afternoon cold-brew chocolate Ascent Whey shake with almond butter & frozen banana.",
      macros: { kcal: 415, p: 45, c: 32, f: 11 },
      ingredients: [
        { qty: "1.5 scoops", item: "Ascent Whey Protein (Chocolate) + 5g Creatine", cat: "Proteins & Dairy", gKey: "Ascent Whey Protein" },
        { qty: "1/2 cup", item: "Chilled cold-brew coffee + 3/4 cup almond milk", cat: "Spices & Pantry", gKey: "Unsweetened Almond Milk" },
        { qty: "1/2 medium", item: "Frozen banana", cat: "Produce", gKey: "Bananas" },
        { qty: "1 tbsp", item: "Natural almond butter", cat: "Spices & Pantry", gKey: "Almond Butter & Nuts" },
        { qty: "1 tbsp", item: "Unsweetened cocoa powder + 6 ice cubes", cat: "Spices & Pantry", gKey: "Cinnamon & Basic Spices" }
      ],
      steps: [
        "Add cold brew, almond milk, Ascent Whey, creatine, cocoa powder, and almond butter to your Vitamix 5200.",
        "Add 1/2 frozen banana and ice cubes.",
        "Blend Variable 1 → High for 35 seconds until frappe-thick."
      ]
    },

    // ===== LUNCHES (4) =====
    "ln-tandoori-bowl": {
      id: "ln-tandoori-bowl",
      slotType: "lunch",
      cuisine: "Indian",
      title: "Tandoori Chicken Tikka & Kala Chana Rice Bowl",
      prepTime: "20 min",
      summary: "Yogurt-marinated tandoori chicken breast over basmati rice with spiced chickpeas & cucumber-mint raita.",
      macros: { kcal: 640, p: 58, c: 62, f: 15 },
      ingredients: [
        { qty: "7 oz (200 g)", item: "Chicken breast, cubed", cat: "Proteins & Dairy", gKey: "Chicken Breast" },
        { qty: "3 tbsp", item: "0% Plain Greek yogurt (for marinade + raita)", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" },
        { qty: "3/4 cup cooked", item: "Steamed aged basmati rice", cat: "Grains & Legumes", gKey: "Basmati Rice" },
        { qty: "1/2 cup", item: "Cooked black chickpeas (kala chana) or chickpeas", cat: "Grains & Legumes", gKey: "Chickpeas / Kala Chana" },
        { qty: "1 cup", item: "Diced cucumber, bell pepper, red onion & fresh mint", cat: "Produce", gKey: "Cucumbers & Fresh Herbs" },
        { qty: "1.5 tsp", item: "Ginger-garlic paste, Kashmiri chili, turmeric, garam masala & 1 tsp oil", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Toss cubed chicken breast with 2 tbsp Greek yogurt, ginger-garlic paste, 1 tsp Kashmiri chili/paprika, 1/2 tsp turmeric, 1/2 tsp garam masala, lemon juice, and salt (marinate 10 min or overnight).",
        "Air-fry at 400°F for 11–12 minutes (or sear in a hot skillet with 1 tsp oil for 6–7 min) until lightly charred and 165°F internal.",
        "Mix remaining 1 tbsp Greek yogurt with grated cucumber, chopped mint, roasted cumin, and pinch of salt for quick raita.",
        "Assemble bowl with 3/4 cup warm basmati rice, warmed chickpeas, tandoori chicken, crisp veggies, and cool mint raita."
      ]
    },
    "ln-med-chicken": {
      id: "ln-med-chicken",
      slotType: "lunch",
      cuisine: "Mediterranean",
      title: "Mediterranean Grilled Chicken & Chickpea Farro Bowl",
      prepTime: "18 min",
      summary: "Lemon-oregano chicken breast with farro/quinoa, chickpeas, cucumber, tomatoes, olives & feta.",
      macros: { kcal: 650, p: 56, c: 60, f: 20 },
      ingredients: [
        { qty: "7 oz (200 g)", item: "Chicken breast", cat: "Proteins & Dairy", gKey: "Chicken Breast" },
        { qty: "1/2 cup cooked", item: "Cooked farro or quinoa", cat: "Grains & Legumes", gKey: "Quinoa / Farro" },
        { qty: "1/2 cup", item: "Rinsed canned chickpeas", cat: "Grains & Legumes", gKey: "Chickpeas / Kala Chana" },
        { qty: "1 oz (28 g)", item: "Crumbled feta cheese", cat: "Proteins & Dairy", gKey: "Feta Cheese" },
        { qty: "1.5 cups", item: "Chopped cucumber, cherry tomatoes, red onion & greens", cat: "Produce", gKey: "Cucumbers & Fresh Herbs" },
        { qty: "1 tbsp", item: "Extra-virgin olive oil + lemon juice, oregano & garlic", cat: "Spices & Pantry", gKey: "Extra-Virgin Olive / Avocado Oil" }
      ],
      steps: [
        "Season chicken breast with dried oregano, garlic powder, salt, pepper, and lemon zest.",
        "Grill or pan-sear in 1 tsp olive oil for 5–6 minutes per side until cooked through; rest 3 minutes and slice.",
        "Whisk remaining 2 tsp olive oil with fresh lemon juice, pinch of oregano, and salt.",
        "Layer farro/quinoa, chickpeas, cucumber, cherry tomatoes, and greens in a bowl. Top with sliced chicken, feta, and lemon dressing."
      ]
    },
    "ln-tofu-paneer": {
      id: "ln-tofu-paneer",
      slotType: "lunch",
      cuisine: "Indian",
      title: "Light Yogurt-Gravy Tofu & Paneer Tikka Masala",
      prepTime: "22 min",
      summary: "Air-fried extra-firm tofu & low-fat paneer in creamy Vitamix tomato-yogurt tikka sauce (zero cream!) over jeera quinoa.",
      macros: { kcal: 625, p: 50, c: 58, f: 20 },
      ingredients: [
        { qty: "5 oz (140 g)", item: "Extra-firm tofu, pressed & cubed", cat: "Proteins & Dairy", gKey: "Extra-Firm Tofu" },
        { qty: "4 oz (110 g)", item: "Low-fat paneer, cubed", cat: "Proteins & Dairy", gKey: "Low-Fat Paneer" },
        { qty: "3/4 cup cooked", item: "Jeera (cumin) quinoa or basmati rice", cat: "Grains & Legumes", gKey: "Quinoa / Farro" },
        { qty: "1 cup", item: "Crushed tomatoes + 1/2 onion + 2 tbsp 0% Greek yogurt", cat: "Produce", gKey: "Red Onions & Tomatoes" },
        { qty: "1 cup", item: "Sliced bell peppers & cucumber side salad", cat: "Produce", gKey: "Bell Peppers & Tomatoes" },
        { qty: "1.5 tsp", item: "Avocado oil + ginger-garlic, garam masala, coriander & kasuri methi", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Toss cubed tofu and low-fat paneer with turmeric, chili powder, and salt; air-fry at 400°F for 10 min until golden.",
        "Sauté diced onion, ginger-garlic paste, and bell pepper in 1.5 tsp oil for 4 minutes. Add crushed tomatoes, garam masala, and coriander; simmer 5 minutes.",
        "Blend the tomato-onion base with 2 tbsp 0% Greek yogurt in your Vitamix 5200 (or leave chunky) for a velvety zero-cream tikka gravy.",
        "Return sauce to low heat, fold in crispy tofu & paneer for 3 minutes, garnish with cilantro, and serve over jeera quinoa."
      ]
    },
    "ln-tuna-sushi": {
      id: "ln-tuna-sushi",
      slotType: "lunch",
      cuisine: "Coastal Bowl",
      title: "Spicy Wild Tuna & Avocado Sushi Rice Bowl",
      prepTime: "10 min",
      summary: "Zero-cook 10-minute high-protein sushi bowl with wild tuna, Greek-yogurt sriracha, rice, cucumber & avocado.",
      macros: { kcal: 605, p: 52, c: 59, f: 17 },
      ingredients: [
        { qty: "7 oz (2 cans/pouches)", item: "Wild skipjack or albacore tuna in water, drained", cat: "Proteins & Dairy", gKey: "Wild Canned / Pouch Tuna" },
        { qty: "3/4 cup cooked", item: "Warm jasmine or basmati rice", cat: "Grains & Legumes", gKey: "Basmati Rice" },
        { qty: "1/3 medium", item: "Avocado, sliced", cat: "Produce", gKey: "Avocados" },
        { qty: "1 cup", item: "Sliced cucumber, shredded carrots & nori strips", cat: "Produce", gKey: "Cucumbers & Fresh Herbs" },
        { qty: "2 tbsp", item: "0% Greek yogurt + 1 tsp sriracha + 1 tbsp low-sodium soy/aminos", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" }
      ],
      steps: [
        "Drain tuna well and flake into a bowl with 2 tbsp Greek yogurt, 1 tsp sriracha, 1/2 tsp sesame oil (optional), and squeeze of lime.",
        "Place warm rice in a bowl and drizzle with 1 tbsp coconut aminos or low-sodium soy sauce.",
        "Top with spicy tuna, cucumber slices, shredded carrots, sliced avocado, and crushed roasted nori sheets."
      ]
    },

    // ===== DINNERS (5) =====
    "dn-kerala-salmon": {
      id: "dn-kerala-salmon",
      slotType: "dinner",
      cuisine: "Indian",
      title: "Kerala Lemon-Turmeric Wild Salmon Curry & Quinoa",
      prepTime: "22 min",
      summary: "Omega-3 rich wild salmon poached in fragrant light coconut, turmeric & curry-leaf gravy with quinoa and broccoli/bhindi.",
      macros: { kcal: 690, p: 54, c: 52, f: 29 },
      ingredients: [
        { qty: "8 oz (225 g)", item: "Wild salmon fillet, cut into 2 pieces", cat: "Proteins & Dairy", gKey: "Wild Salmon Fillets" },
        { qty: "1/3 cup", item: "Light coconut milk", cat: "Spices & Pantry", gKey: "Light Coconut Milk" },
        { qty: "3/4 cup cooked", item: "Cooked quinoa or basmati rice", cat: "Grains & Legumes", gKey: "Quinoa / Farro" },
        { qty: "2 cups", item: "Broccoli florets or sliced bhindi (okra)", cat: "Produce", gKey: "Broccoli / Cauliflower / Okra" },
        { qty: "1/2 cup", item: "Sliced onion, 1 tomato, ginger, garlic & curry leaves", cat: "Produce", gKey: "Red Onions & Tomatoes" },
        { qty: "1 tsp", item: "Avocado oil + mustard seeds, turmeric, chili powder & lemon", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Rub salmon with 1/4 tsp turmeric, pinch of chili powder, salt, and lemon juice.",
        "Heat 1 tsp oil in a wide skillet; pop 1/2 tsp mustard seeds and curry leaves, then sauté onion, ginger, and garlic 3 minutes.",
        "Add diced tomato, 1/2 tsp turmeric, and 1/2 cup water; simmer 4 minutes until soft. Pour in 1/3 cup light coconut milk.",
        "Nestle salmon fillets into the simmering curry, cover, and gently poach 7–8 minutes until flaky.",
        "Steam or roast broccoli/bhindi alongside and serve everything over 3/4 cup warm quinoa with a fresh squeeze of lemon."
      ]
    },
    "dn-garlic-cod": {
      id: "dn-garlic-cod",
      slotType: "dinner",
      cuisine: "Mediterranean",
      title: "Garlic-Herb Wild Cod & Crispy Baby Gold Potatoes",
      prepTime: "20 min",
      summary: "Ultra-lean pan-seared wild cod with roasted baby gold potatoes and peppery lemon arugula salad.",
      macros: { kcal: 545, p: 48, c: 46, f: 18 },
      ingredients: [
        { qty: "8 oz (225 g)", item: "Wild cod or halibut fillet", cat: "Proteins & Dairy", gKey: "Wild White Fish (Cod / Mahi)" },
        { qty: "220 g (~8 oz)", item: "Baby gold potatoes, halved", cat: "Produce", gKey: "Baby Gold Potatoes" },
        { qty: "2 cups", item: "Baby arugula & cherry tomatoes", cat: "Produce", gKey: "Baby Spinach" },
        { qty: "1 tbsp", item: "Extra-virgin olive oil + 2 garlic cloves + lemon & herbs", cat: "Spices & Pantry", gKey: "Extra-Virgin Olive / Avocado Oil" }
      ],
      steps: [
        "Toss halved baby gold potatoes with 1 tsp olive oil, garlic powder, rosemary, and salt. Air-fry at 400°F for 16 min (or roast at 425°F for 22 min) until crisp.",
        "Pat wild cod completely dry and season generously with salt, pepper, paprika, and lemon zest.",
        "Heat 1.5 tsp olive oil in a skillet over medium-high heat; sear cod 3–4 minutes per side until opaque and flaky, adding minced garlic & lemon juice in the final minute.",
        "Toss arugula & cherry tomatoes with remaining olive oil + lemon juice and plate with cod and crispy potatoes."
      ]
    },
    "dn-tandoori-thighs": {
      id: "dn-tandoori-thighs",
      slotType: "dinner",
      cuisine: "Indian",
      title: "Tandoori Chicken Thighs, Masoor Dal & Roasted Gobi",
      prepTime: "25 min",
      summary: "Juicy yogurt-spiced boneless skinless chicken thighs with comforting red lentil dal and spiced cauliflower.",
      macros: { kcal: 620, p: 52, c: 52, f: 22 },
      ingredients: [
        { qty: "7 oz (200 g)", item: "Boneless skinless chicken thighs", cat: "Proteins & Dairy", gKey: "Boneless Skinless Chicken Thighs" },
        { qty: "1/3 cup dry", item: "Red lentils (masoor dal), rinsed", cat: "Grains & Legumes", gKey: "Red Lentils (Masoor Dal)" },
        { qty: "2 cups", item: "Cauliflower (gobi) florets", cat: "Produce", gKey: "Broccoli / Cauliflower / Okra" },
        { qty: "2 tbsp", item: "0% Greek yogurt + ginger-garlic, cumin, garam masala & lemon", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" },
        { qty: "1 tsp", item: "Avocado oil + 1/2 diced tomato & cilantro", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Simmer rinsed masoor dal in 1.25 cups water with 1/4 tsp turmeric, diced tomato, garlic, and salt for 15 minutes until creamy.",
        "Coat chicken thighs in Greek yogurt, ginger-garlic paste, garam masala, chili powder, and lemon juice; toss cauliflower with cooking spray, turmeric, and cumin.",
        "Roast or air-fry chicken thighs and cauliflower together at 400°F for 16–18 minutes (flip halfway) until chicken hits 175°F and gobi edges char.",
        "Finish dal with a quick 1 tsp oil + cumin seed tadka and fresh cilantro. Serve hot with tandoori thighs and roasted gobi."
      ]
    },
    "dn-shrimp-biryani": {
      id: "dn-shrimp-biryani",
      slotType: "dinner",
      cuisine: "Indian Fusion",
      title: "Saffron Chicken & Wild Shrimp Skillet with Raita",
      prepTime: "22 min",
      summary: "One-pan aromatic saffron-cardamom rice cooked with lean chicken breast, wild shrimp, peas & mint.",
      macros: { kcal: 595, p: 52, c: 58, f: 16 },
      ingredients: [
        { qty: "5 oz (140 g)", item: "Chicken breast, diced", cat: "Proteins & Dairy", gKey: "Chicken Breast" },
        { qty: "5 oz (140 g)", item: "Peeled wild shrimp", cat: "Proteins & Dairy", gKey: "Wild Peeled Shrimp" },
        { qty: "3/4 cup cooked", item: "Aged basmati rice (with pinch saffron or turmeric)", cat: "Grains & Legumes", gKey: "Basmati Rice" },
        { qty: "1/2 cup", item: "Green peas + sliced onion, bell pepper & fresh mint", cat: "Produce", gKey: "Bell Peppers & Tomatoes" },
        { qty: "2 tbsp", item: "0% Greek yogurt (for raita) + 1.5 tsp olive oil & biryani masala", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" }
      ],
      steps: [
        "Heat 1.5 tsp oil in a large skillet over medium-high heat; sauté sliced onion and bell pepper 4 minutes until golden.",
        "Add diced chicken breast, ginger-garlic paste, 1 tsp garam/biryani masala, and pinch of saffron/turmeric; cook 5 minutes.",
        "Add peeled wild shrimp and green peas; sauté 3 minutes until shrimp turns pink and curls.",
        "Fold in cooked basmati rice and chopped mint leaves; toss 2 minutes to coat in aromatic spices and serve with chilled Greek yogurt raita."
      ]
    },
    "dn-mahi-tacos": {
      id: "dn-mahi-tacos",
      slotType: "dinner",
      cuisine: "Coastal",
      title: "Blackened Mahi-Mahi Fish Tacos & Black Beans",
      prepTime: "18 min",
      summary: "Smoky blackened mahi-mahi in warm corn tortillas with crunchy cabbage slaw, yogurt lime crema & black beans.",
      macros: { kcal: 635, p: 48, c: 68, f: 18 },
      ingredients: [
        { qty: "8 oz (225 g)", item: "Wild mahi-mahi (or salmon/cod)", cat: "Proteins & Dairy", gKey: "Wild White Fish (Cod / Mahi)" },
        { qty: "3 small", item: "Warm corn tortillas", cat: "Grains & Legumes", gKey: "Corn Tortillas" },
        { qty: "1/2 cup", item: "Seasoned black beans", cat: "Grains & Legumes", gKey: "Black Beans" },
        { qty: "1 cup", item: "Shredded cabbage slaw + cilantro & lime", cat: "Produce", gKey: "Lemons & Limes" },
        { qty: "2 tbsp", item: "0% Greek yogurt + lime juice + 1 tsp olive oil & paprika/cumin", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" }
      ],
      steps: [
        "Coat fish fillet with 1 tsp smoked paprika, 1/2 tsp cumin, garlic powder, cayenne pinch, and salt.",
        "Sear fish in 1 tsp olive oil over medium-high heat for 3–4 minutes per side until blackened and flaky; break into chunks.",
        "Stir 2 tbsp Greek yogurt with lime juice, pinch of salt, and garlic powder for tangy crema.",
        "Warm 3 corn tortillas in a dry skillet, fill with fish, shredded cabbage, and lime crema. Serve with warm black beans."
      ]
    },

    // ===== SNACKS / EVENING BITES (3) =====
    "sn-yogurt-almonds": {
      id: "sn-yogurt-almonds",
      slotType: "snack",
      cuisine: "Simple",
      title: "0% Greek Yogurt, Berries & Roasted Almonds",
      prepTime: "2 min",
      summary: "Slow-digesting evening protein cup with antioxidants and crunchy almonds.",
      macros: { kcal: 200, p: 20, c: 16, f: 7 },
      ingredients: [
        { qty: "3/4 cup (170 g)", item: "0% Plain Greek yogurt", cat: "Proteins & Dairy", gKey: "0% Plain Greek Yogurt" },
        { qty: "1/2 cup", item: "Blueberries or strawberries", cat: "Produce", gKey: "Blueberries" },
        { qty: "10–12 whole", item: "Roasted almonds + cinnamon", cat: "Spices & Pantry", gKey: "Almond Butter & Nuts" }
      ],
      steps: [
        "Spoon chilled 0% Greek yogurt into a bowl and dust with cinnamon.",
        "Top with berries and chopped roasted almonds."
      ]
    },
    "sn-cottage-edamame": {
      id: "sn-cottage-edamame",
      slotType: "snack",
      cuisine: "Indian / Bowl",
      title: "Cottage Cheese & Chaat-Spiced Edamame Bowl",
      prepTime: "5 min",
      summary: "Savory high-protein bowl with 2% cottage cheese, warm shelled edamame, cucumber & chaat masala.",
      macros: { kcal: 295, p: 32, c: 22, f: 8 },
      ingredients: [
        { qty: "3/4 cup", item: "Low-fat (2%) cottage cheese", cat: "Proteins & Dairy", gKey: "2% Cottage Cheese" },
        { qty: "3/4 cup", item: "Shelled steamed edamame", cat: "Proteins & Dairy", gKey: "Shelled Edamame" },
        { qty: "1/2 cup", item: "Diced cucumber + chaat masala & lemon", cat: "Produce", gKey: "Cucumbers & Fresh Herbs" }
      ],
      steps: [
        "Microwave frozen shelled edamame for 2 minutes until tender and drain.",
        "Combine cottage cheese, edamame, and diced cucumber in a bowl; finish with chaat masala and a squeeze of fresh lemon."
      ]
    },
    "sn-eggs-fruit": {
      id: "sn-eggs-fruit",
      slotType: "snack",
      cuisine: "Simple",
      title: "2 Chaat-Masala Boiled Eggs & Crisp Apple/Berries",
      prepTime: "8 min",
      summary: "Portable whole-food protein bite dusted with chaat masala alongside fresh fruit.",
      macros: { kcal: 215, p: 13, c: 20, f: 10 },
      ingredients: [
        { qty: "2 large", item: "Hard-boiled eggs", cat: "Proteins & Dairy", gKey: "Whole Eggs" },
        { qty: "1 medium", item: "Crisp apple (or 1 cup berries)", cat: "Produce", gKey: "Apples" },
        { qty: "1/4 tsp", item: "Chaat masala or cracked black pepper", cat: "Spices & Pantry", gKey: "Fresh Ginger, Garlic & Indian Spices" }
      ],
      steps: [
        "Slice 2 pre-boiled eggs in half and sprinkle with chaat masala and sea salt.",
        "Pair with sliced crisp apple or berries."
      ]
    }
  },

  // FLEXIBLE 7-SESSION WEEKLY TRAINING DECK
  sessions: [
    {
      id: "wod-a",
      category: "wod",
      badge: "Home Gym WOD A",
      weatherHint: "Indoor / Any Weather",
      title: "Clean & Slant-Board Front Squat + Thruster/Box/Row AMRAP",
      subtitle: "Floor-to-overhead legs, lungs & chest/triceps",
      duration: "45 min",
      timerPreset: { mode: "amrap", minutes: 14, label: "14-Min CrossFit AMRAP" },
      workoutBlocks: [
        {
          type: "Warm-Up (8 min)",
          items: [
            { name: "Concept2 Row + 5 lb DB Shoulder Prehab", sets: "500m easy row + 2x10 Y-T-W-L", note: "Use your yellow 5 lb dumbbells for crisp scapular & rotator-cuff activation.", videoKey: "rowing" },
            { name: "Slant-Board Air Squats + Empty-Bar Front Rack Stretch", sets: "2 x 12 squats", note: "Stand on your wooden slant board to open ankles, hips, and upright torso.", videoKey: "airSquat" }
          ]
        },
        {
          type: "Barbell Strength — Floor-to-Squat Complex (15 min)",
          items: [
            { name: "1 Power Clean + 3 Slant-Board Front Squats", sets: "5 working sets (rest 2 min)", note: "Clean your Rogue bar from the rubber floor, step heels onto Wooden Slant Board, hit 3 deep Front Squats (115 -> 135 -> 155 -> 165 -> 175 lb).", videoKey: "frontSquat" },
            { name: "Power Clean Form Cue", sets: "Technique reference", note: "Keep bar tight to shins, violent hip pop, fast elbows around bar.", videoKey: "powerClean" }
          ]
        },
        {
          type: "CrossFit Metcon — 14-Min AMRAP",
          items: [
            { name: "10 Barbell Thrusters (95 lb)", sets: "Bar + pair of 25 lb Rogue bumpers", note: "Squat Clean rep 1 from floor straight into full overhead lockout.", videoKey: "thruster" },
            { name: "12 Box Jumps (24-inch Plyo Box)", sets: "Step down each rep", note: "Explosive jump + full hip extension on top; step down to save Achilles for outdoor runs.", videoKey: "boxJump" },
            { name: "15 Calorie Concept2 Row", sets: "Strong leg drive, ~1,100+ cal/hr", note: "Controlled nasal exhale on the recovery slide.", videoKey: "rowing" }
          ]
        },
        {
          type: "Core & Cool-Down Stretch (8 min)",
          items: [
            { name: "Gymnastics Hollow Body Hold", sets: "3 x 30 sec (30s rest)", note: "Press lower back flat into yoga mat — core foundation for pulling waist in tight.", videoKey: "hollow" },
            { name: "Samson Stretch + Foam Roll Quads & T-Spine", sets: "4 min total", note: "60s/side Samson hip flexor stretch + 2 min blue foam roller.", videoKey: "samson" }
          ]
        }
      ]
    },
    {
      id: "wod-b",
      category: "wod",
      badge: "Home Gym WOD B",
      weatherHint: "Indoor / Any Weather",
      title: "Heavy Deadlift + Ruck Push-Up + KB/DB/Box Burner",
      subtitle: "Posterior chain, chest thickness & explosive conditioning",
      duration: "45 min",
      timerPreset: { mode: "fortime", minutes: 15, label: "4 Rounds For Time (15m Cap)" },
      workoutBlocks: [
        {
          type: "Warm-Up (8 min)",
          items: [
            { name: "3-Min Concept2 Row + Hip Hinge Activation", sets: "600m row + 2x12 glute bridges", note: "Wake up hamstrings, lats, and posterior chain.", videoKey: "warmup" },
            { name: "5 lb DB Cuban Rotations + Empty-Bar RDLs", sets: "2 x 10 each", note: "Prep rotator cuffs and hamstrings for heavy pulling.", videoKey: "deadlift" }
          ]
        },
        {
          type: "Strength Superset — Posterior Chain & Upper Chest (16 min)",
          items: [
            { name: "A1. Barbell Deadlift (Rogue Bumpers)", sets: "5 x 5 reps @ 175–205 lb", note: "Lower every rep for a strict 3-second count! Maximizes muscle tension within your 205 lb barbell setup.", videoKey: "deadlift" },
            { name: "A2. 30 lb Ruck-Weighted Push-Ups (Feet on 24\" Box or Flat)", sets: "5 x 10–12 reps", note: "Put on your 30 lb ruck tightly; elevating feet on your 24-inch box targets upper-chest fullness with zero bench needed!", videoKey: "pushUp" }
          ]
        },
        {
          type: "CrossFit Metcon — 4 Rounds For Time (15-Min Cap)",
          items: [
            { name: "15 Kettlebell Swings (50 lb Kettlebell)", sets: "Crisp hip snap to eye/overhead level", note: "Squeeze glutes & abs hard at top; power comes from hips, not low back.", videoKey: "kbSwing" },
            { name: "12 Alternating Dumbbell Power Snatches (30 lb DB)", sets: "6 reps per arm", note: "Touch both heads of 30 lb hex DB to rubber mat, drive through legs.", videoKey: "dbSnatch" },
            { name: "10 Burpee Box Jump-Overs (24-inch Box)", sets: "Chest to deck -> jump/step over 24\" box", note: "Stay low over top of the box and keep moving steadily!", videoKey: "burpee" }
          ]
        },
        {
          type: "Stretch & Decompression (7 min)",
          items: [
            { name: "Couch Quad/Hip Stretch + Foam Roll Hamstrings & Lats", sets: "90 sec/side + 3 min roll", note: "Back knee against wall on yoga mat to open hip flexors and decompress low back.", videoKey: "mobility" }
          ]
        }
      ]
    },
    {
      id: "wod-c",
      category: "wod",
      badge: "Home Gym WOD C",
      weatherHint: "Indoor / Any Weather",
      title: "Power Snatch + V-Taper Back Rows + 'Box & Bar Grinder'",
      subtitle: "Lat width without a pull-up bar + Olympic shoulder power",
      duration: "45 min",
      timerPreset: { mode: "fortime", minutes: 16, label: "3 Rounds For Time" },
      workoutBlocks: [
        {
          type: "Warm-Up (8 min)",
          items: [
            { name: "500m Concept2 Row + Empty-Bar Snatch Progression", sets: "500m + 2 rounds", note: "Down-and-finish, elbows high & outside, muscle snatch, overhead squat.", videoKey: "powerSnatch" },
            { name: "Samson Stretch + 5 lb DB Rear-Delt & Lateral Raises", sets: "2 x 15 each", note: "Side & rear delts create the broad V-taper shoulder cap.", videoKey: "samson" }
          ]
        },
        {
          type: "Olympic Skill + No-Pull-Up-Bar V-Taper Lats (16 min)",
          items: [
            { name: "Every 90s x 6 Sets: 2 Power Snatches + 2 Overhead Squats", sets: "65–115 lb on Rogue Bar", note: "Heels on your Wooden Slant Board makes Overhead Squats crisp even with tight ankles!", videoKey: "ohs" },
            { name: "Barbell Bent-Over Rows + 50 lb KB Box-Supported Rows", sets: "4 x 10 BB Rows (115–145 lb) + 3 x 12/arm KB Rows", note: "Brace one hand on your 24\" plyo box and pull the 50 lb KB straight to your hip — elite lat width with zero pull-up bar!" }
          ]
        },
        {
          type: "CrossFit Metcon — 'Box & Bar Grinder' (3 Rounds For Time)",
          items: [
            { name: "500m Concept2 Row (Damper 7–8 Heavy Pull)", sets: "Strong lat pull on every stroke", note: "Hold ~1:50–2:00/500m pace.", videoKey: "rowing" },
            { name: "12 Barbell Push Press or Push Jerks (95–115 lb)", sets: "Clean from floor -> dip & drive", note: "Violent hip drive into locked-out overhead position.", videoKey: "pushPress" },
            { name: "16 Weighted Box Step-Ups (24\" Box + 30 lb Ruck or DB)", sets: "8 per leg", note: "Stand fully tall on the 24-inch box each rep — torching glutes, quads & lungs!", videoKey: "boxJump" }
          ]
        },
        {
          type: "Waist-Tightening Core & Stretch (7 min)",
          items: [
            { name: "Side Plank Hip Dips + 24\" Box Tricep Dips", sets: "3 x 12/side + 3 x 12 box dips", note: "Tightens lateral waist + finishes arms.", videoKey: "plank" },
            { name: "Doorway Pec Stretch + Foam Roller Thoracic Extensions", sets: "4 min", note: "Opens chest posture so shoulders sit wide and waist looks leaner.", videoKey: "mobility" }
          ]
        }
      ]
    },
    {
      id: "run-1",
      category: "run",
      badge: "Outdoor Run 1",
      weatherHint: "Best on Mild / Clear Days",
      title: "Zone 2 Fat-Burn Run + Gymnastics & 50 lb KB Obliques",
      subtitle: "35–40 min easy aerobic fat oxidation + deep waist core",
      duration: "50 min",
      timerPreset: { mode: "fortime", minutes: 38, label: "35–40 Min Zone 2 Run" },
      workoutBlocks: [
        {
          type: "Dynamic Run Warm-Up (6 min)",
          items: [
            { name: "Leg Swings, Walking Lunges & Slant-Board Calf Raises", sets: "2 rounds", note: "10 leg swings/side, 10 walking lunges, 15 calf raises on wooden slant board.", videoKey: "lunge" }
          ]
        },
        {
          type: "Run — Zone 2 Fat-Oxidation Pace (35–40 min)",
          items: [
            { name: "Outdoor Zone 2 Steady Run", sets: "35–40 min (Apple Watch HR 135–148 bpm)", note: "Conversational pace trains mitochondria to burn stubborn belly/side fat. Bad-weather swap: 35 min NordicTrack (1.5% incline) OR 20m Row + 15m Treadmill." }
          ]
        },
        {
          type: "Gymnastics & Side-Waist Core Finisher (12 min)",
          items: [
            { name: "Strict Push-Ups (Hands or Feet on 24\" Box)", sets: "3 x 12–15 reps", note: "Full chest-to-deck range, elbows 45 degrees, rigid plank line.", videoKey: "pushUp" },
            { name: "50 lb Kettlebell Suitcase Carry (Anti-Lateral Flexion)", sets: "3 x 45 sec walk per hand", note: "Hold 50 lb KB in ONE hand only and walk tall without leaning — builds rock-hard side-core without thickening the waist!" },
            { name: "AbMat / Towel-Rolled Sit-Ups", sets: "3 x 18 reps", note: "Place a folded towel under your lower back on the yoga mat.", videoKey: "sitUp" }
          ]
        },
        {
          type: "Post-Run Stretch (6 min)",
          items: [
            { name: "Slant-Board Deep Calf Stretch + Pigeon Glute Stretch", sets: "90 sec/side each", note: "Stand on your wooden slant board for soleus/calf release, then pigeon pose on mat.", videoKey: "mobility" }
          ]
        }
      ]
    },
    {
      id: "run-2",
      category: "run",
      badge: "Outdoor Run 2",
      weatherHint: "Best When Feeling Energetic",
      title: "Tempo Threshold Intervals + Box Pike HSPU Shoulders",
      subtitle: "32 min metabolic run + CrossFit bodyweight shoulder builders",
      duration: "50 min",
      timerPreset: { mode: "emom", minutes: 12, label: "12-Min Gymnastics Finisher" },
      workoutBlocks: [
        {
          type: "Run Prep Warm-Up (6 min)",
          items: [
            { name: "A-Skips, High Knees, Butt Kicks & Walking Lunges", sets: "2 x 30 sec each", note: "Prime elastic recoil in calves and hips before tempo intervals.", videoKey: "lunge" }
          ]
        },
        {
          type: "Run — Lactate Threshold Tempo Intervals (32 min)",
          items: [
            { name: "8 min Easy -> 4 x 4 min Tempo (90s easy jog) -> 4 min Cool-Down", sets: "32 min total outdoor run", note: "Tempo = 'comfortably hard' (~7.5/10 effort). Bad-weather swap: Same 4x4 min intervals on NordicTrack Treadmill (1% incline)." }
          ]
        },
        {
          type: "CrossFit Gymnastics Shoulders & Core (12 min)",
          items: [
            { name: "24\" Box Pike Handstand Push-Ups (Knees or Toes on Box)", sets: "4 x 7–10 reps", note: "Stack hips vertically over shoulders on your 24-inch box — builds broad delts with zero rack!", videoKey: "hspu" },
            { name: "Hollow Rocks / Hollow-to-Arch Rolls", sets: "4 x 25 sec", note: "Keep ribs pulled down to pelvis; zero lower-back gap on yoga mat.", videoKey: "hollow" }
          ]
        },
        {
          type: "Deep Stretch & Foam Roll (8 min)",
          items: [
            { name: "Kelly Starrett Hip, Hamstring & Thoracic Flow", sets: "8 min", note: "Blue foam roller on calves/IT band + seated hamstring fold + thread-the-needle.", videoKey: "mobility" }
          ]
        }
      ]
    },
    {
      id: "run-3",
      category: "run",
      badge: "Outdoor Run 3",
      weatherHint: "Best for Weekend / Long Clear Window",
      title: "Endurance Outdoor Run + 10-Min Bodyweight Gymnastics EMOM",
      subtitle: "40–45 min aerobic engine + crisp bodyweight conditioning",
      duration: "60 min",
      timerPreset: { mode: "emom", minutes: 10, label: "10-Min Bodyweight EMOM" },
      workoutBlocks: [
        {
          type: "Run Warm-Up (6 min)",
          items: [
            { name: "Dynamic Hip Openers, Walking Lunges & Ankle Sweeps", sets: "6 min flow", note: "Easy progressive movement before your longest run of the week.", videoKey: "warmup" }
          ]
        },
        {
          type: "Run — Endurance Fat-Burner (40–45 min)",
          items: [
            { name: "40–45 Min Steady Scenic Outdoor Run", sets: "Zone 2 / moderate aerobic pace", note: "Hydrate with electrolytes + 16 oz water 20 min before heading out. Bad-weather swap: 20 min Concept2 RowErg + 20 min NordicTrack incline." }
          ]
        },
        {
          type: "Bodyweight Gymnastics Finisher — 10-Min EMOM",
          items: [
            { name: "Odd Minutes: 12 Slant-Board Air Squats + 10 Push-Ups", sets: "5 sets total", note: "Crisp CrossFit movement standards — hip crease below knee, chest touches floor.", videoKey: "airSquat" },
            { name: "Even Minutes: 12 Sit-Ups + 20s Hollow Body Hold", sets: "5 sets total", note: "Finish your run with a tight midline pump!", videoKey: "hollow" }
          ]
        },
        {
          type: "Lower-Body Mobility (10 min)",
          items: [
            { name: "Foam Roll Calves/Quads/Glutes + Samson & Hamstring Stretch", sets: "10 min", note: "Keeps knees, hips, and Achilles fresh.", videoKey: "mobility" }
          ]
        }
      ]
    },
    {
      id: "ruck-1",
      category: "ruck",
      badge: "Active Recovery Ruck",
      weatherHint: "Any Day You Feel Sore or Tired",
      title: "45 lb Plate Outdoor Ruck + Full Foam-Roll Mobility Reset",
      subtitle: "Low-cortisol fat burner (~550 kcal) + spinal & hip decompression",
      duration: "60 min",
      timerPreset: { mode: "fortime", minutes: 45, label: "45-Min Heavy Ruck" },
      workoutBlocks: [
        {
          type: "Warm-Up (5 min)",
          items: [
            { name: "Slant-Board Calf & Ankle Rocks + Hip Circles", sets: "2 x 45 sec/side", note: "Loosen calves and hips before strapping on the 45 lb ruck.", videoKey: "samson" }
          ]
        },
        {
          type: "Main Session — Heavy Fat-Burn Ruck (45–60 min)",
          items: [
            { name: "45 lb Plate Outdoor Ruck Walk", sets: "45–60 min brisk walk", note: "Target 15:00–16:30/mile pace, shoulders back, core braced. Bad-weather swap: NordicTrack 8–10% incline @ 3.2 mph wearing 30 lb Ruck." }
          ]
        },
        {
          type: "Core & Foam Roll Reset (15 min)",
          items: [
            { name: "Plank + Side Plank Oblique Hold", sets: "3 x 40 sec each", note: "Tightens deep transverse abdominis & waist stability.", videoKey: "plank" },
            { name: "Blue Foam Roller + Full Hip/Thoracic Stretch", sets: "10 min flow", note: "Roll calves, quads, glutes, upper back (2 min each) + 90/90 hip switches + Samson stretch.", videoKey: "mobility" }
          ]
        }
      ]
    }
  ],

  // 7-DAY SCHEDULE referencing Recipe IDs (each slot is swappable to ANY recipe of that slotType!)
  days: [
    {
      dayIndex: 0, short: "Sun", name: "Sunday", defaultSessionId: "ruck-1", isRecoveryDay: true,
      mealSlots: [
        { label: "Breakfast (8:30 AM)", slotType: "breakfast", recipeId: "bf-moong-chilla" },
        { label: "Mid-Day Shake (12:30 PM)", slotType: "shake", recipeId: "sh-green" },
        { label: "Afternoon Fuel (3:30 PM)", slotType: "snack", recipeId: "sn-cottage-edamame" },
        { label: "Dinner (7:00 PM)", slotType: "dinner", recipeId: "dn-kerala-salmon" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-yogurt-almonds" }
      ]
    },
    {
      dayIndex: 1, short: "Mon", name: "Monday", defaultSessionId: "wod-a", isRecoveryDay: false,
      mealSlots: [
        { label: "Breakfast (7:30 AM)", slotType: "breakfast", recipeId: "bf-oats-eggs" },
        { label: "Post-Workout Shake (12:00 PM)", slotType: "shake", recipeId: "sh-recovery" },
        { label: "Lunch (2:30 PM)", slotType: "lunch", recipeId: "ln-tandoori-bowl" },
        { label: "Dinner (7:00 PM)", slotType: "dinner", recipeId: "dn-garlic-cod" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-yogurt-almonds" }
      ]
    },
    {
      dayIndex: 2, short: "Tue", name: "Tuesday", defaultSessionId: "run-1", isRecoveryDay: false,
      mealSlots: [
        { label: "Breakfast (8:00 AM)", slotType: "breakfast", recipeId: "bf-moong-chilla" },
        { label: "Afternoon Shake (4:00 PM)", slotType: "shake", recipeId: "sh-lassi" },
        { label: "Lunch (12:30 PM)", slotType: "lunch", recipeId: "ln-med-chicken" },
        { label: "Dinner (7:15 PM)", slotType: "dinner", recipeId: "dn-shrimp-biryani" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-eggs-fruit" }
      ]
    },
    {
      dayIndex: 3, short: "Wed", name: "Wednesday", defaultSessionId: "wod-b", isRecoveryDay: false,
      mealSlots: [
        { label: "Breakfast (7:30 AM)", slotType: "breakfast", recipeId: "bf-paneer-bhurji" },
        { label: "Post-Workout Shake (12:00 PM)", slotType: "shake", recipeId: "sh-recovery" },
        { label: "Lunch (2:45 PM)", slotType: "lunch", recipeId: "ln-tuna-sushi" },
        { label: "Dinner (7:00 PM)", slotType: "dinner", recipeId: "dn-tandoori-thighs" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-yogurt-almonds" }
      ]
    },
    {
      dayIndex: 4, short: "Thu", name: "Thursday", defaultSessionId: "run-2", isRecoveryDay: false,
      mealSlots: [
        { label: "Breakfast (8:00 AM)", slotType: "breakfast", recipeId: "bf-oats-eggs" },
        { label: "Afternoon Shake (4:00 PM)", slotType: "shake", recipeId: "sh-green" },
        { label: "Lunch (12:30 PM)", slotType: "lunch", recipeId: "ln-tofu-paneer" },
        { label: "Dinner (7:00 PM)", slotType: "dinner", recipeId: "dn-mahi-tacos" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-eggs-fruit" }
      ]
    },
    {
      dayIndex: 5, short: "Fri", name: "Friday", defaultSessionId: "wod-c", isRecoveryDay: false,
      mealSlots: [
        { label: "Breakfast (7:30 AM)", slotType: "breakfast", recipeId: "bf-vitamix-pancakes" },
        { label: "Post-Workout Shake (12:15 PM)", slotType: "shake", recipeId: "sh-recovery" },
        { label: "Lunch (2:45 PM)", slotType: "lunch", recipeId: "ln-med-chicken" },
        { label: "Dinner (7:15 PM)", slotType: "dinner", recipeId: "dn-shrimp-biryani" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-yogurt-almonds" }
      ]
    },
    {
      dayIndex: 6, short: "Sat", name: "Saturday", defaultSessionId: "run-3", isRecoveryDay: false,
      mealSlots: [
        { label: "Post-Run Breakfast (9:00 AM)", slotType: "breakfast", recipeId: "bf-shakshuka" },
        { label: "Mid-Day Shake (1:00 PM)", slotType: "shake", recipeId: "sh-lassi" },
        { label: "Lunch (2:30 PM)", slotType: "lunch", recipeId: "ln-tandoori-bowl" },
        { label: "Dinner (7:30 PM)", slotType: "dinner", recipeId: "dn-kerala-salmon" },
        { label: "Evening Bite", slotType: "snack", recipeId: "sn-yogurt-almonds" }
      ]
    }
  ],

  missingGear: [
    {
      priority: "Priority #1 — Zero Floor Space (Stacks on Existing Bumpers)",
      item: "Fractional Change Plates: Pairs of 2.5 lb & 5 lb Plates (~$35)",
      why: "Your Rogue bumpers jump by 20 lb minimum (pair of 10s). Small 2.5 lb and 5 lb plates take zero extra floor space and let you add 5–10 lb safely on Snatches, Thrusters, Overhead Squats, and Push Presses."
    },
    {
      priority: "Priority #2 — Fits Inside Your Gray Gym Basket",
      item: "CrossFit Speed Jump Rope ($18) + AbMat ($20)",
      why: "Zero room clutter! A speed rope unlocks classic CrossFit Double-Unders/Single-Unders for conditioning variety, and an AbMat makes floor sit-ups dramatically better for full abdominal contraction."
    },
    {
      priority: "Priority #3 — Belly-Fat Tracking Precision (Kitchen Drawer)",
      item: "Digital Kitchen Food Scale ($12) + Flexible Waist Tape Measure ($6)",
      why: "Scale weight can pause for 1–2 weeks during body recomposition while fat drops and muscle builds. Measuring navel waist every 2 weeks (goal: -0.5 to -0.75 in) proves belly & side fat is coming off."
    },
    {
      priority: "Priority #4 — Age-36 Recovery & Low-Cortisol Stack",
      item: "Creatine Monohydrate (5g/day), Magnesium Glycinate (350mg PM), Omega-3 + Electrolytes",
      why: "Add 5g unflavored micronized creatine straight into your daily Vitamix + Ascent Whey shake. Magnesium before bed deepens sleep and blunts nighttime cortisol (which drives visceral belly fat)."
    }
  ]
};
