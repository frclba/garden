import type { StudyPath } from "./studyRouter";

// Each step is an action the reader can take immediately. The linked note
// supplies background. Consecutive notes must be neighbors in the graph.
export const courses: StudyPath[] = [
  {
    id: "biohacking",
    group: "Choices and habits",
    title: "Find out what helps you focus",
    outcome: "Test one habit over six reading sessions and keep it only if you remember more.",
    project:
      "Try a new passage a week later. Can you still recall its main claim and two details? Keep the habit if the gain holds up at an acceptable cost. A tie is a good reason to drop an unnecessary rule.",
    steps: [
      {
        slug: "notes/body/biohacking",
        task: "Take a task you often have to redo. For example, you finish a page and immediately reread it. Try leaving your phone in another room during reading. Keep everything else as usual.",
        action: "Pick a change you can reverse",
      },
      {
        slug: "notes/body/testing-one-change-at-a-time",
        task: "Choose six unfamiliar passages of similar length and difficulty. Pair them up. For each pair, flip a coin to decide which day the phone goes outside. Use the same reading time on both days.",
        action: "Set up three fair comparisons",
      },
      {
        slug: "notes/body/high-performance",
        task: "After each reading, close the text. Write the main claim and two supporting details. Check them against the page. Give one point per accurate item. Pick a threshold now, such as one extra point in two of three pairs.",
        action: "Decide what counts before you start",
      },
      {
        slug: "notes/body/performing-under-pressure",
        task: "Read one passage per session. Record the condition, your score out of three and any unusual interruption. Keep a poor score in the record even if you think you know why it happened.",
        action: "Run the sessions and log interruptions",
      },
      {
        slug: "notes/body/reviewing-a-performance",
        action: "Read the pairs, including the ties",
        task: "Suppose your scores with the phone away were 3, 2, 2 and at the desk were 1, 2, 3. That’s one win, one tie and one loss. The change missed the threshold. Count your own pairs the same way.",
      },
      {
        slug: "get-radicalized/subfolder/discipline",
        action: "Decide what you can live with",
        task: "Was the difference large enough to justify missing calls or walking to another room? If the results were mixed, keep the easier routine. If one passage was much harder, repeat that pair with fresh material.",
      },
      {
        slug: "notes/virtue/if-then-plans",
        action: "Make the next session automatic",
        task: "Write a rule for the next reading. For example, “When I open the book, the phone goes in the hall unless I’m on call.” If the experiment failed, return to your usual setup and test a different cause next time.",
      },
    ],
  },
  {
    id: "attention",
    group: "Choices and habits",
    title: "Finish one task before the inbox takes over",
    outcome: "Leave your next work block with something another person can use.",
    project:
      "Compare three mornings with last week. Count usable handoffs and urgent requests missed. Keep the block if more work gets through without leaving someone stranded.",
    steps: [
      {
        slug: "get-radicalized/subfolder/right-decisions",
        task: "Look at yesterday’s first half hour. What did you open before you chose your work? Close that tab tonight and leave one unfinished document ready instead.",
        action: "Remove the first choice",
      },
      {
        slug: "this-is-how-you-win/threads/boss-your-day",
        task: "Find the first 30 minutes you can protect tomorrow. If you cover urgent requests, agree on a way to reach you during that window.",
        action: "Reserve a real opening",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Replace “work on proposal” with a visible result such as “a reader can compare the two prices on one page.” Cut the scope until that fits the time available.",
        action: "Name what will be ready",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "As soon as you sit down, write the first sentence or enter the first number. If the block gets cut short, finish just the comparison row someone needs most.",
        action: "Start at a familiar cue",
      },
      {
        slug: "agency/practice/routines-that-support-a-habit",
        task: "Before switching tasks, write the next move at the top of the file. “Check the installation fee on the second quote” makes restarting easier than “finish later.”",
        action: "Leave a way back",
      },
      {
        slug: "agency/practice/changing-a-recurring-pattern",
        task: "Try the block twice. If the same question interrupts both attempts, give that question a home. For example, put today’s status where teammates already look.",
        action: "Find the repeat interruption",
      },
      {
        slug: "agency/practice/when-tracking-takes-over",
        task: "Keep one record for three workdays. Did the promised result exist at the end of the block? Skip the timer statistics if they won’t change tomorrow’s plan.",
        action: "Drop the extra tracking",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Give the comparison to its intended reader. Ask which option they would pick and why. If they still need a call, add the missing fact in your next block.",
        action: "Ask someone to use the result",
      },
    ],
  },
  {
    id: "agency",
    group: "Choices and habits",
    title: "Get a stalled project moving today",
    outcome: "Put a rough attempt in front of one person who can tell you what to fix.",
    project:
      "Can someone get farther without your help than they could this morning? If nobody was available, leave a dated invitation and run the test before calling the project unstuck.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Open the last file you worked on. Point to the first unfinished thing. “I never sent the draft” gives you a place to start. “I lack motivation” leaves you guessing.",
        action: "Find the moment you stopped",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Name one person and one thing they could do with a rough version today. A coworker could try the first three steps of your onboarding guide.",
        action: "Choose the smallest useful result",
      },
      {
        slug: "agency/identity/hidden-goals-behind-behavior",
        task: "Finish “If I show this now, they might…” For example, they might discover a gap in step two. Turn that fear into the question you want answered.",
        action: "Name the risk you are avoiding",
      },
      {
        slug: "agency/identity/identity-and-behavior",
        task: "Label it a trial and say what is unfinished. Use sample data. Choose a recipient who can review it privately without mistaking it for a release.",
        action: "Make the draft safe to share",
      },
      {
        slug: "agency/identity/letting-go-of-an-old-identity",
        task: "Replace one claim you cannot support with a direct question. “I don’t know which permission this needs. What did you see on your screen?”",
        action: "Let someone see you learning",
      },
      {
        slug: "agency/initiative/questioning-unwritten-rules",
        task: "Write down what you may test yourself and what needs consent. Ask for the specific permission you lack. While waiting, prepare the parts you control.",
        action: "Check the actual permission boundary",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Ask one person, “Could you try this short draft today and tell me where you stop?” Give them an easy way to decline and offer a time that suits them.",
        action: "Book a ten-minute tryout",
      },
      {
        slug: "agency/initiative/working-with-what-you-have",
        task: "Use a plain document or sketch. Give the person enough to attempt the task. Hold back your explanation long enough to see where the draft fails.",
        action: "Build only what the tryout needs",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Record the first place the person needed help. Change that instruction and ask them to repeat the step. Save other suggestions for later.",
        action: "Fix the first real obstacle",
      },
    ],
  },
  {
    id: "direction",
    group: "Choices and habits",
    title: "Make room for something you keep postponing",
    outcome: "Free a recurring hour and check whether you actually use it.",
    project:
      "Keep the recurring hour if you used it and the trade was fair. Otherwise change the time or restore the old commitment. Name the constraint that made the first plan fail.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Reconstruct the day from your calendar and messages. Circle an hour you spent by default. What would have happened if you had skipped it?",
        action: "Audit last Tuesday",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Give the hour a specific job. “Play guitar with my daughter on Tuesday” can compete with a meeting. “More family time” is harder to schedule.",
        action: "Choose one competing priority",
      },
      {
        slug: "agency/direction/the-future-you-want-to-avoid",
        task: "If nothing changes for four weeks, what will you miss? Compare that with what the current commitment provides. Keep it if it matters more.",
        action: "Price another month of delay",
      },
      {
        slug: "fixing-my-life/self-authoring-program/",
        task: "Draft a short explanation of what you want to change, why, and what you can still cover. Ask whether someone else would inherit extra work.",
        action: "Describe the trade to whoever is affected",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-do-you-want",
        task: "Walk through next Tuesday. Include travel, food and setup. If the hour exists only by skipping a meal or rushing someone, find another time.",
        action: "Check the ordinary details",
      },
      {
        slug: "agency/direction/a-one-page-life-plan",
        task: "Cancel, shorten or renegotiate one low-value activity you control. Put the new activity in its place and prepare what it needs the night before.",
        action: "Remove one commitment from the calendar",
      },
      {
        slug: "agency/direction/the-limits-of-long-term-plans",
        task: "Choose a shorter version that preserves the point. Ten minutes playing a song together may work. Ten minutes shopping for equipment would spend the time on something else.",
        action: "Prepare for a bad week",
      },
      {
        slug: "agency/direction/keeping-options-open",
        task: "For two weeks, note whether the hour happened and how the displaced work fared. Ask anyone affected if the new arrangement works for them.",
        action: "Try the trade twice",
      },
    ],
  },
  {
    id: "pace",
    group: "Choices and habits",
    title: "Stop work from spilling into every evening",
    outcome: "Protect a finishing time without leaving a pile of urgent work for tomorrow.",
    project:
      "Try one more week with the revised scope. If the workload still requires late nights, use the record to renegotiate the deadline or responsibilities.",
    steps: [
      {
        slug: "notes/body/making-time-for-recovery",
        task: "Look at the last three evenings you worked late. What kept you there, when did it start and what did you have to give up?",
        action: "Locate the overrun",
      },
      {
        slug: "agency/practice/intense-focus-and-its-costs",
        task: "Check the last half hour of work against the next morning’s corrections. Mark the first piece you had to redo or the moment you started polishing an already usable result.",
        action: "Find the point of diminishing returns",
      },
      {
        slug: "notes/business/when-long-hours-become-the-goal",
        task: "Choose a stopping time and a deliverable for tomorrow. If someone depends on it, check that a smaller handoff will meet their immediate need.",
        action: "Agree on a finish line",
      },
      {
        slug: "agency/practice/working-through-discomfort",
        task: "Start with the question most likely to block delivery, such as a missing approval. Ask early enough to get a reply before the cutoff.",
        action: "Tackle the uncomfortable part first",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "Save the work. Write what is finished, the next action and who is waiting. Send any necessary update before you stop.",
        action: "Close the day in five minutes",
      },
      {
        slug: "agency/practice/practicing-after-the-novelty-fades",
        task: "On a busy day, distinguish a genuine emergency from someone’s preference. For an urgent exception, agree what moves off tomorrow’s list and who covers it.",
        action: "Test an exception",
      },
      {
        slug: "agency/practice/waiting-for-results",
        task: "Count how often you finished on time and how often a promised handoff slipped. If the same task caused both, bring the examples to a scope discussion.",
        action: "Review five workdays",
      },
    ],
  },
  {
    id: "learn",
    group: "Learning and judgment",
    title: "Use a new skill without the tutorial",
    outcome: "Solve an unfamiliar example from scratch after two days away.",
    project:
      "Can you finish a new example without hints and catch a plausible error? If either part fails, practice only that part and try again on an unseen case.",
    steps: [
      {
        slug: "notes/learning/curiosity-and-learning",
        task: "Choose something you need this week, such as summarizing a table by customer. Hide the tutorial. Work for ten minutes and mark the exact move you couldn’t make.",
        action: "Attempt the real task first",
      },
      {
        slug: "this-is-how-you-win/reading",
        task: "Find one worked example that resolves the gap. Close it and explain why the author chose that operation. For a table, what determines which rows belong together?",
        action: "Read only up to the missing move",
      },
      {
        slug: "notes/learning/evaluating-a-learning-method",
        task: "Repeat the move with the columns rearranged. If the new layout stops you, describe the rule in terms of the data instead of the button position.",
        action: "Check whether you can reproduce it",
      },
      {
        slug: "get-radicalized/subfolder/deliberate-practice",
        task: "Make three tiny examples. Include an awkward case such as two customers with the same name. Predict each result before trying it.",
        action: "Drill one troublesome case",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Check a result by hand or have a skilled peer review it. Locate the first wrong choice. Fix that choice and repeat with new values.",
        action: "Get a correction you can use",
      },
      {
        slug: "this-is-how-you-win/kaizen",
        task: "Try a different source file or a differently worded request. Keep the underlying skill the same. Explain which parts of your method still apply.",
        action: "Change one detail",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "Put a fresh example aside for two days. When you come back, start with a blank page. Record every hint you need.",
        action: "Schedule a delayed attempt",
      },
      {
        slug: "agency/practice/practicing-after-the-novelty-fades",
        task: "Take a request you did not design. Deliver the answer and ask the recipient to check one surprising case. Explain how you verified it.",
        action: "Use the skill for someone else",
      },
    ],
  },
  {
    id: "evidence",
    group: "Learning and judgment",
    title: "Check a claim before spending money",
    outcome: "Decide whether a promised improvement is worth a trial.",
    project:
      "Compare total time for checked work. A faster draft that needs longer repairs may save nothing. If the remaining benefit is too small to change your week, skip the purchase.",
    steps: [
      {
        slug: "get-radicalized/subfolder/critical-thinking",
        task: "Take a claim such as “this tool halves admin work.” Pick a task, a starting time and an acceptable error rate. Does a 20-minute report become a correct 10-minute report?",
        action: "Make the promise measurable",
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
        task: "Ask a skeptical colleague to inspect the output without knowing which method produced it. Count errors they catch and add the repair time.",
        action: "Check the strongest objection",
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
    title: "Stop a recurring problem from coming back",
    outcome: "Fix one cause of repeat work and check that the burden didn’t move downstream.",
    project:
      "Compare the next three incidents with the first three. Keep the change if total waiting fell without more errors or hidden overtime. Otherwise trace the new delay.",
    steps: [
      {
        slug: "agency/practice/changing-a-recurring-pattern",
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
        task: "Ask the people involved what helps them get through the day. Batching approvals saves the reviewer interruptions but may leave everyone else waiting until Friday.",
        action: "Watch the local workaround",
      },
      {
        slug: "get-radicalized/subfolder/leverage-points",
        task: "Test one earlier review window or a clearer intake requirement for a week. Keep other changes out of the trial so you can interpret the result.",
        action: "Try a small rule change",
      },
      {
        slug: "get-radicalized/subfolder/incentive-design",
        task: "If the reviewer is judged on clearing easy cases, inspect the oldest items as well as the total. Choose one measure that makes abandoned work visible.",
        action: "Check what people are rewarded for",
      },
      {
        slug: "get-radicalized/subfolder/meditations-on-moloch",
        task: "Ask the next person in the chain whether errors or overtime increased. A shorter queue at one desk may just mean a longer queue at another.",
        action: "Check who paid for the improvement",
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
    title: "Try a big decision on a small scale",
    outcome: "Test the assumption most likely to make you regret a commitment.",
    project:
      "On the review date, compare what happened with your written prediction. Keep the choice, reverse it or revise one assumption for your next decision.",
    steps: [
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Write two options and a date. For example, take on a weekly course or keep the evening free. What would have to improve to justify the time?",
        action: "Define the choice and deadline",
      },
      {
        slug: "agency/direction/keeping-options-open",
        task: "Ask what you can try before committing. Attend one session or borrow the material. Identify the point after which you cannot easily back out.",
        action: "Separate the reversible parts",
      },
      {
        slug: "notes/wealth/experiments-with-limited-downside",
        task: "Set a time limit, an acceptable cost and a reason to stop. A trial class plus one assignment may be enough to test whether the schedule fits.",
        action: "Put a limit on the trial",
      },
      {
        slug: "notes/wealth/learning-from-shocks",
        task: "Run the trial during a typical busy week. Include travel, preparation and the work you postpone. Record what breaks first.",
        action: "Try it on an ordinary hard day",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/science-is-an-error-correcting-mechanism",
        task: "Ask a former participant why they stopped. Check whether that obstacle also appeared in your trial. Give a concrete objection more weight than vague reassurance.",
        action: "Seek evidence against your preference",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Write your original estimate beside the actual time and result. Would the choice still make sense if next week looked exactly like the trial?",
        action: "Compare prediction with experience",
      },
      {
        slug: "carreer/business/mindset/ooda",
        task: "Commit, decline or name the single missing fact worth another test. Give the test a deadline so gathering information cannot postpone the decision indefinitely.",
        action: "Choose and set a review point",
      },
    ],
  },
  {
    id: "talk",
    group: "Relationships and cooperation",
    title: "Resolve a disagreement that keeps coming up",
    outcome:
      "Leave one conversation with a clear agreement or an honest account of what’s still unresolved.",
    project:
      "At the next scheduling decision, check whether both people knew what to expect. If the agreement failed, find the first step that broke before reopening the entire argument.",
    steps: [
      {
        slug: "get-radicalized/subfolder/introspection",
        task: "Think of the last time the disagreement surfaced. Write what you wanted then and what you want from the next conversation. If your aim is to win an admission, try naming a practical change instead.",
        action: "Choose a recent moment",
      },
      {
        slug: "get-radicalized/subfolder/observations",
        task: "Replace “You never include me” with “I saw the final schedule after it went out on Friday.” Ask whether they remember it the same way.",
        action: "Open with something both people can check",
      },
      {
        slug: "this-is-how-you-win/good-listening",
        task: "Ask what was happening on their side. Summarize it in your own words and ask what you missed. Wait for a correction before proposing a fix.",
        action: "Let their version change yours",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "Does one person need advance notice while the other needs a quick decision? Say both concerns aloud. Ask whether you have framed them fairly.",
        action: "Separate the two problems",
      },
      {
        slug: "carreer/psychology/misc/feelings",
        task: "Use a feeling and a consequence you can stand behind. “I was anxious because I had already promised that evening to someone else.” Avoid guessing why they did it.",
        action: "Say what the incident cost you",
      },
      {
        slug: "carreer/psychology/misc/needs",
        task: "Would earlier notice solve the problem, or do you need a say in the decision? Ask what matters most to the other person and where they have room to move.",
        action: "Check which need matters most",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "Try “Could we share a draft by Thursday noon for the next two weeks?” If they decline, ask what would work. Agree when to check back, or state clearly what remains open.",
        action: "Offer a specific trial",
      },
    ],
  },
  {
    id: "trust",
    group: "Relationships and cooperation",
    title: "Repair a promise you failed to keep",
    outcome: "Make amends and follow through without asking the other person to chase you.",
    project:
      "Did you carry the responsibility through the next commitment without making the other person manage it? They decide when trust returns. Your test is reliable conduct.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/principles",
        task: "Find the message or recall the words you used. Write the expected result, the date and what actually happened. Separate a commitment you made from an expectation you never discussed.",
        action: "Recover the exact promise",
      },
      {
        slug: "fixing-my-life/7-virtues/prudence",
        task: "If you missed a pickup, the other person may already have found a ride. Find out what burden remains before promising a replacement that no longer helps.",
        action: "Check what can still be repaired",
      },
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/virtues",
        task: "Say what you failed to do in one sentence. “I said I’d be there at six and I didn’t show up.” Leave your explanation until they’ve had room to respond.",
        action: "Acknowledge your part",
      },
      {
        slug: "fixing-my-life/7-virtues/kindness",
        task: "Ask “What did that leave you having to do?” Listen for the inconvenience you didn’t see, such as rearranging someone else’s evening.",
        action: "Ask about the effect",
      },
      {
        slug: "fixing-my-life/7-virtues/honesty",
        task: "Tell them what you can do, when you can do it and what remains uncertain. Make it easy for them to refuse the offer.",
        action: "Offer a repair you can deliver",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-you-need-to-become",
        task: "Reserve the actual time required. Add an earlier checkpoint that gives the other person a chance to make another plan if yours falls through.",
        action: "Put the next promise on the calendar",
      },
      {
        slug: "agency/identity/identity-and-behavior",
        task: "Before saying “I’ll always handle it,” check your next three weeks. Commit to the part you can carry even on a busy day.",
        action: "Refuse the impressive promise",
      },
      {
        slug: "notes/psychology/emotional-distance-in-decisions",
        task: "At the checkpoint, tell them if anything has changed. If there’s a problem, bring an alternative while they still have a choice.",
        action: "Give an early warning",
      },
      {
        slug: "notes/virtue/love-in-everyday-actions",
        task: "Do what you agreed and confirm the result. Avoid turning the follow-up into a request for reassurance or forgiveness.",
        action: "Complete the repair quietly",
      },
      {
        slug: "notes/virtue/what-children-learn-from-attention",
        task: "Look at your next three promises. How many required a reminder from someone else? If reminders persist, take on less or change your warning system.",
        action: "Check the pattern over time",
      },
    ],
  },
  {
    id: "cooperate",
    group: "Relationships and cooperation",
    title: "End the back-and-forth over shared work",
    outcome: "Give two people a reliable way to hand off a recurring task.",
    project:
      "Compare three handoffs before and after. Count follow-up questions and missed tasks. If questions fall but omissions rise, restore the detail that people need.",
    steps: [
      {
        slug: "notes/wealth/decisions-shaped-by-incentives",
        task: "Choose a shared task, such as a shift change. Ask each person what they are trying to avoid. One may fear leaving work unfinished while the other fears being interrupted.",
        action: "Pick a handoff that failed twice",
      },
      {
        slug: "get-radicalized/subfolder/game-theory",
        task: "What happens if both people send an update, neither does, or only one does? Mark the case where each person reasonably expects the other to act.",
        action: "Write the four possibilities",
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
        task: "Give the incoming person authority to question missing details. Decide who takes over if nobody acknowledges the handoff by the agreed time.",
        action: "Agree on exceptions",
      },
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/principal-agent-problem-act-like-an-owner",
        task: "Have the incoming person run the next handoff and remove anything they never use. Keep what prevents a missed task.",
        action: "Let the next person improve it",
      },
    ],
  },
  {
    id: "lead",
    group: "Relationships and cooperation",
    title: "Get work moving when everyone waits for you",
    outcome: "Hand off one decision and see whether the next case gets resolved without you.",
    project:
      "Keep the handoff if routine cases move faster and quality holds. If a second queue appeared, address that constraint before handing off more decisions.",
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
        task: "Ask a teammate which decisions they believe the role permits. Compare that with the written responsibility and your own expectation. Resolve any conflict before handing off authority.",
        action: "Check the role boundary",
      },
      {
        slug: "carreer/business/management/how-to-conduct-meetings",
        task: "In a short meeting, show a past approval and a rejection. Ask the teammate to explain the difference. Write down the deciding fact.",
        action: "Use one real case to teach the decision",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "Ask what would make accepting the decision risky for them. If they fear being overruled later, agree in advance when you would intervene.",
        action: "Invite a concern before assigning the task",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "Try “You can approve copy edits this week. Bring changes to pricing or customer commitments to me.” Ask them to restate the boundary and agree on support.",
        action: "Give a clear mandate",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Have the teammate decide and communicate the result. Stay available for exceptions. Resist quietly making every decision a second time.",
        action: "Let the next routine case proceed",
      },
      {
        slug: "agency/initiative/the-cost-of-refusing-help",
        task: "Ask where the decision rule became unclear. Add one example or change the boundary. Check whether the new responsibility displaced other work.",
        action: "Review a difficult case together",
      },
      {
        slug: "notes/business/how-work-creates-value-for-others",
        task: "Compare delivery time and corrections across the next five requests with the original five. Ask whether the customer still had to repeat the request.",
        action: "Check the customer’s experience",
      },
    ],
  },
  {
    id: "money",
    group: "Work and resources",
    title: "Compare two offers with different pay structures",
    outcome:
      "See what each offer guarantees, what it costs you and what depends on a future event.",
    project:
      "Explain the guaranteed difference, the timing gap and what would have to happen for the other offer to catch up. If the answer depends on an unknown term, get it clarified before comparing totals.",
    steps: [
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/seek-wealth,-not-money-or-status",
        task: "Take two written offers or invent a pair. One pays 4,000 a month. Another pays 3,600 plus a possible annual bonus. Put recognition and job titles in a separate column.",
        action: "Separate the headline from the terms",
      },
      {
        slug: "notes/wealth/financial-room-to-choose",
        task: "Subtract the same recurring obligations from each guaranteed monthly amount on a consistent basis. Add commuting or equipment costs that differ. Flag any figure you cannot verify.",
        action: "Find the monthly difference",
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
        task: "If an offer mentions equity, list what is granted, when rights take effect and whether a sale is possible. Mark unknowns explicitly. Keep uncertain proceeds separate from money available today.",
        action: "Examine what ownership means",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "Identify what must happen before a bonus or ownership payment becomes possible. Draft one question that would clarify the biggest uncertainty and locate the answer in the written terms.",
        action: "Ask who controls the upside",
      },
    ],
  },
  {
    id: "offer",
    group: "Work and resources",
    title: "Test whether someone will use your idea",
    outcome: "Get a real customer decision before spending weeks building.",
    project:
      "Decide whether to repeat, change or drop the offer. A booking is evidence of interest. A customer using the result and returning gives you stronger evidence. Record which one you have.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Ask someone in the intended audience to walk you through the last time it happened. What did they do, how long did it take and what did it cost them?",
        action: "Find a recent example of the problem",
      },
      {
        slug: "education/gs4e/year-2/value-creation",
        task: "Turn their account into a promise they can judge. For example, “Give me last week’s public event listings and I’ll return a calendar with duplicates removed by Friday.”",
        action: "Offer one concrete improvement",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Use existing tools on a small agreed sample. Record your time and mistakes. Ask the person to use the result in the task they described.",
        action: "Deliver it by hand once",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "Who benefits, who approves the work and who pays? If they differ, find out what each person needs to see before a second trial.",
        action: "Find the actual buyer",
      },
      {
        slug: "education/gs4e/year-3/lean-pricing",
        task: "Describe one fixed scope, the delivery date and the price. Check what it costs you to deliver. Avoid offering an unlimited service to win a first yes.",
        action: "State a price and a boundary",
      },
      {
        slug: "carreer/business/sales/",
        task: "Invite the person to book a specific trial or decline. Give them time and a clear way out. Record what they actually agreed to do separately from compliments.",
        action: "Ask for the next commitment",
      },
      {
        slug: "carreer/business/sales/how-to-sell",
        task: "Ask which part failed to fit their situation. If the problem was already solved, find someone who still faces it. If delivery was too late, test a narrower promise.",
        action: "Investigate the refusal or delay",
      },
    ],
  },
  {
    id: "design",
    group: "Work and resources",
    title: "Fix the step where people get stuck",
    outcome: "Watch someone use a design, change one obstacle and test it again.",
    project:
      "Could the second person finish unaided and explain the result? If so, try one different case before rolling out the change. If the same pause returns, revisit the missing information.",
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
        task: "With permission, ask someone to try the task. Stay quiet until they finish or ask to stop. Mark the first pause, wrong turn or request for help.",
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
        action: "Check your interpretation",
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
    title: "Show work that helps someone hire or refer you",
    outcome: "Produce a short example that someone else can use and explain.",
    project:
      "After a week, look for one concrete use, question or referral. If nobody used it, check whether the intended audience saw it before making more material.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Find a question a colleague or customer has asked more than once. Write the question in their words and identify what they need to decide.",
        action: "Choose one reader with a live problem",
      },
      {
        slug: "education/gs4e/year-3/growth-hacking",
        task: "Decide what a useful reply would look like. A person trying your checklist or asking about a similar case tells you more than a view count.",
        action: "Choose a response that matters",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Take one problem you solved. Show the starting point, the decision and the outcome. Include a limitation so the reader knows when the example might fail.",
        action: "Choose a small, finished example",
      },
      {
        slug: "education/gs4e/year-1/effectuation",
        task: "Remove identifying details and private data. If the original work is confidential, build a fictional example and label it clearly.",
        action: "Use material you have permission to share",
      },
      {
        slug: "agency/initiative/working-with-what-you-have",
        task: "Turn the example into a one-page walkthrough, checklist or sample. Try the steps yourself from a blank starting point.",
        action: "Make a version someone can try",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Ask a willing reader to try it without your help. Note where they stopped and what they thought the example promised.",
        action: "Get one private reading first",
      },
      {
        slug: "this-is-how-you-win/writing",
        task: "Lead with who the example helps and what they can do with it. Replace one vague claim with a before-and-after detail the reader can verify.",
        action: "Rewrite the opening around the result",
      },
      {
        slug: "notes/business/how-visible-work-attracts-opportunities",
        task: "Choose one appropriate venue where the audience already asks this question. Share only if permitted. Include a sentence on when the example is useful.",
        action: "Put it where the question comes up",
      },
      {
        slug: "notes/business/how-introductions-build-trust",
        task: "Ask a reader who they would send it to and how they would describe it in a sentence. If they name the wrong problem, revise the opening.",
        action: "Test whether the work travels",
      },
    ],
  },
];
