---
tags:
  - area/tech
  - context/design
---
[[Software & Technology]] | [[Design]]

**A stranger gives you three seconds, one thumb and half an eye. Answer three things before he scrolls: what is this, is it for me, what do I press.**

## The numbers

Memorize these and you beat most sites on the internet.

| | Hit this |
| --- | --- |
| Body text | 16 px or more, line height about 1.5 |
| Line length | 45 to 75 characters |
| Contrast | 4.5 to 1 for text, 3 to 1 for big headings |
| Touch target | 44 px |
| Main content visible | Under 2.5 seconds |
| Reaction to a tap | Under 200 ms |
| Things jumping while it loads | CLS under 0.1 |
| Fonts | Two at most. One is braver |
| Colors | One background, one ink, one accent. The accent is only for things you can press |

## A page that already looks good

```css
:root { --ink: #1a1a1a; --paper: #fdfcf9; --accent: #b3401f; }

body {
  font: 1.125rem/1.6 system-ui, sans-serif;
  color: var(--ink); background: var(--paper);
  max-width: 65ch; margin: 0 auto; padding: 2rem 1rem;
}
h1  { font-size: clamp(2rem, 6vw, 3.5rem); line-height: 1.1; }
h2  { margin-top: 3rem; }            /* more space above than below */
img { max-width: 100%; height: auto; }
a, button { color: var(--accent); }
```

Fifteen lines. `65ch` does more for your reader than any animation.

## The five laws

1. **Size is a shout.** One shout per screen. Squint until it blurs. What you still see is what the page says.
2. **Closeness is meaning.** Things near each other belong together. That comes from [[Gestalt principles]]. Most ugly pages have equal gaps everywhere.
3. **Big and near is easy.** Fitts's law. The main button sits where the thumb rests, at the bottom.
4. **Fewer choices, faster choice.** Hick's law. One page, one action.
5. **People expect what they know.** Users spend most of their time on other sites, says Jakob Nielsen. The cart goes top right. Be original in the message.

## The first screen

* **Headline:** what they get, in their words. "Get your invoices paid in 3 days."
* **One line under it:** how, and for whom.
* **One button** with a verb. "Send my first invoice" beats "Submit".
* **One proof:** a number, a face with a name, a logo they know.

Write the [[Copy]] first, in plain text. If it doesn't sell in a text file, color won't save it.

## The 300 million dollar button

Jared Spool tells the story of a big online shop. Buyers had to press **Register** before they could pay, and people hated it. The team changed the button to **Continue** and added one line saying an account wasn't needed. Purchases went up 45%. The extra sales in the first year were about 300 million dollars. One button.

## The ten-minute check

1. Open it on an old phone, outside, in the sun.
2. Use only the keyboard. Can you reach everything, and see where you are?
3. Zoom to 200%.
4. Show it to someone for five seconds and take it away. "What do they sell?"
5. Run Lighthouse. Fix the biggest image first, it's nearly always that.

## Delete on sight

* Sliders. Nobody waits for slide three
* Grey text on a grey background
* A popup before the first sentence
* Text inside images
* Asking for a phone number you'll never call

---
Related: [[Coding]], [[Usability test]], [[How to Design Interactions]], [[UX Process]], [[Aesthetics]], [[Branding]], [[THE MAGICAL NUMBER SEVEN]]
