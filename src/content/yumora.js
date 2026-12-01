// The 5 demo parts and their WHY. Source: Yumora report "why we built it this way" (1 Dec 2026), sections 2 to 4.
export const parts = [
  { key: 'order', label: 'Order flow', screen: 'Menu → WhatsApp', tag: 'Asked by the client', title: 'Order, then send it on WhatsApp',
    why: 'Orders already happen in a chat with the owner. We kept the chat and added an order code, so staff never retype an order.',
    cost: 'One short extra line in the WhatsApp message.', who: 'Customer: orders in under a minute, with no account.' },
  { key: 'next', label: 'Next-step card', screen: 'Staff · one order', tag: 'Our idea', title: 'One main button per order',
    why: 'Many equal buttons hid the next step. Now each order shows only what to do next.',
    cost: 'Rare actions are one tap further away.', who: 'Admin helper: clear steps and fewer mistakes.' },
  { key: 'crm', label: 'CRM', screen: 'Staff · customers', tag: 'Our idea', title: 'Every number becomes a customer',
    why: 'The owner remembers regulars by heart. That stops working as the shop grows.',
    cost: 'It holds personal data, so it needs privacy rules and an automatic cleanup.', who: 'Owner: sees the history and favourite of each customer.' },
  { key: 'insights', label: 'Insights', screen: 'Staff · insights', tag: 'Our idea', title: 'Plan what to bake',
    why: 'Pre-order planning needs weekly orders, best sellers and delivery areas.',
    cost: 'No extra storage: it is calculated from orders and never saved. The map is rounded to about 1 km.', who: 'Owner: bakes the right amount and knows where to promote.' },
  { key: 'landing', label: 'Landing page', screen: 'Home', tag: 'Our idea', title: 'Tell the brand story first',
    why: 'A menu sells products. A first-time visitor also needs to trust a small home kitchen.',
    cost: 'One more page. The owner edits it in Settings, so no developer is needed.', who: 'New customer: trusts the shop before ordering.' },
];

export const decisions = [
  ['Google Sheets as the database', 'Free, and the owner can read the data', 'Not for many staff at once'],
  ['Customers do not sign in', 'Order in under a minute', 'Identity is the WhatsApp number'],
  ['Prices always from the server', 'A phone can never change a price', 'None'],
  ['Invoice number made on the server', 'Two staff never get the same number', 'Invoice waits about a second'],
  ['Privacy by design (UU PDP, Indonesian data law)', 'It is the law, and it builds trust', 'Some screens wait for the server'],
];
