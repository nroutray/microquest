export type CategoryId = 'fitness' | 'fatloss' | 'productivity' | 'developer' | 'career';

export type StatId = 'strength' | 'wellness' | 'discipline' | 'knowledge' | 'career';

export type Quest = {
  id: string;
  category: CategoryId;
  title: string;
  detail: string;
  /** 1 = trivial, 2 = moderate, 3 = challenging */
  tier: 1 | 2 | 3;
  stat: StatId;
  statGain: number;
  xp: number;
  /** Estimated seconds to finish, used for the in-quest timer. */
  seconds: number;
};

export const CATEGORIES: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'fitness', label: 'Fitness', icon: '💪' },
  { id: 'fatloss', label: 'Fat Loss', icon: '🔥' },
  { id: 'productivity', label: 'Productivity', icon: '⚡' },
  { id: 'developer', label: 'Developer', icon: '⌨️' },
  { id: 'career', label: 'Career', icon: '💼' },
];

export const STATS: { id: StatId; label: string; icon: string }[] = [
  { id: 'strength', label: 'Strength', icon: '💪' },
  { id: 'wellness', label: 'Wellness', icon: '❤️' },
  { id: 'discipline', label: 'Discipline', icon: '🌱' },
  { id: 'knowledge', label: 'Knowledge', icon: '🧠' },
  { id: 'career', label: 'Career', icon: '💼' },
];

