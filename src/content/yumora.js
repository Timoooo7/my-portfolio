// Yumora case study: what the owner said, the need behind it, and the real screens.
// Screens are real app screenshots with fake sample data (from the Yumora presentation, 1 Dec 2026).
// Facts: Yumora report "why we built it this way" (1 Dec 2026).
const s = (f) => `/work/yumora/${f}.webp`;

export const chapters = [
  { said: '"Customers should order from a menu and send it on WhatsApp."',
    need: 'Ordering must be fast, with no account. The chat with the owner stays, because that is how the shop works.',
    result: 'A customer orders in under a minute. The WhatsApp message carries an order code, so staff never retype it.',
    shots: [
      { src: s('menu'), alt: 'Yumora menu with donut photos and add buttons', caption: 'Menu' },
      { src: s('cart'), alt: 'Cart with amounts and a note field per item', caption: 'Cart and customer details' },
      { src: s('whatsapp'), alt: 'The order as a WhatsApp message with an order code', caption: 'The message sent to WhatsApp' },
    ] },
  { said: '"Staff need to check orders, send invoices and confirm payment."',
    need: 'A helper must always know the next step, without training.',
    result: 'Each order shows one "next step" card with one main button. Rare actions sit further away.',
    shots: [ { src: s('order-next-step'), alt: 'Staff order page with a next step card', caption: 'One order, one next step' } ] },
  { said: '"I retype every order into an invoice."',
    need: 'Data should be typed once, by the customer, and flow into every document.',
    result: 'Invoice and receipt are made from the order in one tap. The number is made on the server, so two staff never get the same one.',
    shots: [
      { src: s('invoice'), alt: 'Yumora invoice image', caption: 'Invoice', wide: true },
      { src: s('receipt'), alt: 'Yumora receipt image with paid stamp', caption: 'Receipt', wide: true },
    ] },
  { said: '"I know my regulars by heart."',
    need: 'That stops working as the shop grows. The owner needs a memory that keeps customer data safe.',
    result: 'Each WhatsApp number becomes a customer with history and favourites. Data is erased after 2 years without orders (UU PDP, the Indonesian data law).',
    shots: [ { src: s('customer'), alt: 'Customer page with total spent, orders and favourites', caption: 'Customer history (sample data)' } ] },
  { said: '"How much should I bake tomorrow?"',
    need: 'Pre-order planning needs numbers by day and by product.',
    result: 'The staff home shows new orders, payments and next production. Trends are calculated from orders, never stored twice.',
    shots: [
      { src: s('staff-home'), alt: 'Staff home on desktop with order counts and charts', caption: 'Staff home', wide: true },
      { src: s('production'), alt: 'Production list per day and product', caption: 'Production plan', wide: true },
    ] },
];

export const decisions = [
  ['Google Sheets as the database', 'Free, and the owner can read the data', 'Not for many staff at once'],
  ['Customers do not sign in', 'Order in under a minute', 'Identity is the WhatsApp number'],
  ['Prices always from the server', 'A phone can never change a price', 'None'],
  ['Invoice number made on the server', 'Two staff never get the same number', 'Invoice waits about a second'],
  ['Privacy by design (UU PDP)', 'It is the law, and it builds trust', 'Some screens wait for the server'],
];
