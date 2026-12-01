// Site copy in one place, so wording is easy to review. English only (D8 A).
// Main message (Arel, 1 Dec 2026): we translate a client's simple words into a meaningful result.

export const translate = [
  { you: '"I want customers to order online."', we: 'We ask how orders happen today, and keep what already works.' },
  { you: '"I don\'t know what it is called."', we: 'You don\'t need to. We name the feature and show it on a screen.' },
  { you: '"Something feels slow, but I\'m not sure what."', we: 'We watch the daily work and find the step that costs the most time.' },
];

export const values = [
  { part: 'Husk', name: 'Honest', text: 'The outside shows what is inside. Clear price, clear limits.' },
  { part: 'Shell', name: 'Excellent', text: 'Strong work that protects your business.' },
  { part: 'Meat', name: 'Simple but detailed', text: 'Nothing extra. Every detail checked.' },
  { part: 'Water', name: 'Best result, less cost', text: 'Free tools first. You pay only when it helps.' },
];

export const steps = [
  { title: 'Listen', text: 'You tell us how you work, in your own words.' },
  { title: 'Translate', text: 'We turn it into a clear scope: screens, flow and price. You agree before we build.' },
  { title: 'Build in small steps', text: 'We test each step on real phones, so every detail works. You see the progress as it grows.' },
  { title: 'Hand over', text: 'You get a short guide, and you know how to run it.' },
];

// Every number here comes from the Yumora report "why we built it this way" (1 Dec 2026).
export const yumoraFacts = [
  { num: 'Rp 0', text: 'per month to run today' },
  { num: '17 → 4', text: 'server calls per invoice' },
  { num: '1×', text: 'data typed once, by the customer' },
  { num: '2', text: 'languages, Indonesian first' },
];
export const yumoraSource = "Source: Yumora project report, Dec 2026. Shown with the owner's permission.";
