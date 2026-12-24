import type { StudyPath } from "./studyRouter";

// Each step is an action the reader can take immediately. The linked note
// supplies background. Consecutive notes must be neighbors in the graph.
export const courses: StudyPath[] = [
  {
    id: "biohacking",
    group: "Choices and habits",
    title: "Hack your focus in six sessions",
    outcome: "Find the one habit that makes you remember more, and drop the rest.",
    project:
      "Read a new passage a week later. Can you still give the main claim and two details? If the gain holds, make the habit law. A tie means the rule is dead weight, so cut it.",
    steps: [
      {
        slug: "notes/body/biohacking",
        task: "Pick the leak. You finish a page and have to read it again. Put your phone in another room while you read. Change nothing else.",
        action: "Pull one lever",
      },
      {
        slug: "notes/body/n-of-1-experiments",
        task: "Choose six unfamiliar passages of similar length and difficulty. Pair them up. For each pair, flip a coin to decide which day the phone goes outside. Use the same reading time on both days.",
        action: "Set up three fair fights",
      },
      {
        slug: "notes/body/high-performance",
        task: "After each reading, close the text. Write the main claim and two supporting details. Check them against the page. Give one point per accurate item. Pick a threshold now, such as one extra point in two of three pairs.",
        action: "Fix the target before you start",
      },
      {
        slug: "notes/body/performing-under-pressure",
        task: "Read one passage per session. Write the condition, your score out of three and anything that interrupted you. A bad score stays in the log, even with a great excuse.",
        action: "Run the sessions, log everything",
      },
      {
        slug: "notes/body/after-action-review",
        action: "Count wins, ties and losses",
        task: "Suppose your scores with the phone away were 3, 2, 2 and at the desk were 1, 2, 3. That’s one win, one tie and one loss. The change missed the threshold. Count your own pairs the same way.",
      },
      {
        slug: "get-radicalized/subfolder/discipline",
        action: "Keep it or kill it",
        task: "Is the gain worth the walk to the other room? A clear win becomes a rule. A mixed result means you take the easier routine. If one passage was much harder, rerun that pair with fresh text.",
      },
      {
        slug: "notes/virtue/if-then-plans",
        action: "Make it automatic",
        task: "Write the rule. “When I open the book, the phone goes in the hall unless I’m on call.” If the lever failed, drop it and test the next suspect: noise, hour of the day or coffee.",
      },
    ],
  },
  {
    id: "attention",
    group: "Choices and habits",
    title: "Win the morning before the inbox does",
    outcome: "Finish one thing that matters before anyone else gets a piece of you.",
    project:
      "Compare three mornings with last week. Count what you finished and handed over. If the number went up, the block is sacred. If it didn’t, move it earlier.",
    steps: [
      {
        slug: "get-radicalized/subfolder/right-decisions",
        task: "Look at yesterday’s first half hour. What did you open before you chose your work? Close that tab tonight and leave one unfinished document ready instead.",
        action: "Kill the first distraction",
      },
      {
        slug: "this-is-how-you-win/threads/boss-your-day",
        task: "Block the first 30 minutes of tomorrow and tell people you’re out until then. If you cover emergencies, give them one way to reach you: a phone call.",
        action: "Take the first 30 minutes",
      },
      {
        slug: "agency/direction/hierarchy-of-competing-goals",
        task: "Replace “work on proposal” with a visible result such as “a reader can compare the two prices on one page.” Cut the scope until that fits the time available.",
        action: "Name what will be ready",
      },
      {
        slug: "agency/practice/compound-habits",
        task: "As soon as you sit down, write the first sentence or enter the first number. If the block gets cut short, finish just the comparison row someone needs most.",
        action: "Start at a familiar cue",
      },
      {
        slug: "agency/practice/operational-discipline",
        task: "Before switching tasks, write the next move at the top of the file. “Check the installation fee on the second quote” makes restarting easier than “finish later.”",
        action: "Leave a way back",
      },
      {
        slug: "agency/practice/fix-the-system,-not-the-symptom",
        task: "Try the block twice. If the same question interrupts both attempts, give that question a home. For example, put today’s status where teammates already look.",
        action: "Find the repeat interruption",
      },
      {
        slug: "agency/practice/constant-optimization",
        task: "Keep one record for three workdays: did the promised result exist at the end of the block? Yes or no. Skip the timer stats and the app.",
        action: "Track one thing only",
      },
      {
        slug: "agency/practice/life-as-a-feedback-loop",
        task: "Give the comparison to its intended reader. Ask which option they would pick and why. If they still need a call, add the missing fact in your next block.",
        action: "Ask someone to use the result",
      },
    ],
  },
  {
    id: "agency",
    group: "Choices and habits",
    title: "Unstick a dead project today",
    outcome: "Put a rough version in front of one person before tonight.",
    project:
      "Did someone get farther with your draft than they could this morning? Then it’s alive. If nobody was free, send the invitation with a date on it and run the test then.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Open the last file you worked on. Point to the first unfinished thing. “I never sent the draft” gives you a place to start. “I lack motivation” leaves you guessing.",
        action: "Find the moment you stopped",
      },
      {
        slug: "agency/direction/hierarchy-of-competing-goals",
        task: "Name one person and one thing they could do with a rough version today. A coworker could try the first three steps of your onboarding guide.",
        action: "Choose the smallest useful result",
      },
      {
        slug: "agency/identity/unconscious-goals",
        task: "Finish “If I show this now, they might…” Maybe they find the hole in step two. Good. Turn that fear into the question you ask them.",
        action: "Name what you’re dodging",
      },
      {
        slug: "agency/identity/identity-precedes-behavior",
        task: "Write “v0.1, rough” at the top and list what’s missing. Use sample data. People who ship show ugly drafts. Act like one of them today and the title follows.",
        action: "Ship it as version 0.1",
      },
      {
        slug: "agency/identity/identity-fluidity",
        task: "Drop the expert act. Replace one claim you can’t back up with a direct question. “I don’t know which permission this needs. What did you see on your screen?”",
        action: "Ask like a beginner",
      },
      {
        slug: "agency/initiative/reality-hacking",
        task: "List everything that blocks you. Mark each one as law, policy, habit or guess. Habits and guesses fall when you push. For a real rule, ask the one person who can waive it.",
        action: "Find the fake rules",
      },
      {
        slug: "agency/initiative/permissionless-execution",
        task: "Write to one person: “Try this rough draft today and tell me where you stop. Ten minutes.” Send it before you polish anything. If they’re busy, write to the next name.",
        action: "Send the message now",
      },
      {
        slug: "agency/initiative/resourcefulness",
        task: "Use a plain document or a sketch. Give them just enough to try the task. Then keep your mouth shut and watch where the draft breaks.",
        action: "Build it with what you have",
      },
      {
        slug: "agency/practice/life-as-a-feedback-loop",
        task: "Write down the first place they needed help. Change that line and have them do the step again. Every other suggestion waits.",
        action: "Fix the first thing that broke",
      },
    ],
  },
  {
    id: "direction",
    group: "Choices and habits",
    title: "Steal back one hour a week",
    outcome: "Take the thing you keep postponing and give it a fixed place in your week.",
    project:
      "Used the hour both weeks? It’s yours, so defend it like a flight. Missed it? Name what beat you, move the slot and go again.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Reconstruct the day from your calendar and messages. Circle an hour you spent by default. What would have happened if you had skipped it?",
        action: "Audit last Tuesday",
      },
      {
        slug: "agency/direction/hierarchy-of-competing-goals",
        task: "Give the hour a specific job. “Play guitar with my daughter on Tuesday” can compete with a meeting. “More family time” is harder to schedule.",
        action: "Choose what gets the hour",
      },
      {
        slug: "agency/direction/anti-vision",
        task: "Nothing changes for four weeks. What did you lose? Now stretch it to five years and write that life in three ugly lines. Put it beside what the current commitment gives you.",
        action: "Look at the bill for waiting",
      },
      {
        slug: "fixing-my-life/self-authoring-program/",
        task: "Tell whoever it touches. “From Tuesday I stop at five. The report will still be there by noon.” Say what changes and what stays covered. Skip the long apology.",
        action: "Announce the trade",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-do-you-want",
        task: "Run next Tuesday in your head with travel, food and setup. If the hour only exists when you skip lunch, it doesn’t exist. Find another slot.",
        action: "Walk through the real day",
      },
      {
        slug: "agency/direction/the-one-page-life-plan",
        task: "Cancel or shorten one thing that gives you little. Put the new hour in its place. Lay out what it needs the night before.",
        action: "Cut one commitment",
      },
      {
        slug: "agency/direction/the-grand-life-plan",
        task: "Choose a shorter version that preserves the point. Ten minutes playing a song together may work. Ten minutes shopping for equipment would spend the time on something else.",
        action: "Prepare for a bad week",
      },
      {
        slug: "agency/direction/optionality",
        task: "Mark whether the hour happened. Two out of two, lock it in. One, find what broke the other. Zero, the slot is wrong, so move it to another day.",
        action: "Run it for two weeks",
      },
    ],
  },
  {
    id: "pace",
    group: "Choices and habits",
    title: "Stop work from eating your evenings",
    outcome: "Own your finishing time and leave no fire for tomorrow.",
    project:
      "Run one more week with the smaller scope. If the work still needs late nights, put the record on the table and renegotiate the deadline.",
    steps: [
      {
        slug: "notes/body/recovery-is-the-foundation",
        task: "Look at the last three evenings you worked late. What kept you there, when did it start and what did you have to give up?",
        action: "Locate the overrun",
      },
      {
        slug: "agency/practice/obsessive-intensity",
        task: "Check the last half hour of work against the next morning’s corrections. Mark the first piece you had to redo or the moment you started polishing an already usable result.",
        action: "Find the point of diminishing returns",
      },
      {
        slug: "notes/business/hustle-maximalism",
        task: "Choose a stopping time and a deliverable for tomorrow. If someone depends on it, check that a smaller handoff will meet their immediate need.",
        action: "Agree on a finish line",
      },
      {
        slug: "agency/practice/friction-tolerance",
        task: "Start with the question most likely to block delivery, such as a missing approval. Ask early enough to get a reply before the cutoff.",
        action: "Do the ugly part first",
      },
      {
        slug: "agency/practice/compound-habits",
        task: "Save the work. Write what is finished, the next action and who is waiting. Send any necessary update before you stop.",
        action: "Close the day in five minutes",
      },
      {
        slug: "agency/practice/the-monotony-of-excellence",
        task: "On a busy day, ask what breaks if this waits until nine tomorrow. Nothing? Then it waits. For a true emergency, say what falls off tomorrow’s list to pay for it.",
        action: "Test every emergency",
      },
      {
        slug: "agency/practice/long-horizon-patience",
        task: "Count how often you finished on time and how often a promised handoff slipped. If the same task caused both, bring the examples to a scope discussion.",
        action: "Review five workdays",
      },
    ],
  },
  {
    id: "learn",
    group: "Learning and judgment",
    title: "Do it without the tutorial",
    outcome: "Solve a problem you’ve never seen, from a blank page, two days later.",
    project:
      "Finish a new example with no hints and catch one planted mistake. If either part fails, drill only that part and try again on a fresh case.",
    steps: [
      {
        slug: "notes/learning/curiosity-drive",
        task: "Choose something you need this week, such as summarizing a table by customer. Hide the tutorial. Work for ten minutes and mark the exact move you couldn’t make.",
        action: "Try the real thing first",
      },
      {
        slug: "this-is-how-you-win/reading",
        task: "Find one worked example that resolves the gap. Close it and explain why the author chose that operation. For a table, what determines which rows belong together?",
        action: "Read only up to the missing move",
      },
      {
        slug: "notes/learning/meta-learning",
        task: "Repeat the move with the columns rearranged. If the new layout stops you, describe the rule in terms of the data instead of the button position.",
        action: "Do it again, scrambled",
      },
      {
        slug: "get-radicalized/subfolder/deliberate-practice",
        task: "Make three tiny examples. Include an awkward case such as two customers with the same name. Predict each result before trying it.",
        action: "Drill the case that breaks you",
      },
      {
        slug: "agency/practice/life-as-a-feedback-loop",
        task: "Check a result by hand or have a skilled peer review it. Locate the first wrong choice. Fix that choice and repeat with new values.",
        action: "Find your first wrong move",
      },
      {
        slug: "this-is-how-you-win/kaizen",
        task: "Try a different source file or a differently worded request. Keep the underlying skill the same. Explain which parts of your method still apply.",
        action: "Change one detail",
      },
      {
        slug: "agency/practice/compound-habits",
        task: "Put a fresh example aside for two days. When you come back, start with a blank page. Record every hint you need.",
        action: "Come back cold in two days",
      },
      {
        slug: "agency/practice/the-monotony-of-excellence",
        task: "Take a request you did not design. Deliver the answer and ask the recipient to check one surprising case. Explain how you verified it.",
        action: "Use the skill for someone else",
      },
    ],
  },
  {
    id: "evidence",
    group: "Learning and judgment",
    title: "Test the hype before you pay",
    outcome: "Know in one afternoon whether a tool earns its price.",
    project:
      "Compare total time for checked work. A fast draft that needs long repairs saves nothing. If the gain won’t change your week, keep your money.",
    steps: [
      {
        slug: "get-radicalized/subfolder/critical-thinking",
        task: "Take a claim such as “this tool halves admin work.” Pick a task, a starting time and an acceptable error rate. Does a 20-minute report become a correct 10-minute report?",
        action: "Turn the promise into a number",
      },
      {
        slug: "carreer/business/mindset/first-principles-thinking",
        task: "Time the current process once. Separate preparation, the work itself and cleanup. If typing takes six minutes, removing typing alone cannot save ten.",
        action: "Account for every step",
      },
      {
        slug: "this-is-how-you-win/logic",
        task: "Find what the seller timed. Did their clock start after setup? Did both versions finish with a checked report? Mark any mismatch.",
        action: "Check the comparison",
      },
      {
        slug: "notes/mind/mental-models",
        task: "A trained demonstrator may know shortcuts your team lacks. Have the same person try both methods on comparable material.",
        action: "Look for a simpler explanation",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/good-explanations-are-hard-to-vary",
        task: "Pick a case the demonstration skipped, such as a report with missing rows. Decide what a useful tool should do when the input is incomplete.",
        action: "Predict where the claim will fail",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/science-is-an-error-correcting-mechanism",
        task: "Use sample data. Alternate which method goes first over two pairs of tasks. Include corrections and setup. Record minutes and mistakes side by side.",
        action: "Run a small trial",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/nullius-in-verba",
        task: "Hand both results to your most skeptical colleague and don’t say which method made which. Count the errors they catch and add the repair time.",
        action: "Take nobody’s word for it",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/all-knowledge-is-conjectural",
        task: "Write “adopt,” “skip” or “test again,” the reason and one result that would change your mind. Include how often the task occurs.",
        action: "Make a decision with an expiry date",
      },
    ],
  },
  {
    id: "systems",
    group: "Learning and judgment",
    title: "Kill the problem that keeps coming back",
    outcome: "Find the one cause behind the repeat work and cut it for good.",
    project:
      "Compare the next three incidents with the first three. Less waiting, no new errors and no hidden overtime? Keep the change. Otherwise chase the delay to its new home.",
    steps: [
      {
        slug: "agency/practice/fix-the-system,-not-the-symptom",
        task: "Pick a problem that keeps returning, such as late invoices. Find the last three examples and mark the first point each one waited.",
        action: "Collect three incidents",
      },
      {
        slug: "get-radicalized/subfolder/systems-thinking",
        task: "Draw what happens after a delay. A rush of reminder emails may take time away from issuing invoices, which causes more reminders. Check the sequence against one actual case.",
        action: "Trace the loop",
      },
      {
        slug: "get-radicalized/subfolder/complex-systems",
        task: "Count items arriving and leaving each stage on a normal day. A reviewer who receives ten and clears seven gains three unfinished items each day.",
        action: "Find where work accumulates",
      },
      {
        slug: "carreer/psychology/misc/emergence",
        task: "Ask people what trick gets them through the day. Batching approvals saves the reviewer from interruptions and leaves everyone else waiting until Friday.",
        action: "Find the local workaround",
      },
      {
        slug: "get-radicalized/subfolder/leverage-points",
        task: "Test one earlier review window or a clearer intake requirement for a week. Keep other changes out of the trial so you can interpret the result.",
        action: "Change one rule",
      },
      {
        slug: "get-radicalized/subfolder/incentive-design",
        task: "A reviewer judged on volume clears the easy cases and lets the hard ones rot. Look at the oldest items as well as the total. Pick one number that exposes abandoned work.",
        action: "Follow the reward",
      },
      {
        slug: "get-radicalized/subfolder/meditations-on-moloch",
        task: "Ask the next person in the chain whether errors or overtime increased. A shorter queue at one desk may just mean a longer queue at another.",
        action: "Find who paid for the win",
      },
      {
        slug: "get-radicalized/subfolder/common-knowledge-game",
        task: "Write when reviews happen, who covers absences and how to flag an exception. Ask a teammate to explain what to do with a late item.",
        action: "Make the working rule public",
      },
    ],
  },
  {
    id: "decide",
    group: "Learning and judgment",
    title: "Make a big decision with a small bet",
    outcome: "Buy the truth cheap before you commit for years.",
    project:
      "On the review date, put your written prediction beside what happened. Keep the choice, reverse it or fix the one assumption that fooled you.",
    steps: [
      {
        slug: "agency/direction/hierarchy-of-competing-goals",
        task: "Write two options and a date. For example, take on a weekly course or keep the evening free. What would have to improve to justify the time?",
        action: "Define the choice and deadline",
      },
      {
        slug: "agency/direction/optionality",
        task: "Ask what you can try before committing. Attend one session or borrow the material. Identify the point after which you cannot easily back out.",
        action: "Separate the reversible parts",
      },
      {
        slug: "notes/wealth/asymmetric-risk-taking",
        task: "Set a time limit, an acceptable cost and a reason to stop. A trial class plus one assignment may be enough to test whether the schedule fits.",
        action: "Put a limit on the trial",
      },
      {
        slug: "notes/wealth/anti-fragility",
        task: "Run the trial during a typical busy week. Include travel, preparation and the work you postpone. Record what breaks first.",
        action: "Try it on an ordinary hard day",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/science-is-an-error-correcting-mechanism",
        task: "Ask a person who walked away why they did it. Did the same thing show up in your trial? One concrete complaint beats ten people telling you it’s great.",
        action: "Find someone who quit",
      },
      {
        slug: "agency/practice/life-as-a-feedback-loop",
        task: "Write your original estimate beside the actual time and result. Would the choice still make sense if next week looked exactly like the trial?",
        action: "Compare prediction with experience",
      },
      {
        slug: "carreer/business/mindset/ooda",
        task: "Commit, decline or name the one missing fact worth another test. Give that test a deadline. Endless research is a decision to stay where you are.",
        action: "Decide and move",
      },
    ],
  },
  {
    id: "talk",
    group: "Relationships and cooperation",
    title: "End the fight you keep having",
    outcome: "Walk out with a deal, or with the exact point where you two disagree.",
    project:
      "At the next decision, check if both of you knew what to expect. If the deal broke, find the first step that failed and fix that one. Leave the old argument buried.",
    steps: [
      {
        slug: "get-radicalized/subfolder/introspection",
        task: "Go back to the last time it blew up. Write what you wanted then and what you want now. If you want them to admit they were wrong, pick a change you can both see instead.",
        action: "Know what you want from it",
      },
      {
        slug: "get-radicalized/subfolder/observations",
        task: "Replace “You never include me” with “I saw the final schedule after it went out on Friday.” Ask whether they remember it the same way.",
        action: "Open with a fact",
      },
      {
        slug: "this-is-how-you-win/good-listening",
        task: "Ask what was happening on their side. Say it back in your own words and ask what you missed. No fix, no defense until they say “yes, that’s it.”",
        action: "Let them go first",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "You need notice. They need a fast decision. Say both out loud and put them side by side. Now it’s two of you against two problems.",
        action: "Split it into two problems",
      },
      {
        slug: "carreer/psychology/misc/feelings",
        task: "Name the feeling and the damage. “I was anxious because I had already promised that evening to someone else.” Leave out your theory about why they did it.",
        action: "Say what it cost you",
      },
      {
        slug: "carreer/psychology/misc/needs",
        task: "Would earlier notice fix it, or do you want a vote? Pick one. Then ask what they can’t give up and where they can move.",
        action: "Find the need under the demand",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "“Can we share a draft by Thursday noon for the next two weeks?” If it’s a no, ask what would work. Set the day you check it. A no today still tells you where you stand.",
        action: "Ask for one exact thing",
      },
    ],
  },
  {
    id: "trust",
    group: "Relationships and cooperation",
    title: "Repair a broken promise",
    outcome: "Own it, fix it and never make them chase you again.",
    project:
      "Count your next ten promises. Kept nine or more without a reminder? Your word is worth something again. Fewer means you promise too much, so cut the number in half.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/principles",
        task: "Dig up the message. Write what you promised, the date and what really happened. Keep out what they hoped for and you never said.",
        action: "Find the exact words",
      },
      {
        slug: "fixing-my-life/7-virtues/prudence",
        task: "You missed the pickup and they already found a ride. Offering one now is useless. Find what is still open: the cost, the lost hour, the awkward call they had to make.",
        action: "See what’s still broken",
      },
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/virtues",
        task: "“I said I’d be there at six and I didn’t show up.” Stop there. An apology with an excuse attached is an excuse.",
        action: "Own it in one sentence",
      },
      {
        slug: "fixing-my-life/7-virtues/kindness",
        task: "“What did that leave you having to do?” Then listen until they finish. You’ll hear a cost you never saw, like the friend who had to change their whole evening.",
        action: "Ask what it cost them",
      },
      {
        slug: "fixing-my-life/7-virtues/honesty",
        task: "Say what you will do and by when. Say what you still don’t know. A small repair that arrives on time beats a grand one that slips.",
        action: "Offer a fix you can deliver",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-you-need-to-become",
        task: "Reserve the actual time required. Add an earlier checkpoint that gives the other person a chance to make another plan if yours falls through.",
        action: "Put the next promise on the calendar",
      },
      {
        slug: "agency/identity/identity-precedes-behavior",
        task: "Before you say “I’ll always handle it,” look at your next three weeks. Promise only the part you’d still do on your worst day.",
        action: "Kill the heroic promise",
      },
      {
        slug: "notes/psychology/affective-detachment",
        task: "Something slipped? Tell them the same hour, while they can still choose. Bring a second option with the bad news. Shame makes you hide, so send it before you feel ready.",
        action: "Warn them early",
      },
      {
        slug: "notes/virtue/love-is-a-practice,-not-a-theory",
        task: "Do what you agreed, confirm it in one line and drop the subject. Fishing for forgiveness hands them one more job.",
        action: "Finish it and shut up",
      },
      {
        slug: "notes/virtue/presence-is-the-legacy",
        task: "Look at your next three promises. How many needed a reminder? Every reminder is a crack. Take on less until the number is zero.",
        action: "Become the one who shows up",
      },
    ],
  },
  {
    id: "cooperate",
    group: "Relationships and cooperation",
    title: "Kill the back-and-forth",
    outcome: "Build a handoff so clear that nobody has to ask twice.",
    project:
      "Compare three handoffs before and after. Count the questions and the dropped tasks. If questions fall but drops rise, you cut too much, so put that line back.",
    steps: [
      {
        slug: "notes/wealth/game-theory-thinking",
        task: "Choose a shared task, such as a shift change. Ask each person what they want to avoid. One hates leaving work open. The other hates being interrupted. That’s the whole game.",
        action: "Pick the handoff that failed twice",
      },
      {
        slug: "get-radicalized/subfolder/game-theory",
        task: "Both send the update. Neither does. Only you do. Only they do. Put the result in each box and mark the one where each of you is sure the other will act. That’s where tasks die.",
        action: "Draw the four outcomes",
      },
      {
        slug: "get-radicalized/subfolder/common-knowledge-game",
        task: "Pick a shared place for the update and a clear acknowledgment. Ask each person how they will know the other has received it.",
        action: "Make receipt visible",
      },
      {
        slug: "get-radicalized/subfolder/meditations-on-moloch",
        task: "Watch one shift change. Count the places someone repeats the same information. Remove a duplicate only after checking who relies on it.",
        action: "Remove duplicate effort",
      },
      {
        slug: "get-radicalized/subfolder/incentive-design",
        task: "Prepare a three-line handoff with what changed, what remains and who owns the next action. Try it during the busiest shift.",
        action: "Make the useful action easy",
      },
      {
        slug: "get-radicalized/subfolder/principal-agent-problem",
        task: "The person taking over can refuse a handoff with holes in it. If nobody confirms by the agreed time, one named person picks it up.",
        action: "Put a name on the gap",
      },
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/principal-agent-problem-act-like-an-owner",
        task: "Have the incoming person run the next handoff and remove anything they never use. Keep what prevents a missed task.",
        action: "Let the next person own it",
      },
    ],
  },
  {
    id: "lead",
    group: "Relationships and cooperation",
    title: "Stop being the bottleneck",
    outcome: "Hand off one decision and watch the next case close without you.",
    project:
      "Keep the handoff if cases move faster and quality holds. Then hand off the next decision on your list. If a new queue forms, clear that one first.",
    steps: [
      {
        slug: "education/gs4e/year-2/art-of-leadership",
        task: "List the last five decisions people waited for you to make. Choose a frequent, low-risk one, such as approving a routine wording change.",
        action: "Find your approval queue",
      },
      {
        slug: "carreer/business/management/",
        task: "Trace the most recent case from request to delivery. Record time spent doing the work and time spent awaiting approval. Check that your approval is the actual delay.",
        action: "Locate the waiting time",
      },
      {
        slug: "education/gs4e/year-4/hiring-and-firing",
        task: "Ask a teammate which decisions they think are theirs. Compare it with what you think. Every mismatch is a queue. Settle it out loud before you hand anything over.",
        action: "Settle who owns what",
      },
      {
        slug: "carreer/business/management/how-to-conduct-meetings",
        task: "Take ten minutes. Show one thing you approved and one you rejected. Have them tell you the difference. Write down the fact that decided it. That’s your rule.",
        action: "Teach it with two cases",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "Ask what makes this decision dangerous for them. It’s usually being overruled in public. Agree now on the only cases where you’ll step in.",
        action: "Take the fear out",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "“You approve copy edits from today. Bring me prices and customer promises.” Have them say the line back. If they can’t, it wasn’t clear.",
        action: "Give a clear mandate",
      },
      {
        slug: "agency/initiative/permissionless-execution",
        task: "They decide and they announce it. You stay out unless they call. If you check every decision again, you still own the queue.",
        action: "Let it run without you",
      },
      {
        slug: "agency/initiative/toxic-individualism",
        task: "Ask where the rule stopped helping. Add one example or move the line. Then check what fell off their plate to make room, because doing it all alone breaks people.",
        action: "Review one hard case",
      },
      {
        slug: "notes/business/become-a-value-multiplier",
        task: "Compare the next five requests with the last five: days to deliver and corrections. Your output is now what the team ships while you do something else.",
        action: "Count what you multiplied",
      },
    ],
  },
  {
    id: "money",
    group: "Work and resources",
    title: "Pick the offer that really pays more",
    outcome: "See what is guaranteed, what is a maybe and who controls the upside.",
    project:
      "Say it in one breath: the guaranteed gap, the wait and what must happen for the other offer to catch up. If one term is unknown, get it in writing before you sign.",
    steps: [
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/seek-wealth,-not-money-or-status",
        task: "Take two written offers or invent a pair. One pays 4,000 a month. The other pays 3,600 plus a possible annual bonus. Put the title and the prestige in their own column. They don’t pay rent.",
        action: "Strip out the status",
      },
      {
        slug: "notes/wealth/the-freedom-margin",
        task: "Subtract the same fixed costs from each guaranteed monthly amount. Add commuting and equipment where they differ. What’s left is your freedom margin. Flag any figure you can’t verify.",
        action: "Find what you keep each month",
      },
      {
        slug: "this-is-how-you-win/investing",
        task: "Mark when each payment could actually arrive. With a monthly difference of 400, twelve months create a 4,800 gap before any bonus. Could a later payment cover an earlier expense?",
        action: "Account for the wait",
      },
      {
        slug: "this-is-how-you-win/basic-accounting",
        task: "Build two twelve-month rows. In one, the bonus is zero. In the other, enter the amount in the month it would be paid. Check that no annual figure was counted twelve times.",
        action: "Check the arithmetic twice",
      },
      {
        slug: "education/gs4e/equity",
        task: "If there’s equity, write what is granted, when it vests and how you could ever sell it. Mark each unknown. Until you can sell, count it as zero.",
        action: "Read the fine print on equity",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "Write what must happen before the bonus or the shares pay. Who decides that? Send one question about the biggest unknown and get the answer in the contract.",
        action: "Find who controls the upside",
      },
    ],
  },
  {
    id: "offer",
    group: "Work and resources",
    title: "Get a yes before you build",
    outcome: "Get real money or a clear no before you spend weeks on it.",
    project:
      "Decide: repeat it, change it or drop it. A compliment is worth zero. A booking is interest. A customer who pays and comes back is a business.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Ask someone in your market to walk you through the last time it happened. What did they do, how long did it take and what did it cost them? No recent story, no pain.",
        action: "Find the pain",
      },
      {
        slug: "education/gs4e/year-2/value-creation",
        task: "Turn their account into a promise they can judge. For example, “Give me last week’s public event listings and I’ll return a calendar with duplicates removed by Friday.”",
        action: "Make one sharp promise",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Use existing tools on a small agreed sample. Record your time and mistakes. Ask the person to use the result in the task they described.",
        action: "Deliver it by hand once",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "Who benefits, who approves and who pays? If it’s three people, you have three sales to make. Find what the payer needs to see first.",
        action: "Find who signs the check",
      },
      {
        slug: "education/gs4e/year-3/lean-pricing",
        task: "One fixed scope, one date, one price. Check that it covers your hours. Say the number and stop talking. Never throw in unlimited work to win the first yes.",
        action: "Say the price",
      },
      {
        slug: "carreer/business/sales/",
        task: "“I can start Monday. It costs 300. Do you want it?” Then wait in silence. Write down what they commit to. Praise doesn’t count.",
        action: "Ask for the sale",
      },
      {
        slug: "carreer/business/sales/how-to-sell",
        task: "Ask which part didn’t fit. Problem already solved? Find someone who still bleeds. Too slow? Cut the promise until you can deliver it tomorrow.",
        action: "Mine the no",
      },
    ],
  },
  {
    id: "design",
    group: "Work and resources",
    title: "Fix the step where people get stuck",
    outcome: "Watch one person fail, fix that spot and watch the next one fly through.",
    project:
      "Did the second person finish alone and explain the result? Try one odd case, then ship it. If they pause in the same place, you fixed the wrong thing.",
    steps: [
      {
        slug: "carreer/software-engineering/design/ux/design-thinking",
        task: "Pick one goal, such as changing a delivery address. Write a scenario that gives the goal without revealing which button to press.",
        action: "Name the task in the person’s words",
      },
      {
        slug: "carreer/software-engineering/design/ux/ux-process",
        task: "Decide what you need to see. For an address change, the person should save the new address and tell whether it applies to the current order. Use sample data.",
        action: "Define success before observing",
      },
      {
        slug: "carreer/software-engineering/design/ux/customer-journey-mapping",
        task: "Hand someone the task and stay silent until they finish or give up. Mark the first pause, wrong turn or request for help.",
        action: "Watch a first attempt",
      },
      {
        slug: "carreer/software-engineering/design/ux/experience-mapping",
        task: "Draw the screen before the pause and the next screen. Note what information disappears between them. Ask what the person expected to happen.",
        action: "Reconstruct the confusing moment",
      },
      {
        slug: "carreer/software-engineering/design/ux/empathy-map",
        task: "Repeat back what you think caused the pause. “Were you unsure which order would change?” If they correct you, use their explanation to revise one label or cue.",
        action: "Check your guess with them",
      },
      {
        slug: "carreer/software-engineering/design/ux/usability-test",
        task: "Give a different person the same scenario with the revised version. Keep your instructions identical. Check completion, wrong turns and what they think changed.",
        action: "Run a fresh attempt",
      },
    ],
  },
  {
    id: "publish",
    group: "Work and resources",
    title: "Publish work that gets you hired",
    outcome: "Turn one solved problem into proof that people pass around.",
    project:
      "After a week, count uses, questions and referrals. Views don’t count. If it’s all zero, check that the right people saw it before you make more.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Find a question people have asked you more than once. Write it in their words. Write the decision they’re stuck on. That’s your headline.",
        action: "Pick one reader with a live problem",
      },
      {
        slug: "education/gs4e/year-3/growth-hacking",
        task: "Choose the reply you want: someone tries your checklist, asks about their own case or sends it to a boss. Ten of those beat ten thousand views.",
        action: "Pick the number that matters",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Take one problem you solved. Show the mess at the start, the decision you made and the result. Say where the trick stops working. That line makes the rest believable.",
        action: "Show one finished win",
      },
      {
        slug: "education/gs4e/year-1/effectuation",
        task: "Open your last three projects and pick the one you can show today. Strip names and private data. If it’s confidential, build a sample version and label it as one.",
        action: "Start with what’s in your hands",
      },
      {
        slug: "agency/initiative/resourcefulness",
        task: "Turn the example into a one-page walkthrough, checklist or sample. Try the steps yourself from a blank starting point.",
        action: "Make a version someone can try",
      },
      {
        slug: "agency/initiative/permissionless-execution",
        task: "Send it to one person and don’t explain it. Note where they stopped and what they thought it promised. Fix both and publish the same day.",
        action: "Test it on one reader",
      },
      {
        slug: "this-is-how-you-win/writing",
        task: "Lead with who it helps and what they get. Swap one vague claim for a before and after: “three hours of invoices, now twenty minutes.”",
        action: "Open with the result",
      },
      {
        slug: "notes/business/opportunity-magnetism",
        task: "Pick the one forum, group or feed where this question comes up every week. Answer the question there first, then link your example. Show up again next week.",
        action: "Post it where they already ask",
      },
      {
        slug: "notes/business/network-effects",
        task: "Ask a reader who they’d send it to and what they’d say about it in one sentence. If they name the wrong problem, rewrite the opening until they get it right.",
        action: "See if it travels",
      },
    ],
  },
];
