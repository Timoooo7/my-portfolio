// FAKE sample data for the sandbox demo. No real Yumora customer, order or money is used (D7 B).
// Names are invented. Phone numbers use the 0000 block so they can never reach a real person.
// Menu names follow Yumora's public menu style; prices are examples only.

export const menu = [
  { id: 'donut-gula', name: 'Classic sugar donut', price: 8000 },
  { id: 'donut-choco', name: 'Chocolate glaze donut', price: 10000 },
  { id: 'bomb-custard', name: 'Custard filled bomboloni', price: 12000 },
  { id: 'bomb-matcha', name: 'Matcha filled bomboloni', price: 13000 },
];

export const customers = [
  { id: 'c1', name: 'Sari (sample)', wa: '0812-0000-0101', area: 'Pademangan', orders: 9, spent: 486000, favourite: 'Custard filled bomboloni', note: 'Likes less sugar. Pick-up after 4 PM.', last: '24 Nov' },
  { id: 'c2', name: 'Budi (sample)', wa: '0813-0000-0202', area: 'Kemayoran', orders: 4, spent: 212000, favourite: 'Chocolate glaze donut', note: '', last: '18 Nov' },
  { id: 'c3', name: 'Dewi (sample)', wa: '0857-0000-0303', area: 'Sunter', orders: 2, spent: 96000, favourite: 'Classic sugar donut', note: 'Office order, needs a receipt.', last: '9 Nov' },
  { id: 'c4', name: 'Rina (sample)', wa: '0821-0000-0404', area: 'Pademangan', orders: 1, spent: 52000, favourite: 'Matcha filled bomboloni', note: '', last: '2 Nov' },
];

// Order states in the same order as the real app: unconfirmed → waiting payment → paid → done.
export const orderStates = [
  { key: 'unconfirmed', label: 'New order', next: 'Send invoice', help: 'Agree the day and time in the chat, then send the invoice.' },
  { key: 'waiting_payment', label: 'Waiting for payment', next: 'Mark as paid', help: 'Check the transfer, then mark it as paid.' },
  { key: 'paid', label: 'Paid', next: 'Mark as done', help: 'Bake, hand over, then mark it as done.' },
  { key: 'done', label: 'Done', next: '', help: 'Receipt sent. Nothing left to do.' },
];

export const sampleOrder = {
  code: 'YM-DEMO-7Q',
  customer: customers[0],
  items: [{ ...menu[2], qty: 6 }, { ...menu[1], qty: 4 }],
  method: 'Pick-up',
};

// 8 weeks of invented totals, only to show how the chart reads.
export const weeks = [
  { label: '6 Oct', pickup: 11, delivery: 6, money: 742000 },
  { label: '13 Oct', pickup: 14, delivery: 5, money: 815000 },
  { label: '20 Oct', pickup: 9, delivery: 8, money: 731000 },
  { label: '27 Oct', pickup: 16, delivery: 7, money: 1004000 },
  { label: '3 Nov', pickup: 13, delivery: 9, money: 968000 },
  { label: '10 Nov', pickup: 18, delivery: 8, money: 1121000 },
  { label: '17 Nov', pickup: 15, delivery: 11, money: 1150000 },
  { label: '24 Nov', pickup: 19, delivery: 10, money: 1262000 },
];

export const bestSellers = [
  { name: 'Custard filled bomboloni', qty: 142 },
  { name: 'Chocolate glaze donut', qty: 118 },
  { name: 'Classic sugar donut', qty: 96 },
  { name: 'Matcha filled bomboloni', qty: 61 },
];

export const areas = [
  { name: 'Near Pademangan', orders: 31 },
  { name: 'Near Kemayoran', orders: 17 },
  { name: 'Near Sunter', orders: 12 },
];

export const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

// The WhatsApp text the customer sends. The order code links the chat to the saved order.
export function waMessage(cart, name) {
  const lines = cart.filter((i) => i.qty > 0).map((i) => `${i.qty}× ${i.name}`);
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
  return [`Hi Yumora, I am ${name || '…'}.`, 'I would like to order:', ...lines, `Total: ${rupiah(total)}`, 'Order code: YM-DEMO-7Q'].join('\n');
}
