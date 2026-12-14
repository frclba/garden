import type { StudyPath } from "./studyRouter";

// Each adjacent pair shares a hyperlink. Keep tasks in learning order, even when
// the network also offers a shortcut to the final article.
export const courses: StudyPath[] = [
  {
    id: "learn",
    group: "Learning and judgment",
    title: "Learn a difficult skill",
    outcome: "Build a practice routine that tells you whether you can use what you learned.",
    project:
      "After two days away, solve a fresh problem without notes. Explain the part that still needs practice.",
    steps: [
      {
        slug: "notes/learning/curiosity-and-learning",
        task: "What do you wish you could do unaided? Turn the obstacle into a question.",
      },
      {
        slug: "this-is-how-you-win/reading",
        task: "Read one passage that addresses the question. Close it and explain the idea in your own words.",
      },
      {
        slug: "notes/learning/evaluating-a-learning-method",
        task: "Compare your explanation with the passage. Which gap did your reading method conceal?",
      },
      {
        slug: "get-radicalized/subfolder/deliberate-practice",
        task: "Design a ten-minute drill for just that gap. Decide what a correct attempt looks like.",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Try the drill and record the difference between your prediction and the result.",
      },
      {
        slug: "this-is-how-you-win/kaizen",
        task: "Change one part of the drill. Keep the rest fixed so you can tell what helped.",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "Attach the next attempt to a familiar event in your day.",
      },
      {
        slug: "agency/practice/practicing-after-the-novelty-fades",
        task: "Choose a harder example that tests the same skill once the drill feels easy.",
      },
    ],
  },
  {
    id: "evidence",
    group: "Learning and judgment",
    title: "Test a claim",
    outcome: "Tell a convincing story apart from an explanation that can survive a test.",
    project:
      "Write a short verdict on the claim. Give the strongest objection and the observation that would reverse your verdict.",
    steps: [
      {
        slug: "get-radicalized/subfolder/critical-thinking",
        task: "Choose a claim you want to believe. Write down what the speaker wants you to conclude.",
      },
      {
        slug: "carreer/business/mindset/first-principles-thinking",
        task: "List what you could verify independently. Circle the assumptions left over.",
      },
      {
        slug: "this-is-how-you-win/logic",
        task: "Suppose the premises are true. Can you imagine a case where the conclusion is false?",
      },
      {
        slug: "notes/mind/mental-models",
        task: "Explain the same observation in two different ways.",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/good-explanations-are-hard-to-vary",
        task: "Which details would each explanation struggle to account for?",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/science-is-an-error-correcting-mechanism",
        task: "Design a test that could expose an error in your preferred explanation.",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/nullius-in-verba",
        task: "Remove the author’s name. Which parts of the argument still persuade you?",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/all-knowledge-is-conjectural",
        task: "State how confident you are now and what evidence you would look for next.",
      },
    ],
  },
  {
    id: "systems",
    group: "Learning and judgment",
    title: "Understand a recurring problem",
    outcome: "Trace a pattern from individual choices to the rules that keep reproducing it.",
    project:
      "Draw the loop from memory. Predict one side effect of your proposed change and decide how to detect it.",
    steps: [
      {
        slug: "agency/practice/changing-a-recurring-pattern",
        task: "Choose a problem that returned after a fix. List the last three times it happened.",
      },
      {
        slug: "get-radicalized/subfolder/systems-thinking",
        task: "Draw arrows between the actions and their consequences. Mark any delayed effects.",
      },
      {
        slug: "get-radicalized/subfolder/complex-systems",
        task: "Identify two participants who adapt to each other’s choices.",
      },
      {
        slug: "carreer/psychology/misc/emergence",
        task: "Explain how the larger pattern could arise even if nobody intended it.",
      },
      {
        slug: "get-radicalized/subfolder/leverage-points",
        task: "Find a rule or information gap that could change several decisions at once.",
      },
      {
        slug: "get-radicalized/subfolder/incentive-design",
        task: "Who benefits from keeping the current rule? What behavior does it reward?",
      },
      {
        slug: "get-radicalized/subfolder/meditations-on-moloch",
        task: "Explain why one participant might lose out by changing alone.",
      },
      {
        slug: "get-radicalized/subfolder/common-knowledge-game",
        task: "Propose a signal that would let everyone know the others are ready to change.",
      },
    ],
  },
  {
    id: "decide",
    group: "Learning and judgment",
    title: "Decide under uncertainty",
    outcome: "Turn an uncertain choice into a small experiment with a clear decision rule.",
    project:
      "Run a reversible test. Compare what happened with your prediction and decide whether to continue, revise, or stop.",
    steps: [
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Name the two commitments competing for the same resource.",
      },
      {
        slug: "agency/direction/keeping-options-open",
        task: "Which choice would be hardest to undo? What does waiting cost?",
      },
      {
        slug: "notes/wealth/experiments-with-limited-downside",
        task: "Define the smallest trial that would answer a real question. Set a limit on what it can cost.",
      },
      {
        slug: "notes/wealth/learning-from-shocks",
        task: "If the trial fails, what would you be able to do better the next time?",
      },
      {
        slug: "naval_s-mind/3.-the-beginning-of-infinity/science-is-an-error-correcting-mechanism",
        task: "Write one result that would count against your preferred explanation.",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Choose the observation you will use to decide what to change.",
      },
      {
        slug: "carreer/business/mindset/ooda",
        task: "Rehearse your next decision for two different possible outcomes.",
      },
    ],
  },
  {
    id: "agency",
    group: "Choices and habits",
    title: "Turn intention into action",
    outcome: "Work out why a project stalls and make a first attempt you can learn from.",
    project:
      "Produce a small piece of work. Compare the obstacle you expected with the one you actually met.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Recall the last time you postponed the project. What did you choose instead?",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Name the commitment that would need to give up time for this one.",
      },
      {
        slug: "agency/identity/hidden-goals-behind-behavior",
        task: "What might postponing protect? Check a practical explanation too.",
      },
      {
        slug: "agency/identity/identity-and-behavior",
        task: "Complete the sentence “Someone like me would struggle to…” What experience led you to believe it?",
      },
      {
        slug: "agency/identity/letting-go-of-an-old-identity",
        task: "Describe one exception to that story about yourself.",
      },
      {
        slug: "agency/initiative/questioning-unwritten-rules",
        task: "Which restriction is an agreement you could revisit? Whose consent still matters?",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Choose one step you have the authority to take today.",
      },
      {
        slug: "agency/initiative/working-with-what-you-have",
        task: "Make a rough version with the resources already available.",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "What did the attempt reveal that planning alone could not?",
      },
    ],
  },
  {
    id: "direction",
    group: "Choices and habits",
    title: "Choose what deserves your time",
    outcome: "Make a plan for an ordinary week that reflects what matters to you.",
    project:
      "Compare your plan with an actual week. Rewrite one commitment to account for a trade-off you missed.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/who-you-are",
        task: "Find two commitments that collided last week. Which one got the hour?",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Write the reason you would protect that choice or make a different one.",
      },
      {
        slug: "agency/direction/the-future-you-want-to-avoid",
        task: "Imagine repeating the week for a year. What would you regret?",
      },
      {
        slug: "fixing-my-life/self-authoring-program/",
        task: "Describe an ordinary day worth repeating in concrete detail.",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-do-you-want",
        task: "Give the first uninterrupted hour of that day a purpose.",
      },
      {
        slug: "agency/direction/a-one-page-life-plan",
        task: "Fit the commitment, its cost and a review date on one page.",
      },
      {
        slug: "agency/direction/the-limits-of-long-term-plans",
        task: "Name an assumption that could make this plan obsolete.",
      },
      {
        slug: "agency/direction/keeping-options-open",
        task: "Decide which option deserves to stay open and which you can let go.",
      },
    ],
  },
  {
    id: "attention",
    group: "Choices and habits",
    title: "Protect attention",
    outcome: "Design a day with fewer distractions and a way to check whether the work improved.",
    project:
      "Try the routine twice. Compare the work you finished and the interruptions you encountered.",
    steps: [
      {
        slug: "get-radicalized/subfolder/right-decisions",
        task: "List the small decisions that consume attention before you begin.",
      },
      {
        slug: "this-is-how-you-win/threads/boss-your-day",
        task: "Reserve one block for something that matters. What will wait?",
      },
      {
        slug: "agency/direction/choosing-a-direction",
        task: "Explain why this task deserves that block over its closest alternative.",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "Pick a reliable cue for starting the task.",
      },
      {
        slug: "agency/practice/routines-that-support-a-habit",
        task: "Remove one setup decision before your next session.",
      },
      {
        slug: "agency/practice/changing-a-recurring-pattern",
        task: "Trace the interruption that keeps coming back to the condition that invites it.",
      },
      {
        slug: "agency/practice/when-tracking-takes-over",
        task: "Drop one measure that distracts you from the work.",
      },
      {
        slug: "agency/practice/learning-from-feedback",
        task: "Compare a sample of work from before and after the change.",
      },
    ],
  },
  {
    id: "biohacking",
    group: "Choices and habits",
    title: "Biohacking for high performance",
    outcome:
      "Choose one skill, test a small change and decide whether the goal still deserves your effort.",
    project:
      "Keep a one-page record of two comparable attempts. Include the result, the cost, an alternative explanation and a decision to keep, revise or drop the change. Explain whose goal you served.",
    steps: [
      {
        slug: "notes/body/biohacking",
        task: "Pick one everyday ability you want to improve. Name one cost you refuse to pay for it.",
      },
      {
        slug: "notes/body/testing-one-change-at-a-time",
        task: "Choose one reversible change. Write down what result would persuade you to keep it.",
      },
      {
        slug: "notes/body/high-performance",
        task: "Define a good attempt, a repeatable standard and a sign that the cost is too high.",
      },
      {
        slug: "notes/body/performing-under-pressure",
        task: "Try the task with one realistic interruption. Where did your attention go?",
      },
      {
        slug: "notes/body/the-derose-method",
        task: "Recall how you moved from the last task into a conversation. What did the other person experience?",
      },
      {
        slug: "notes/body/breathing-and-attention",
        task: "Observe a few ordinary breaths or a steady sound. Separate one sensation from your interpretation.",
      },
      {
        slug: "notes/body/concentration-and-meditation",
        task: "Try narrow and open attention. Which helped you notice the moment your focus shifted?",
      },
      {
        slug: "notes/body/composure-in-conversation",
        task: "Check your understanding of a disagreement. Write down one detail the other person clarified.",
      },
      {
        slug: "get-radicalized/subfolder/discipline",
        task: "Choose a rule for the next attempt and a circumstance that would justify changing it.",
      },
      {
        slug: "notes/psychology/self-actualization",
        task: "Name the capacity you are developing. Would you want to use it without an audience?",
      },
      {
        slug: "notes/mind/reality-transurfing",
        task: "Describe a recent opportunity twice. Give Zeland’s interpretation, then an explanation based on observable actions.",
      },
      {
        slug: "notes/mind/goals-and-doors-in-transurfing",
        task: "List two routes to the same end. Identify a real constraint and one assumption you could test.",
      },
      {
        slug: "notes/psychology/choosing-a-capacity-to-develop",
        task: "Try the smallest useful version of the work. Compare your experience with what you imagined at the start.",
      },
    ],
  },
  {
    id: "pace",
    group: "Choices and habits",
    title: "Sustain effort without burning out",
    outcome: "Recognize when effort helps and when the routine itself needs to change.",
    project:
      "Plan a week with a stopping rule and a review date. Test the plan against a day when less time is available.",
    steps: [
      {
        slug: "notes/body/making-time-for-recovery",
        task: "Name a commitment that keeps displacing rest. Which boundary could you protect?",
      },
      {
        slug: "agency/practice/intense-focus-and-its-costs",
        task: "Recall when intense focus helped. What did it crowd out?",
      },
      {
        slug: "notes/business/when-long-hours-become-the-goal",
        task: "What result would matter even if nobody counted the hours?",
      },
      {
        slug: "agency/practice/working-through-discomfort",
        task: "Separate a difficult part of the skill from avoidable strain.",
      },
      {
        slug: "agency/practice/sustaining-a-practice",
        task: "Choose a version of the practice you can repeat on a busy day.",
      },
      {
        slug: "agency/practice/practicing-after-the-novelty-fades",
        task: "Find a detail worth improving after the task becomes familiar.",
      },
      {
        slug: "agency/practice/waiting-for-results",
        task: "Set a date to review progress and name an earlier signal that would justify stopping.",
      },
    ],
  },
  {
    id: "talk",
    group: "Relationships and cooperation",
    title: "Have a difficult conversation",
    outcome: "Turn an accusation into an observation, a question and a request.",
    project:
      "Rehearse both sides of the conversation. Respond to a refusal without turning your request into a demand.",
    steps: [
      {
        slug: "get-radicalized/subfolder/introspection",
        task: "What outcome are you hoping for? What are you afraid the other person will say?",
      },
      {
        slug: "get-radicalized/subfolder/observations",
        task: "Describe the incident in words both people could verify.",
      },
      {
        slug: "this-is-how-you-win/good-listening",
        task: "Write a question that could reveal a different interpretation.",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "Separate what happened from the meaning you gave it.",
      },
      {
        slug: "carreer/psychology/misc/feelings",
        task: "Name your feeling without making a claim about the other person’s motives.",
      },
      {
        slug: "carreer/psychology/misc/needs",
        task: "What need could be met in more than one way?",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "Ask for one observable action and leave room for a genuine no.",
      },
    ],
  },
  {
    id: "trust",
    group: "Relationships and cooperation",
    title: "Build trust through everyday choices",
    outcome: "Apply a personal principle when honesty and kindness pull in different directions.",
    project:
      "Describe a promise you kept or repaired. Explain what the other person could observe that made the repair credible.",
    steps: [
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/principles",
        task: "Pick a principle you want someone to be able to rely on.",
      },
      {
        slug: "fixing-my-life/7-virtues/prudence",
        task: "Think of a situation where following it literally could hurt someone.",
      },
      {
        slug: "fixing-my-life/self-authoring-program/the-meaning-of-life/virtues",
        task: "Which two qualities would help you handle the conflict?",
      },
      {
        slug: "fixing-my-life/7-virtues/kindness",
        task: "Choose a time and place that would make a hard message easier to hear.",
      },
      {
        slug: "fixing-my-life/7-virtues/honesty",
        task: "Say the important fact in one sentence without softening it away.",
      },
      {
        slug: "fixing-my-life/self-authoring-program/what-you-need-to-become",
        task: "Make a small promise with a clear way to tell whether you kept it.",
      },
      {
        slug: "agency/identity/identity-and-behavior",
        task: "What would keeping the promise repeatedly lead you to believe about yourself?",
      },
      {
        slug: "notes/psychology/emotional-distance-in-decisions",
        task: "Notice the urge to defend yourself. What question could you ask instead?",
      },
      {
        slug: "notes/virtue/love-in-everyday-actions",
        task: "Choose an act of care the other person has said they value.",
      },
      {
        slug: "notes/virtue/what-children-learn-from-attention",
        task: "What would a child watching this exchange learn about how people treat one another?",
      },
    ],
  },
  {
    id: "cooperate",
    group: "Relationships and cooperation",
    title: "Solve a coordination problem",
    outcome: "Explain why reasonable people get stuck and design an agreement they can trust.",
    project:
      "Draw the choices before and after your proposed agreement. Show why each participant would have a reason to keep it.",
    steps: [
      {
        slug: "notes/wealth/decisions-shaped-by-incentives",
        task: "Name a group decision that stalled. What does each participant stand to lose?",
      },
      {
        slug: "get-radicalized/subfolder/game-theory",
        task: "Predict each person’s choice if the other person cooperates and if they refuse.",
      },
      {
        slug: "get-radicalized/subfolder/common-knowledge-game",
        task: "What information would everyone need to know the others also have?",
      },
      {
        slug: "get-radicalized/subfolder/meditations-on-moloch",
        task: "Explain why the current outcome persists even if everyone dislikes it.",
      },
      {
        slug: "get-radicalized/subfolder/incentive-design",
        task: "Change one reward or cost. Predict the new behavior.",
      },
      {
        slug: "get-radicalized/subfolder/principal-agent-problem",
        task: "Who makes the decision and who bears its consequences?",
      },
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/principal-agent-problem-act-like-an-owner",
        task: "Propose a way to share responsibility. How might someone take advantage of the arrangement?",
      },
    ],
  },
  {
    id: "lead",
    group: "Relationships and cooperation",
    title: "Lead a team through a bottleneck",
    outcome: "Clarify who owns a decision, who needs help, and what good work looks like.",
    project:
      "Write a decision brief with an owner, a request, a deadline and a visible outcome. Ask a teammate to restate it.",
    steps: [
      {
        slug: "education/gs4e/year-2/art-of-leadership",
        task: "Name a result the team expects you to protect.",
      },
      {
        slug: "carreer/business/management/",
        task: "Identify a decision nobody clearly owns.",
      },
      {
        slug: "education/gs4e/year-4/hiring-and-firing",
        task: "Distinguish missing skills from unclear expectations in this situation.",
      },
      {
        slug: "carreer/business/management/how-to-conduct-meetings",
        task: "Set an agenda that ends with a decision someone can carry out.",
      },
      {
        slug: "carreer/psychology/misc/non-violent",
        task: "Rewrite one criticism as an observation and a need.",
      },
      {
        slug: "carreer/psychology/misc/requests",
        task: "Ask a specific person for a specific action. What could they negotiate?",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Identify what the owner can do without another meeting.",
      },
      {
        slug: "agency/initiative/the-cost-of-refusing-help",
        task: "Name a dependency the team should acknowledge early.",
      },
      {
        slug: "notes/business/how-work-creates-value-for-others",
        task: "Describe whose work will get easier if this change succeeds.",
      },
    ],
  },
  {
    id: "money",
    group: "Work and resources",
    title: "Understand money and ownership",
    outcome: "Connect personal choices to the way a business earns and retains value.",
    project:
      "Explain a fictional business to a friend. Distinguish income, expenses, ownership and the freedom each may or may not buy.",
    steps: [
      {
        slug: "naval_s-mind/1.-how-to-get-rich-(without-getting-lucky)/seek-wealth,-not-money-or-status",
        task: "Give different examples of wealth, spending power and status.",
      },
      {
        slug: "notes/wealth/financial-room-to-choose",
        task: "Compare two fictional households with equal income and different commitments. What choices differ?",
      },
      {
        slug: "this-is-how-you-win/investing",
        task: "Explain what someone gives up today in exchange for an uncertain future benefit.",
      },
      {
        slug: "this-is-how-you-win/basic-accounting",
        task: "Draw a simple balance sheet for a fictional shop. What does it own and owe?",
      },
      {
        slug: "education/gs4e/equity",
        task: "Explain who holds the remaining claim after obligations are accounted for.",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "Trace how one sale changes the shop’s costs and resources.",
      },
    ],
  },
  {
    id: "offer",
    group: "Work and resources",
    title: "Test a business idea",
    outcome: "Find out whether a real customer would pay for a specific outcome.",
    project:
      "Write a one-page offer. Include an observable result, a price and one response that would make you reconsider it.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Describe a recurring problem in a potential customer’s own words.",
      },
      {
        slug: "education/gs4e/year-2/value-creation",
        task: "What will that person be able to do afterwards?",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Design a small trial that delivers the result once.",
      },
      {
        slug: "education/gs4e/year-2/business-modeling",
        task: "List the work and costs that repeat with each customer.",
      },
      {
        slug: "education/gs4e/year-3/lean-pricing",
        task: "Decide what behavior would tell you whether the price is acceptable.",
      },
      {
        slug: "carreer/business/sales/",
        task: "Draft a conversation that lets someone decline honestly.",
      },
      {
        slug: "carreer/business/sales/how-to-sell",
        task: "Write the question you would ask after a refusal to understand the unmet need.",
      },
    ],
  },
  {
    id: "design",
    group: "Work and resources",
    title: "Design for a real user",
    outcome: "Follow a task from the user’s first need through a test of a rough solution.",
    project:
      "Observe someone trying the task with permission. Record one surprise, revise the design and test that part again.",
    steps: [
      {
        slug: "carreer/software-engineering/design/ux/design-thinking",
        task: "Describe the problem without naming a product or feature.",
      },
      {
        slug: "carreer/software-engineering/design/ux/ux-process",
        task: "Choose the riskiest assumption about the person doing the task.",
      },
      {
        slug: "carreer/software-engineering/design/ux/customer-journey-mapping",
        task: "Sketch each step from the first need to a finished result.",
      },
      {
        slug: "carreer/software-engineering/design/ux/experience-mapping",
        task: "What happens just before and after the part your product handles?",
      },
      {
        slug: "carreer/software-engineering/design/ux/empathy-map",
        task: "Separate what you observed from what you guessed about the person.",
      },
      {
        slug: "carreer/software-engineering/design/ux/usability-test",
        task: "Write a task that gives the participant a goal without revealing the steps.",
      },
    ],
  },
  {
    id: "publish",
    group: "Work and resources",
    title: "Make useful work visible",
    outcome: "Turn a rough idea into something people can try, describe and share.",
    project:
      "Publish or privately share a small example with a willing reader. Use their response to improve the next version.",
    steps: [
      {
        slug: "carreer/marketing/",
        task: "Name a group with a problem you have seen firsthand.",
      },
      {
        slug: "education/gs4e/year-3/growth-hacking",
        task: "Pick a response that would signal real interest.",
      },
      {
        slug: "carreer/business/r-and-d/lean-startup",
        task: "Choose the smallest demonstration that could elicit that response.",
      },
      {
        slug: "education/gs4e/year-1/effectuation",
        task: "Who do you know and what can you already do that makes a trial possible?",
      },
      {
        slug: "agency/initiative/working-with-what-you-have",
        task: "Make a first version with one tool you already use.",
      },
      {
        slug: "agency/initiative/taking-initiative",
        task: "Check whose permission is needed before sharing it.",
      },
      {
        slug: "this-is-how-you-win/writing",
        task: "Explain the demonstration in a paragraph for the intended reader.",
      },
      {
        slug: "notes/business/how-visible-work-attracts-opportunities",
        task: "Where would the person who needs this example look for it?",
      },
      {
        slug: "notes/business/how-introductions-build-trust",
        task: "Describe a useful introduction and how you would check both people welcome it.",
      },
    ],
  },
];