// Calorie figures are rough averages for an average adult and exist to motivate,
// not to prescribe. Quests deliberately build awareness and small habits rather
// than pushing restriction.
export const QUESTS: Quest[] = [
  // =========================================================================
  // FITNESS - strength
  // =========================================================================
  { id: 'fit-squats-5', category: 'fitness', title: 'Do 5 squats', detail: 'Feet shoulder-width, chest up, slow on the way down.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-squats-10', category: 'fitness', title: 'Do 10 squats', detail: 'Keep your heels planted the whole way.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-squats-20', category: 'fitness', title: 'Do 20 squats', detail: 'Break it into two sets of 10 if you need to.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 90 },
  { id: 'fit-squats-jump', category: 'fitness', title: 'Do 10 jump squats', detail: 'Land soft, knees tracking over your toes.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 60 },
  { id: 'fit-pushups-5', category: 'fitness', title: 'Do 5 push-ups', detail: 'Knees down is completely fine.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 30 },
  { id: 'fit-pushups-12', category: 'fitness', title: 'Do 12 push-ups', detail: 'Lower under control, then drive up.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 60 },
  { id: 'fit-pushups-incline', category: 'fitness', title: 'Do 10 incline push-ups', detail: 'Hands on a desk or counter. Easier, still counts.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 45 },
  { id: 'fit-plank-20', category: 'fitness', title: 'Hold a plank for 20 seconds', detail: 'Squeeze your glutes, keep your hips level.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 20 },
  { id: 'fit-plank-45', category: 'fitness', title: 'Hold a plank for 45 seconds', detail: 'Elbows under shoulders, flat back.', tier: 3, stat: 'strength', statGain: 5, xp: 24, seconds: 45 },
  { id: 'fit-side-plank', category: 'fitness', title: '20-second side plank each side', detail: 'Stack your feet, lift your hips high.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-wallsit-30', category: 'fitness', title: '30-second wall sit', detail: 'Thighs parallel to the floor, back flat on the wall.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 30 },
  { id: 'fit-wallsit-60', category: 'fitness', title: '60-second wall sit', detail: 'The last 15 seconds are the ones that count.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 60 },
  { id: 'fit-lunges-10', category: 'fitness', title: 'Do 10 lunges', detail: 'Five each leg. Knee tracks over the middle toe.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-lunges-reverse', category: 'fitness', title: 'Do 12 reverse lunges', detail: 'Kinder on the knees than forward lunges.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-glute-bridge', category: 'fitness', title: '15 glute bridges', detail: 'Squeeze hard at the top for one second.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-calf-raises', category: 'fitness', title: '15 calf raises', detail: 'Rise onto your toes, pause at the top.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-deadbug', category: 'fitness', title: '10 dead bugs', detail: 'Opposite arm and leg, keep your low back down.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-birddog', category: 'fitness', title: '10 bird dogs', detail: 'Slow and steady beats fast and wobbly.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 45 },
  { id: 'fit-superman', category: 'fitness', title: '12 supermans', detail: 'Lift chest and thighs, hold for a beat.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-crunches', category: 'fitness', title: '15 crunches', detail: 'Chin off your chest, ribs toward hips.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 45 },
  { id: 'fit-bicycle', category: 'fitness', title: '20 bicycle crunches', detail: 'Elbow toward the opposite knee, slowly.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-heel-taps', category: 'fitness', title: '20 heel taps', detail: 'Side to side, feel it in your obliques.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 45 },
  { id: 'fit-chair-dips', category: 'fitness', title: '10 chair dips', detail: 'Hands on the seat edge, elbows straight back.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 45 },
  { id: 'fit-carry', category: 'fitness', title: 'Carry something heavy for 30 seconds', detail: 'Water bottles, grocery bags. Walk tall.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fit-hang', category: 'fitness', title: 'Hang from a bar for 20 seconds', detail: 'Great for grip, shoulders and spine.', tier: 3, stat: 'strength', statGain: 4, xp: 22, seconds: 30 },

  // FITNESS - cardio and calorie burn
  { id: 'fit-jacks-10', category: 'fitness', title: '10 jumping jacks', detail: 'Quick burst to wake up your whole body.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-jacks-25', category: 'fitness', title: '25 jumping jacks', detail: 'Steady rhythm, breathe out on the way up.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-burn-30', category: 'fitness', title: 'Burn ~30 kcal: 1 minute of jumping jacks', detail: 'Short, sharp and surprisingly effective.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-burn-50', category: 'fitness', title: 'Burn ~50 kcal: brisk 10-minute walk', detail: 'Fast enough that talking takes a little effort.', tier: 2, stat: 'wellness', statGain: 4, xp: 22, seconds: 600 },
  { id: 'fit-burn-100', category: 'fitness', title: 'Burn ~100 kcal: 20-minute walk', detail: 'Podcast on, phone in pocket, just go.', tier: 3, stat: 'wellness', statGain: 5, xp: 30, seconds: 1200 },
  { id: 'fit-burn-stairs', category: 'fitness', title: 'Burn ~40 kcal: 5 minutes of stairs', detail: 'Up and down. One of the best burns per minute.', tier: 3, stat: 'wellness', statGain: 4, xp: 26, seconds: 300 },
  { id: 'fit-burn-dance', category: 'fitness', title: 'Burn ~40 kcal: dance to one full song', detail: 'Badly is fine. Nobody is watching.', tier: 2, stat: 'wellness', statGain: 3, xp: 20, seconds: 210 },
  { id: 'fit-burn-hiit', category: 'fitness', title: 'Burn ~60 kcal: 4 rounds of 30s hard, 30s easy', detail: 'Any movement you like. Four minutes total.', tier: 3, stat: 'wellness', statGain: 5, xp: 30, seconds: 240 },
  { id: 'fit-burn-cycle', category: 'fitness', title: 'Burn ~80 kcal: cycle for 10 minutes', detail: 'Real bike or stationary, both count.', tier: 3, stat: 'wellness', statGain: 5, xp: 28, seconds: 600 },
  { id: 'fit-highknees', category: 'fitness', title: '30 seconds of high knees', detail: 'Drive the knees up, stay light on your feet.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 30 },
  { id: 'fit-mountain', category: 'fitness', title: '20 mountain climbers', detail: 'Hips low, core braced.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 45 },
  { id: 'fit-burpees-5', category: 'fitness', title: 'Do 5 burpees', detail: 'The worst 40 seconds of your day. Worth it.', tier: 3, stat: 'strength', statGain: 5, xp: 28, seconds: 60 },
  { id: 'fit-shadowbox', category: 'fitness', title: '45 seconds of shadow boxing', detail: 'Hands up, exhale on every punch.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 45 },
  { id: 'fit-walk-100', category: 'fitness', title: 'Walk 100 steps', detail: 'Around the room counts. Just move.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 60 },
  { id: 'fit-walk-500', category: 'fitness', title: 'Walk 500 steps', detail: 'About five minutes. Go the long way round.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 300 },
  { id: 'fit-stairs', category: 'fitness', title: 'Climb one flight of stairs', detail: 'One at a time, steady pace.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fit-stand-move', category: 'fitness', title: 'Stand up and move for 60 seconds', detail: 'Sitting all day is the habit worth breaking.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 60 },

  // FITNESS - mobility and recovery
  { id: 'fit-neck', category: 'fitness', title: 'Stretch your neck', detail: 'Ear to shoulder, 15 seconds each side.', tier: 1, stat: 'wellness', statGain: 2, xp: 8, seconds: 30 },
  { id: 'fit-hamstring', category: 'fitness', title: 'Stretch your hamstrings', detail: 'Hinge at the hips, soft knees, 20 seconds.', tier: 1, stat: 'wellness', statGain: 2, xp: 8, seconds: 30 },
  { id: 'fit-hipflexor', category: 'fitness', title: 'Stretch your hip flexors', detail: 'Half-kneel and push your hips forward, 20s per side.', tier: 2, stat: 'wellness', statGain: 3, xp: 14, seconds: 45 },
  { id: 'fit-chest-stretch', category: 'fitness', title: 'Open your chest in a doorway', detail: 'Forearm on the frame, step through, 20s each side.', tier: 1, stat: 'wellness', statGain: 2, xp: 12, seconds: 45 },
  { id: 'fit-shoulder-rolls', category: 'fitness', title: '10 shoulder rolls each way', detail: 'Undo the damage of sitting at a desk.', tier: 1, stat: 'wellness', statGain: 1, xp: 8, seconds: 30 },
  { id: 'fit-catcow', category: 'fitness', title: '10 cat-cows', detail: 'Move slowly and breathe with each rep.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 45 },
  { id: 'fit-childpose', category: 'fitness', title: "Hold child's pose for 30 seconds", detail: 'Knees wide, hips back, forehead down.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-ankle', category: 'fitness', title: '10 ankle circles each way', detail: 'Underrated. Your knees will thank you.', tier: 1, stat: 'wellness', statGain: 1, xp: 8, seconds: 45 },
  { id: 'fit-wrist', category: 'fitness', title: 'Stretch your wrists for 30 seconds', detail: 'Essential if you type all day.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-eyes', category: 'fitness', title: 'Look 20 feet away for 20 seconds', detail: 'The 20-20-20 rule. Rest your eyes.', tier: 1, stat: 'wellness', statGain: 2, xp: 8, seconds: 20 },
  { id: 'fit-breathe', category: 'fitness', title: 'Take 10 slow belly breaths', detail: 'In for four, out for six. Drops your heart rate.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 60 },
  { id: 'fit-posture', category: 'fitness', title: 'Fix your posture right now', detail: 'Shoulders back, chin tucked, hold for 30 seconds.', tier: 1, stat: 'discipline', statGain: 2, xp: 8, seconds: 30 },
  { id: 'fit-balance', category: 'fitness', title: 'Balance on one leg for 30 seconds each', detail: 'Eyes closed if you want a real challenge.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fit-foam', category: 'fitness', title: 'Roll out one tight muscle', detail: 'Foam roller, ball, or even a water bottle.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 120 },
  { id: 'fit-bedtime', category: 'fitness', title: 'Set a bedtime alarm for tonight', detail: 'Recovery is where progress actually happens.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },

  // =========================================================================
  // FAT LOSS - hydration and drinks
  // =========================================================================
  { id: 'fat-water', category: 'fatloss', title: 'Drink a glass of water', detail: 'Most cravings are actually thirst.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fat-water-before-meal', category: 'fatloss', title: 'Drink water before your next meal', detail: 'One glass, ten minutes before eating.', tier: 1, stat: 'wellness', statGain: 2, xp: 12, seconds: 30 },
  { id: 'fat-water-bottle', category: 'fatloss', title: 'Fill a bottle and keep it in sight', detail: 'Visible water gets drunk. Hidden water does not.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 60 },
  { id: 'fat-skip-sugar', category: 'fatloss', title: 'Skip one sugary drink today', detail: 'A single can is roughly 140 kcal.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 30 },
  { id: 'fat-black-coffee', category: 'fatloss', title: 'Take your next coffee without sugar', detail: 'Saves ~50 kcal and your taste resets in a week.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fat-no-juice', category: 'fatloss', title: 'Eat the fruit instead of drinking juice', detail: 'Same sugar, far more fibre, much more filling.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },

  // FAT LOSS - calorie awareness
  { id: 'fat-log-meal', category: 'fatloss', title: 'Write down what you last ate', detail: 'Awareness alone changes behaviour.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'fat-log-day', category: 'fatloss', title: 'Log everything you eat today', detail: 'No judgement. Just data for the future you.', tier: 3, stat: 'discipline', statGain: 5, xp: 28, seconds: 300 },
  { id: 'fat-guess-calories', category: 'fatloss', title: 'Guess the calories, then look them up', detail: 'Pick one thing you ate. Most people underestimate.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'fat-read-label', category: 'fatloss', title: 'Read the label on one snack', detail: 'Check the serving size, not just the calories.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 90 },
  { id: 'fat-portion', category: 'fatloss', title: 'Serve your next snack on a plate', detail: 'Eating from the bag hides how much you had.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-smaller-plate', category: 'fatloss', title: 'Use a smaller plate at your next meal', detail: 'Same satisfaction, noticeably less food.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-no-seconds', category: 'fatloss', title: 'Skip second helpings today', detail: 'Serve once, then close the kitchen.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 30 },
  { id: 'fat-half-dessert', category: 'fatloss', title: 'Eat half the dessert, save the rest', detail: 'You get the taste for half the calories.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 60 },
  { id: 'fat-cut-100', category: 'fatloss', title: 'Cut ~100 kcal from your next meal', detail: 'Less oil, less sauce, or a smaller portion of rice.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 120 },
  { id: 'fat-deficit-learn', category: 'fatloss', title: 'Learn what a calorie deficit really means', detail: 'Small and steady beats crash dieting every time.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'fat-maintenance', category: 'fatloss', title: 'Estimate your maintenance calories', detail: 'A rough number beats no number at all.', tier: 2, stat: 'knowledge', statGain: 3, xp: 20, seconds: 300 },

  // FAT LOSS - food quality
  { id: 'fat-protein', category: 'fatloss', title: 'Add protein to your next meal', detail: 'Eggs, yogurt, chicken, dal, tofu - pick one.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-protein-breakfast', category: 'fatloss', title: 'Put protein in your breakfast tomorrow', detail: 'It kills the 11am biscuit craving.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fat-veg', category: 'fatloss', title: 'Add a vegetable to your next meal', detail: 'Volume without calories keeps you full.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-half-veg', category: 'fatloss', title: 'Make half your next plate vegetables', detail: 'The simplest rule in nutrition.', tier: 3, stat: 'wellness', statGain: 4, xp: 24, seconds: 120 },
  { id: 'fat-fruit-swap', category: 'fatloss', title: 'Replace one snack with fruit', detail: 'Apple, banana, berries - whatever is closest.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-fibre', category: 'fatloss', title: 'Eat something high in fibre', detail: 'Oats, beans, or whole fruit. Fullness that lasts.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-home-cook', category: 'fatloss', title: 'Cook one meal instead of ordering', detail: 'Restaurant portions hide a lot of oil.', tier: 3, stat: 'discipline', statGain: 5, xp: 28, seconds: 1200 },
  { id: 'fat-prep-snack', category: 'fatloss', title: 'Prep one healthy snack for tomorrow', detail: 'Fruit washed, nuts portioned, decision made.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 300 },
  { id: 'fat-plan-lunch', category: 'fatloss', title: "Decide tomorrow's lunch now", detail: 'Decisions made in advance beat willpower.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-grocery-list', category: 'fatloss', title: 'Write a grocery list before you shop', detail: 'A list is armour against the snack aisle.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 180 },
  { id: 'fat-no-shop-hungry', category: 'fatloss', title: 'Eat something before grocery shopping', detail: 'Hungry shopping costs you hundreds of calories.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },

  // FAT LOSS - habits and tracking
  { id: 'fat-slow-eat', category: 'fatloss', title: 'Chew slowly through your next meal', detail: 'Put the fork down between bites.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 60 },
  { id: 'fat-no-screen', category: 'fatloss', title: 'Eat your next meal without a screen', detail: 'Distracted eating means eating more.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 60 },
  { id: 'fat-walk-after-eating', category: 'fatloss', title: 'Walk 5 minutes after eating', detail: 'Blunts the blood sugar spike. Very effective.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 300 },
  { id: 'fat-stand-10', category: 'fatloss', title: 'Stand up for 10 minutes', detail: 'Take your next call on your feet.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 600 },
  { id: 'fat-kitchen-closed', category: 'fatloss', title: 'Close the kitchen after dinner', detail: 'Most surplus calories arrive after 9pm.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 60 },
  { id: 'fat-hide-snacks', category: 'fatloss', title: 'Move junk food out of sight', detail: 'Out of sight genuinely is out of mind.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 120 },
  { id: 'fat-hunger-check', category: 'fatloss', title: 'Ask if you are hungry or just bored', detail: 'Wait ten minutes. The urge usually passes.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-weigh', category: 'fatloss', title: 'Weigh yourself and log it', detail: 'Track the weekly trend, ignore daily noise.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 60 },
  { id: 'fat-photo', category: 'fatloss', title: 'Take a progress photo', detail: 'The mirror lies. Photos from month one do not.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 120 },
  { id: 'fat-measure', category: 'fatloss', title: 'Measure your waist', detail: 'Often moves even when the scale is stuck.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'fat-why', category: 'fatloss', title: 'Write down why you want this', detail: 'Read it on the day you want to quit.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 120 },

  // =========================================================================
  // PRODUCTIVITY
  // =========================================================================
  { id: 'prod-top-task', category: 'productivity', title: "Write tomorrow's top task", detail: 'One line. The thing that would make tomorrow a win.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 60 },
  { id: 'prod-three-tasks', category: 'productivity', title: 'Pick your three tasks for today', detail: 'Three. Not ten. Ten is a wish list.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'prod-two-minute', category: 'productivity', title: 'Do one task that takes two minutes', detail: 'The one that has been nagging you all day.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'prod-worst-first', category: 'productivity', title: 'Start the task you have been avoiding', detail: 'Five minutes only. Starting is the hard part.', tier: 3, stat: 'discipline', statGain: 5, xp: 28, seconds: 300 },
  { id: 'prod-pomodoro', category: 'productivity', title: 'Work one 25-minute focus block', detail: 'Timer on, one task, no tab switching.', tier: 3, stat: 'discipline', statGain: 5, xp: 30, seconds: 1500 },
  { id: 'prod-phone-silent', category: 'productivity', title: 'Silence notifications for 25 minutes', detail: 'Then work on one thing until it rings again.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 60 },
  { id: 'prod-phone-away', category: 'productivity', title: 'Put your phone in another room', detail: 'Distance beats willpower every time.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 60 },
  { id: 'prod-close-tabs', category: 'productivity', title: 'Close every tab you do not need', detail: 'Bookmark the ones you are lying to yourself about.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-clean-desktop', category: 'productivity', title: 'Clean your desktop', detail: 'Drag everything into one dated folder.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'prod-organize-folder', category: 'productivity', title: 'Organize one folder', detail: 'Downloads counts. Five minutes, no more.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 180 },
  { id: 'prod-tidy-desk', category: 'productivity', title: 'Clear your physical desk', detail: 'Only what you are using right now stays.', tier: 2, stat: 'discipline', statGain: 3, xp: 14, seconds: 120 },
  { id: 'prod-inbox-five', category: 'productivity', title: 'Clear five emails from your inbox', detail: 'Archive, reply, or delete. No fourth option.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 300 },
  { id: 'prod-one-email', category: 'productivity', title: 'Reply to one email you have avoided', detail: 'Two sentences is a complete reply.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 180 },
  { id: 'prod-unsubscribe', category: 'productivity', title: 'Unsubscribe from one mailing list', detail: 'Scroll to the bottom of the last junk email.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-delete-app', category: 'productivity', title: 'Delete one app you never use', detail: 'Less clutter, fewer taps to what matters.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-mute-chat', category: 'productivity', title: 'Mute one noisy group chat', detail: 'You can still read it. It just stops interrupting.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 60 },
  { id: 'prod-calendar', category: 'productivity', title: 'Block 30 minutes on your calendar', detail: 'Protect time for the work that matters.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'prod-decline', category: 'productivity', title: 'Decline one meeting you do not need', detail: 'Ask for the notes instead.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 120 },
  { id: 'prod-brain-dump', category: 'productivity', title: 'Dump everything on your mind into a list', detail: 'Ninety seconds of writing clears the fog.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 90 },
  { id: 'prod-shutdown', category: 'productivity', title: 'Write a shutdown note for today', detail: 'What you finished, what is next. Then stop.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 180 },
  { id: 'prod-backup', category: 'productivity', title: 'Back up something important', detail: 'Photos, documents, that one file you would cry over.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 300 },
  { id: 'prod-password', category: 'productivity', title: 'Fix one weak password', detail: 'Start with your email. It unlocks everything else.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 300 },
  { id: 'prod-template', category: 'productivity', title: 'Turn something you repeat into a template', detail: 'Write it once, reuse it forever.', tier: 3, stat: 'knowledge', statGain: 4, xp: 26, seconds: 600 },
  { id: 'prod-automate', category: 'productivity', title: 'Automate one small annoyance', detail: 'A filter, a shortcut, a saved reply.', tier: 3, stat: 'knowledge', statGain: 4, xp: 26, seconds: 600 },
  { id: 'prod-say-no', category: 'productivity', title: 'Say no to one thing today', detail: 'Every yes is a no to something better.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 120 },
  { id: 'prod-single-task', category: 'productivity', title: 'Do one thing at a time for 10 minutes', detail: 'No second screen, no background video.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 600 },
  { id: 'prod-prep-tomorrow', category: 'productivity', title: 'Lay out what you need for tomorrow', detail: 'Clothes, bag, keys. Removes morning friction.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 180 },
  { id: 'prod-review-week', category: 'productivity', title: 'Review what went well this week', detail: 'Two minutes of reflection beats an hour of guilt.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 180 },

  // =========================================================================
  // DEVELOPER
  // =========================================================================
  { id: 'dev-shortcut', category: 'developer', title: 'Learn one keyboard shortcut', detail: 'Open the command palette and pick something you do daily.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 60 },
  { id: 'dev-multicursor', category: 'developer', title: 'Learn multi-cursor editing', detail: 'The single biggest editing speed upgrade.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-git-command', category: 'developer', title: 'Learn one Git command', detail: 'Try git switch, git restore, or git log --oneline --graph.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-git-bisect', category: 'developer', title: 'Read how git bisect works', detail: 'Finds the commit that broke things in minutes.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-git-stash', category: 'developer', title: 'Learn git stash properly', detail: 'stash push -m, stash list, stash pop.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-commit', category: 'developer', title: 'Write one genuinely good commit message', detail: 'Explain why, not what.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 90 },
  { id: 'dev-rename-var', category: 'developer', title: 'Rename one badly named variable', detail: 'data, temp, x - you know exactly which one.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 60 },
  { id: 'dev-delete-code', category: 'developer', title: 'Delete some dead code', detail: 'Commented-out blocks and unused imports. Ship it.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-extract-fn', category: 'developer', title: 'Extract one function from a long one', detail: 'If it needs a comment to explain, it needs a name.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-magic-number', category: 'developer', title: 'Replace one magic number with a constant', detail: 'Future you will not remember what 86400000 meant.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 90 },
  { id: 'dev-clean-code', category: 'developer', title: 'Read one clean-code tip', detail: 'Then find one place in your code where it applies.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 120 },
  { id: 'dev-write-test', category: 'developer', title: 'Write one small test', detail: 'Cover the edge case you keep worrying about.', tier: 3, stat: 'knowledge', statGain: 5, xp: 26, seconds: 300 },
  { id: 'dev-test-fail', category: 'developer', title: 'Make a test fail on purpose', detail: 'A test you have never seen fail proves nothing.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-error-handling', category: 'developer', title: 'Add error handling to one function', detail: 'The one that silently swallows failures.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 240 },
  { id: 'dev-breakpoint', category: 'developer', title: 'Set a breakpoint instead of a print', detail: 'Learn your debugger properly, once.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-read-stack', category: 'developer', title: 'Read one stack trace top to bottom', detail: 'The answer is usually in line three.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-design-pattern', category: 'developer', title: 'Read about one design pattern', detail: 'Strategy, adapter, observer - pick one, skim it.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-big-o', category: 'developer', title: 'Work out the complexity of one function', detail: 'Is that nested loop really necessary?', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 240 },
  { id: 'dev-regex', category: 'developer', title: 'Learn one regex trick', detail: 'Lookaheads, non-greedy matches, named groups.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-sql', category: 'developer', title: 'Learn one SQL feature you avoid', detail: 'Window functions, CTEs, or EXPLAIN.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-readme', category: 'developer', title: 'Improve one line of a README', detail: 'Future you will be grateful.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-read-source', category: 'developer', title: 'Read the source of a library you use', detail: 'Just one function. It is less scary than you think.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-cli-tool', category: 'developer', title: 'Learn one flag of a CLI tool you use', detail: 'Run the --help you always skip.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 90 },
  { id: 'dev-alias', category: 'developer', title: 'Create one shell alias', detail: 'For the command you type twenty times a day.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-editor-config', category: 'developer', title: 'Improve one line of your editor config', detail: 'Format on save, if you have not already.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 180 },
  { id: 'dev-update-dep', category: 'developer', title: 'Check one dependency for updates', detail: 'Read the changelog before you upgrade.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 240 },
  { id: 'dev-security', category: 'developer', title: 'Look for one hardcoded secret', detail: 'Search your repo for "key", "token", "password".', tier: 3, stat: 'knowledge', statGain: 5, xp: 28, seconds: 300 },
  { id: 'dev-accessibility', category: 'developer', title: 'Add a label to one unlabelled control', detail: 'Screen reader users will actually notice.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-log', category: 'developer', title: 'Improve one unhelpful log message', detail: '"Error occurred" helps nobody at 3am.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-review', category: 'developer', title: 'Leave one useful code review comment', detail: 'Ask a question rather than issue an order.', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-pair', category: 'developer', title: 'Ask someone to look at your code', detail: 'Ten minutes of another pair of eyes saves hours.', tier: 3, stat: 'career', statGain: 4, xp: 26, seconds: 600 },
  { id: 'dev-rubber-duck', category: 'developer', title: 'Explain your code to a rubber duck', detail: 'You will find the bug halfway through.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 180 },
  { id: 'dev-side-project', category: 'developer', title: 'Commit one line to a side project', detail: 'One line keeps the habit alive.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 300 },
  { id: 'dev-learn-topic', category: 'developer', title: 'Read about one thing you always Google', detail: 'Learn it once, stop looking it up forever.', tier: 2, stat: 'knowledge', statGain: 3, xp: 20, seconds: 300 },
  { id: 'dev-note-learning', category: 'developer', title: 'Note down one thing you learned today', detail: 'Raw material for a future blog post.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 120 },

  // =========================================================================
  // CAREER - networking
  // =========================================================================
  { id: 'car-network-msg', category: 'career', title: 'Send one networking message', detail: 'Two lines to someone whose work you respect.', tier: 3, stat: 'career', statGain: 5, xp: 26, seconds: 180 },
  { id: 'car-reconnect', category: 'career', title: 'Reconnect with an old colleague', detail: '"Saw your update, how are things?" is enough.', tier: 3, stat: 'career', statGain: 5, xp: 26, seconds: 180 },
  { id: 'car-appreciate', category: 'career', title: 'Message someone you appreciate', detail: 'Relationships compound like interest.', tier: 1, stat: 'career', statGain: 2, xp: 14, seconds: 90 },
  { id: 'car-thank', category: 'career', title: 'Thank a colleague specifically', detail: 'Name the exact thing they did well.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 120 },
  { id: 'car-intro', category: 'career', title: 'Introduce two people who should know each other', detail: 'The cheapest way to become valuable.', tier: 3, stat: 'career', statGain: 5, xp: 28, seconds: 240 },
  { id: 'car-coffee', category: 'career', title: 'Ask someone for a 15-minute chat', detail: 'Most people say yes. Almost nobody asks.', tier: 3, stat: 'career', statGain: 5, xp: 28, seconds: 180 },
  { id: 'car-event', category: 'career', title: 'Find one meetup or event to attend', detail: 'Online counts. Just put it in the calendar.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-follow-up', category: 'career', title: 'Follow up with someone you met', detail: 'The follow-up is where networking actually happens.', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 180 },
  { id: 'car-help-someone', category: 'career', title: 'Answer one question someone asked', detail: 'Slack, a forum, anywhere. Give before you take.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-ask-mentor', category: 'career', title: 'Ask someone one question about their career', detail: 'People love talking about how they got there.', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 240 },

  // CAREER - LinkedIn and visibility
  { id: 'car-li-headline', category: 'career', title: 'Rewrite your LinkedIn headline', detail: 'Say what you do and who you help, not your job title.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-li-about', category: 'career', title: 'Rewrite one line of your LinkedIn About', detail: 'Lead with the problem you solve.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 300 },
  { id: 'car-li-photo', category: 'career', title: 'Update your profile photo', detail: 'Clear face, plain background, good light.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 300 },
  { id: 'car-li-role', category: 'career', title: 'Add a result to your current role', detail: 'Include a number. "Cut load time by 40%".', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 300 },
  { id: 'car-li-skills', category: 'career', title: 'Update your top three skills', detail: 'These drive most recruiter searches.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-li-comment', category: 'career', title: 'Leave one thoughtful comment', detail: 'A real opinion beats "Great post!" every time.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-li-post', category: 'career', title: 'Post one thing you learned', detail: 'Three sentences. Visibility compounds.', tier: 3, stat: 'career', statGain: 5, xp: 30, seconds: 600 },
  { id: 'car-li-connect', category: 'career', title: 'Send three connection requests with a note', detail: 'A one-line note sharply raises acceptance rates.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-li-recommend', category: 'career', title: 'Write a recommendation for someone', detail: 'Unprompted recommendations are never forgotten.', tier: 3, stat: 'career', statGain: 5, xp: 30, seconds: 600 },
  { id: 'car-li-open', category: 'career', title: 'Check your "open to work" settings', detail: 'Recruiter-only mode is quiet and effective.', tier: 1, stat: 'career', statGain: 2, xp: 14, seconds: 120 },
  { id: 'car-portfolio', category: 'career', title: 'Improve one line of your portfolio', detail: 'Or create the page if you do not have one.', tier: 3, stat: 'career', statGain: 4, xp: 26, seconds: 600 },
  { id: 'car-github', category: 'career', title: 'Tidy your GitHub profile', detail: 'Pin your three best repos. Add a README.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },

  // CAREER - learning
  { id: 'car-read-paragraph', category: 'career', title: 'Read one paragraph of a book', detail: 'One paragraph. That is the entire quest.', tier: 1, stat: 'knowledge', statGain: 2, xp: 10, seconds: 60 },
  { id: 'car-read-10', category: 'career', title: 'Read for 10 minutes', detail: 'Ten minutes a day is about fifteen books a year.', tier: 2, stat: 'knowledge', statGain: 3, xp: 20, seconds: 600 },
  { id: 'car-article', category: 'career', title: 'Read one article in your field', detail: 'Then write one sentence on what you took from it.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 300 },
  { id: 'car-video', category: 'career', title: 'Watch 10 minutes of a talk or course', detail: 'Queue it up and actually press play.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 600 },
  { id: 'car-teach', category: 'career', title: 'Explain something you know to someone', detail: 'Teaching is the fastest way to find your gaps.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 240 },
  { id: 'car-notes', category: 'career', title: 'Write three lines of notes on something you learned', detail: 'Notes you can search beat memory you cannot.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-skill-gap', category: 'career', title: 'Name the one skill holding you back', detail: 'Be honest, then find one resource for it.', tier: 3, stat: 'knowledge', statGain: 4, xp: 26, seconds: 300 },
  { id: 'car-learn-role', category: 'career', title: 'Look up a role you might want next', detail: 'Note the two skills you are missing.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-job-ads', category: 'career', title: 'Read three job ads for your dream role', detail: 'They are a free syllabus for your career.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-course', category: 'career', title: 'Do one lesson of a course you started', detail: 'The one at 12% completion. You know the one.', tier: 3, stat: 'knowledge', statGain: 4, xp: 26, seconds: 900 },
  { id: 'car-glossary', category: 'career', title: 'Learn one term everyone pretends to know', detail: 'Ten minutes now saves years of nodding along.', tier: 1, stat: 'knowledge', statGain: 2, xp: 14, seconds: 300 },

  // CAREER - growth and positioning
  { id: 'car-goal', category: 'career', title: 'Write down one career goal', detail: 'Where do you want to be in twelve months?', tier: 1, stat: 'career', statGain: 2, xp: 12, seconds: 90 },
  { id: 'car-win-log', category: 'career', title: 'Log one win from this week', detail: 'You will need this list at review time.', tier: 1, stat: 'career', statGain: 2, xp: 12, seconds: 90 },
  { id: 'car-resume', category: 'career', title: 'Add one bullet to your resume', detail: 'Include a number if you possibly can.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-resume-cut', category: 'career', title: 'Delete the weakest line on your resume', detail: 'Shorter and sharper always wins.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-feedback', category: 'career', title: 'Ask one person for feedback', detail: '"What is one thing I could do better?"', tier: 3, stat: 'career', statGain: 5, xp: 26, seconds: 180 },
  { id: 'car-question', category: 'career', title: 'Prepare one question for your next meeting', detail: 'Good questions get remembered.', tier: 2, stat: 'career', statGain: 3, xp: 16, seconds: 120 },
  { id: 'car-speak-up', category: 'career', title: 'Say one thing in your next meeting', detail: 'Even a question. Silence is invisible.', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 120 },
  { id: 'car-share-win', category: 'career', title: 'Share a small win with your team', detail: 'Great work nobody knows about is just a hobby.', tier: 3, stat: 'career', statGain: 4, xp: 24, seconds: 180 },
  { id: 'car-star-story', category: 'career', title: 'Write one STAR story', detail: 'Situation, task, action, result. One per week.', tier: 3, stat: 'career', statGain: 5, xp: 28, seconds: 600 },
  { id: 'car-salary', category: 'career', title: 'Look up the market rate for your role', detail: 'You cannot negotiate what you have not researched.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 300 },
  { id: 'car-elevator', category: 'career', title: 'Practise your 20-second introduction', detail: 'Who you are, what you do, what you are after.', tier: 2, stat: 'career', statGain: 3, xp: 20, seconds: 180 },
  { id: 'car-log-off', category: 'career', title: 'Log off on time today', detail: 'A career is a marathon. Burnout ends it early.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 60 },
];

export const QUESTS_BY_ID: Record<string, Quest> = Object.fromEntries(
  QUESTS.map((q) => [q.id, q])
);
