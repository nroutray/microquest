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

export const QUESTS: Quest[] = [
  // ---------------- Fitness ----------------
  { id: 'fit-squats-5', category: 'fitness', title: 'Do 5 squats', detail: 'Feet shoulder-width, chest up, slow on the way down.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-squats-10', category: 'fitness', title: 'Do 10 squats', detail: 'Keep your heels planted the whole way.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-squats-20', category: 'fitness', title: 'Do 20 squats', detail: 'Break it into two sets of 10 if you need to.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 90 },
  { id: 'fit-jacks-10', category: 'fitness', title: '10 jumping jacks', detail: 'Quick burst to wake up your whole body.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-jacks-25', category: 'fitness', title: '25 jumping jacks', detail: 'Steady rhythm, breathe out on the way up.', tier: 2, stat: 'strength', statGain: 3, xp: 18, seconds: 60 },
  { id: 'fit-plank-20', category: 'fitness', title: 'Hold a plank for 20 seconds', detail: 'Squeeze your glutes, keep your hips level.', tier: 1, stat: 'strength', statGain: 2, xp: 12, seconds: 20 },
  { id: 'fit-plank-45', category: 'fitness', title: 'Hold a plank for 45 seconds', detail: 'Elbows under shoulders, flat back.', tier: 3, stat: 'strength', statGain: 5, xp: 24, seconds: 45 },
  { id: 'fit-wallsit-30', category: 'fitness', title: '30-second wall sit', detail: 'Thighs parallel to the floor, back flat on the wall.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 30 },
  { id: 'fit-pushups-5', category: 'fitness', title: 'Do 5 push-ups', detail: 'Knees down is completely fine.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 30 },
  { id: 'fit-pushups-12', category: 'fitness', title: 'Do 12 push-ups', detail: 'Lower under control, then drive up.', tier: 3, stat: 'strength', statGain: 5, xp: 26, seconds: 60 },
  { id: 'fit-neck', category: 'fitness', title: 'Stretch your neck', detail: 'Ear to shoulder, 15 seconds each side.', tier: 1, stat: 'wellness', statGain: 2, xp: 8, seconds: 30 },
  { id: 'fit-hamstring', category: 'fitness', title: 'Stretch your hamstrings', detail: 'Hinge at the hips, soft knees, 20 seconds.', tier: 1, stat: 'wellness', statGain: 2, xp: 8, seconds: 30 },
  { id: 'fit-hipflexor', category: 'fitness', title: 'Stretch your hip flexors', detail: 'Half-kneel and push your hips forward, 20s per side.', tier: 2, stat: 'wellness', statGain: 3, xp: 14, seconds: 45 },
  { id: 'fit-walk-100', category: 'fitness', title: 'Walk 100 steps', detail: 'Around the room counts. Just move.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 60 },
  { id: 'fit-stairs', category: 'fitness', title: 'Climb one flight of stairs', detail: 'One at a time, steady pace.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fit-calf-raises', category: 'fitness', title: '15 calf raises', detail: 'Rise onto your toes, pause at the top.', tier: 1, stat: 'strength', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fit-shoulder-rolls', category: 'fitness', title: '10 shoulder rolls each way', detail: 'Undo the damage of sitting at a desk.', tier: 1, stat: 'wellness', statGain: 1, xp: 8, seconds: 30 },
  { id: 'fit-deadbug', category: 'fitness', title: '10 dead bugs', detail: 'Opposite arm and leg, keep your low back down.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-glute-bridge', category: 'fitness', title: '15 glute bridges', detail: 'Squeeze hard at the top for one second.', tier: 2, stat: 'strength', statGain: 3, xp: 16, seconds: 45 },
  { id: 'fit-posture', category: 'fitness', title: 'Fix your posture right now', detail: 'Shoulders back, chin tucked, hold for 30 seconds.', tier: 1, stat: 'discipline', statGain: 2, xp: 8, seconds: 30 },

  // ---------------- Fat loss ----------------
  { id: 'fat-water', category: 'fatloss', title: 'Drink a glass of water', detail: 'Most cravings are actually thirst.', tier: 1, stat: 'wellness', statGain: 2, xp: 10, seconds: 30 },
  { id: 'fat-water-before-meal', category: 'fatloss', title: 'Drink water before your next meal', detail: 'One glass, ten minutes before eating.', tier: 1, stat: 'wellness', statGain: 2, xp: 12, seconds: 30 },
  { id: 'fat-protein', category: 'fatloss', title: 'Add protein to your next meal', detail: 'Eggs, yogurt, chicken, dal, tofu — pick one.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-skip-sugar', category: 'fatloss', title: 'Skip one sugary drink today', detail: 'Swap it for water or black coffee.', tier: 2, stat: 'discipline', statGain: 3, xp: 18, seconds: 30 },
  { id: 'fat-walk-after-eating', category: 'fatloss', title: 'Walk 5 minutes after eating', detail: 'Blunts the blood sugar spike. Very effective.', tier: 2, stat: 'wellness', statGain: 3, xp: 18, seconds: 300 },
  { id: 'fat-fruit-swap', category: 'fatloss', title: 'Replace one snack with fruit', detail: 'Apple, banana, berries — whatever is closest.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-veg', category: 'fatloss', title: 'Add a vegetable to your next meal', detail: 'Volume without calories keeps you full.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-slow-eat', category: 'fatloss', title: 'Chew slowly through your next meal', detail: 'Put the fork down between bites.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 60 },
  { id: 'fat-no-seconds', category: 'fatloss', title: 'Skip second helpings today', detail: 'Serve once, then close the kitchen.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 30 },
  { id: 'fat-log-meal', category: 'fatloss', title: 'Write down what you last ate', detail: 'Awareness alone changes behaviour.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'fat-plan-lunch', category: 'fatloss', title: "Decide tomorrow's lunch now", detail: 'Decisions made in advance beat willpower.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'fat-stand-10', category: 'fatloss', title: 'Stand up for 10 minutes', detail: 'Take your next call on your feet.', tier: 2, stat: 'wellness', statGain: 3, xp: 16, seconds: 600 },

  // ---------------- Productivity ----------------
  { id: 'prod-top-task', category: 'productivity', title: "Write tomorrow's top task", detail: 'One line. The thing that would make tomorrow a win.', tier: 1, stat: 'discipline', statGain: 2, xp: 12, seconds: 60 },
  { id: 'prod-clean-desktop', category: 'productivity', title: 'Clean your desktop', detail: 'Drag everything into one dated folder.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'prod-one-email', category: 'productivity', title: 'Reply to one email you have avoided', detail: 'Two sentences is a complete reply.', tier: 3, stat: 'discipline', statGain: 4, xp: 22, seconds: 180 },
  { id: 'prod-close-tabs', category: 'productivity', title: 'Close every tab you do not need', detail: 'Bookmark the ones you are lying to yourself about.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-organize-folder', category: 'productivity', title: 'Organize one folder', detail: 'Downloads counts. Five minutes, no more.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 180 },
  { id: 'prod-unsubscribe', category: 'productivity', title: 'Unsubscribe from one mailing list', detail: 'Scroll to the bottom of the last junk email.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-two-minute', category: 'productivity', title: 'Do one task that takes two minutes', detail: 'The one that has been nagging you all day.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 120 },
  { id: 'prod-phone-silent', category: 'productivity', title: 'Silence notifications for 25 minutes', detail: 'Then work on one thing until it rings again.', tier: 3, stat: 'discipline', statGain: 4, xp: 24, seconds: 60 },
  { id: 'prod-calendar', category: 'productivity', title: 'Block 30 minutes on your calendar', detail: 'Protect time for the work that matters.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 60 },
  { id: 'prod-brain-dump', category: 'productivity', title: 'Dump everything on your mind into a list', detail: 'Ninety seconds of writing clears the fog.', tier: 2, stat: 'discipline', statGain: 3, xp: 16, seconds: 90 },
  { id: 'prod-delete-app', category: 'productivity', title: 'Delete one app you never use', detail: 'Less clutter, fewer taps to what matters.', tier: 1, stat: 'discipline', statGain: 2, xp: 10, seconds: 60 },
  { id: 'prod-tidy-desk', category: 'productivity', title: 'Clear your physical desk', detail: 'Only what you are using right now stays.', tier: 2, stat: 'discipline', statGain: 3, xp: 14, seconds: 120 },

  // ---------------- Developer ----------------
  { id: 'dev-shortcut', category: 'developer', title: 'Learn one keyboard shortcut', detail: 'Open the command palette and pick something you do daily.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 60 },
  { id: 'dev-git-command', category: 'developer', title: 'Learn one Git command', detail: 'Try git switch, git restore, or git log --oneline --graph.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-rename-var', category: 'developer', title: 'Rename one badly named variable', detail: 'data, temp, x — you know exactly which one.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 60 },
  { id: 'dev-clean-code', category: 'developer', title: 'Read one clean-code tip', detail: 'Then find one place in your code where it applies.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 120 },
  { id: 'dev-delete-code', category: 'developer', title: 'Delete some dead code', detail: 'Commented-out blocks and unused imports. Ship it.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-write-test', category: 'developer', title: 'Write one small test', detail: 'Cover the edge case you keep worrying about.', tier: 3, stat: 'knowledge', statGain: 5, xp: 26, seconds: 300 },
  { id: 'dev-design-pattern', category: 'developer', title: 'Read about one design pattern', detail: 'Strategy, adapter, observer — pick one, skim it.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 180 },
  { id: 'dev-regex', category: 'developer', title: 'Learn one regex trick', detail: 'Lookaheads, non-greedy matches, named groups.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },
  { id: 'dev-readme', category: 'developer', title: 'Improve one line of a README', detail: 'Future you will be grateful.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 120 },
  { id: 'dev-error-handling', category: 'developer', title: 'Add error handling to one function', detail: 'The one that silently swallows failures.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 240 },
  { id: 'dev-read-source', category: 'developer', title: 'Read the source of a library you use', detail: 'Just one function. It is less scary than you think.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 300 },
  { id: 'dev-cli-tool', category: 'developer', title: 'Learn one flag of a CLI tool you use', detail: 'Run the --help you always skip.', tier: 1, stat: 'knowledge', statGain: 2, xp: 12, seconds: 90 },
  { id: 'dev-commit', category: 'developer', title: 'Write one genuinely good commit message', detail: 'Explain why, not what.', tier: 2, stat: 'knowledge', statGain: 3, xp: 16, seconds: 90 },
  { id: 'dev-breakpoint', category: 'developer', title: 'Set a breakpoint instead of a print', detail: 'Learn your debugger properly, once.', tier: 2, stat: 'knowledge', statGain: 3, xp: 18, seconds: 120 },

  // ---------------- Career ----------------
  { id: 'car-network-msg', category: 'career', title: 'Send one networking message', detail: 'Two lines to someone whose work you respect.', tier: 3, stat: 'career', statGain: 5, xp: 26, seconds: 180 },
  { id: 'car-linkedin', category: 'career', title: 'Update one section of your profile', detail: 'Headline, summary, or your most recent role.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-goal', category: 'career', title: 'Write down one career goal', detail: 'Where do you want to be in twelve months?', tier: 1, stat: 'career', statGain: 2, xp: 12, seconds: 90 },
  { id: 'car-read-paragraph', category: 'career', title: 'Read one paragraph of a book', detail: 'One paragraph. That is the entire quest.', tier: 1, stat: 'knowledge', statGain: 2, xp: 10, seconds: 60 },
  { id: 'car-win-log', category: 'career', title: 'Log one win from this week', detail: 'You will need this list at review time.', tier: 1, stat: 'career', statGain: 2, xp: 12, seconds: 90 },
  { id: 'car-thank', category: 'career', title: 'Thank a colleague specifically', detail: 'Name the exact thing they did well.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 120 },
  { id: 'car-resume', category: 'career', title: 'Add one bullet to your resume', detail: 'Include a number if you possibly can.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-question', category: 'career', title: 'Prepare one question for your next meeting', detail: 'Good questions get remembered.', tier: 2, stat: 'career', statGain: 3, xp: 16, seconds: 120 },
  { id: 'car-learn-role', category: 'career', title: 'Look up a role you might want next', detail: 'Note the two skills you are missing.', tier: 2, stat: 'career', statGain: 3, xp: 18, seconds: 180 },
  { id: 'car-appreciate', category: 'career', title: 'Message someone you appreciate', detail: 'Relationships compound like interest.', tier: 1, stat: 'career', statGain: 2, xp: 14, seconds: 90 },
  { id: 'car-teach', category: 'career', title: 'Explain something you know to someone', detail: 'Teaching is the fastest way to find your gaps.', tier: 3, stat: 'knowledge', statGain: 4, xp: 24, seconds: 240 },
  { id: 'car-feedback', category: 'career', title: 'Ask one person for feedback', detail: '"What is one thing I could do better?"', tier: 3, stat: 'career', statGain: 5, xp: 26, seconds: 180 },
];

export const QUESTS_BY_ID: Record<string, Quest> = Object.fromEntries(
  QUESTS.map((q) => [q.id, q])
);
