// The Zomato case: every word on the page and every sample dish in the concept.
// The findings are from my 2023 deck: the brief, the three figures, Anuj, the 12 steps of
// his order, the four problems and their reach and impact, Quick Meals and Zomato Party.
// The deck's year is not on it, so the page does not state one.
// The restaurants and dishes in the concept are invented. Prices are made up too.
// How to write here: short sentences, plain words, first person. Say the thing once.

export const HEAD = {
  kicker: 'Zomato · my own concept',
  title: 'Improving food ordering',
  dek: 'You see what a meal costs only at the last step. I reworked Zomato to show it first.',
  walk: ['Walk through the case', 'With an app you can try'],
  deck: ['See the original deck', '11 slides, as I made them'],
  skip: 'Skip to solution',
};

export const BRIEF = {
  k: 'Brief', h: 'Make ordering better so Zomato earns more',
  p: ['Zomato can earn more from food orders in two ways. I looked for one fix for each.'],
  levers: [['Order more often', 'Frequency'], ['Spend more per order', 'Order value']],
  factsK: 'Zomato when I made this, from my deck',
  facts: [['80M', 'monthly users'], ['1.25M', 'orders a day'], ['55%', 'of India’s market']],
};

export const USER = {
  k: 'User', h: 'Meet Anuj',
  p: ['He’s 26 and works as a product manager in Bengaluru. He’s busy, so he orders in to save time.'],
  name: 'Anuj', meta: '26 · product manager',
  wantsK: 'What he wants',
  wants: [['Quick', 'Food that reaches him on time, at work or at home.'], ['Healthy', 'Meals he can trust, with the ingredients listed.'], ['Easy to pick', 'A short way from hungry to ordered.']],
};

export const TODAY = {
  k: 'Today', h: 'Ordering takes him 12 steps',
  p: ['He’s unsure from step 3 to step 7, while he’s choosing. He sees the full price at step 11.', 'To compare two meals he has to build two carts.'],
  hint: 'His mood, step by step',
  // mood: 2 happy, 1 flat, 0 unhappy. Read off the two journey maps in the deck.
  steps: [
    ['Opens the app', 2, ''], ['Picks how to browse', 1, 'Too many options.'], ['Looks for a restaurant', 0, 'Endless options. Confused.'],
    ['Reads a menu', 0, 'Which one is best?'], ['Checks prices', 0, 'Which one is best?'], ['Adds a dish', 0, 'Is this healthy?'],
    ['Adds another', 0, 'Is this healthy?'], ['Reviews the cart', 2, ''], ['Sees the Gold offer', 2, ''],
    ['Adds instructions', 2, ''], ['Looks for coupons, sees the bill', 0, 'Few offers.'], ['Pays', 2, 'When will it arrive?'],
  ],
  // the bill in the deck's own screenshots: two rolls
  billK: 'The same two rolls',
  bill: [['On the menu', '₹490'], ['At step 11', '₹537.50']],
  billP: 'Taxes and charges show up at the end.',
};

export const PICK = {
  k: 'Priorities', h: 'Four problems. I picked two.',
  p: ['I scored each problem on how many users it reaches and how much it hurts.'],
  cols: ['Reach', 'Impact', 'Score'],
  // reach and impact are the deck's. The score is reach times impact.
  list: [
    { t: 'He can’t compare final prices', r: 9, i: 9, fix: 'Quick Meals' },
    { t: 'A bigger order earns him nothing', r: 6, i: 9, fix: 'Zomato Party' },
    { t: 'Ordering again from the same place earns him nothing', r: 5, i: 7 },
    { t: 'Nobody wins back users who leave their cart', r: 6, i: 5 },
  ],
  left: 'The last two scored low, so I left them.',
};

export const CONCEPT = {
  k: 'Solution', h: 'Two fixes, one flow',
  badge: 'Working demo', nudge: 'This phone works. Tap it.',
  fixes: [
    ['Quick Meals', 'For ordering more often', 'A map of dishes near you. Each one shows its final price and how long it takes. Closer food comes faster, and Anuj is buying time.'],
    ['Zomato Party', 'For bigger orders', 'Cross ₹400 and you can add food from a second restaurant to the same order. One group, one payment.'],
  ],
  todoK: 'Try this',
  todo: ['Tap “Quick Meals”', 'Pick a dish on the map', 'Take the cart past ₹400', 'Add from a second restaurant', 'Pay once'],
  done: 'You placed one order from two restaurants.',
  own: 'This is my concept, not Zomato’s. The restaurants, dishes and prices are made up.',
  open: 'Open the app', label: 'Quick Meals concept. Not a Zomato product.',
  strip: 'Concept by Adhokshaj W. · not a Zomato product',
  coach: 'Tap here',
};

export const HARD = {
  k: 'Edge cases', h: 'When things go wrong', go: 'Show me',
  list: [
    { id: 'eta', t: 'The two restaurants take different times', p: 'He chooses. Each dish comes when it’s ready, or both come together.' },
    { id: 'off', t: 'One restaurant can’t take the order', p: 'The other order still goes through. He doesn’t pay for the food he can’t get.' },
    { id: 'under', t: 'He removes a dish and drops below ₹400', p: 'The app asks him to add a little more or drop the second restaurant.' },
  ],
  keep: 'One dish from one restaurant still works. Party is extra.',
};

export const METRICS = {
  k: 'Metrics', h: 'How I’d measure it',
  p: 'One month. Two numbers for each fix.',
  groups: [
    ['Quick Meals', [['Browse time per session', 'down', 'He should find food faster.'], ['Orders per user', 'up', 'Faster ordering should mean more of it.']]],
    ['Zomato Party', [['Share of high-value orders', 'up', 'More carts should cross ₹400.'], ['Two orders placed at once', 'down', 'Groups should stop splitting into two orders.']]],
  ],
  run: ['From your run', 'Place an order above and this fills in.'],
};

export const LIMITS = {
  k: 'Open questions', h: 'What I don’t know yet',
  list: [
    ['Healthy food', 'Anuj wants it and neither fix helps. I’d look at that next.'],
    ['Two pickups', 'An order from two restaurants needs two pickups. I haven’t worked out who pays for the second one.'],
    ['The scores', 'Reach and impact are my estimates. I’d check them against real data.'],
  ],
};

export const FOOT = { nextK: 'Next case study', back: 'Back to case studies' };

/* ================================================================== the concept's sample data
   Everything below is invented for the concept. */
export const PLACE = ['Home', 'Indiranagar, Bengaluru'];
export const PARTY_AT = 400;   // the deck's own threshold
// x, y: where the pin sits on the map, in percent. mins: delivery time. Prices are final.
// col: the two colours of the dish drawing.
export const RESTS = [
  { id: 'rr', name: 'Rolls by Rafiq', x: 62, y: 60, mins: 6, col: ['#f6c56b', '#b6532b'], dishes: [['rr1', 'Butter Chicken Roll', 245, 0], ['rr2', 'Paneer Tikka Roll', 199, 1], ['rr3', 'Masala Lemonade', 79, 1]] },
  { id: 'wk', name: 'Wok Thirteen', x: 26, y: 40, mins: 14, col: ['#f2a65a', '#7a3b1d'], dishes: [['wk1', 'Hakka Noodles', 229, 1], ['wk2', 'Chilli Chicken', 289, 0], ['wk3', 'Veg Momos', 149, 1]] },
  { id: 'dm', name: 'Dum & Co.', x: 70, y: 16, mins: 26, col: ['#e9b949', '#8a4a16'], dishes: [['dm1', 'Chicken Biryani', 360, 0], ['dm2', 'Veg Biryani', 289, 1], ['dm3', 'Raita', 59, 1]] },
  { id: 'gb', name: 'Green Bowl Kitchen', x: 34, y: 74, mins: 11, col: ['#b9dd7a', '#3f7a3a'], dishes: [['gb1', 'Paneer Rice Bowl', 289, 1], ['gb2', 'Grilled Chicken Salad', 319, 0], ['gb3', 'Cold Pressed Juice', 129, 1]] },
  { id: 'sy', name: 'Slice Yard', x: 82, y: 42, mins: 19, col: ['#f3d27a', '#c0392b'], dishes: [['sy1', 'Margherita Pizza', 329, 1], ['sy2', 'Garlic Bread', 149, 1], ['sy3', 'Pepperoni Pizza', 429, 0]] },
  { id: 'at', name: 'Amma’s Tiffin Room', x: 14, y: 20, mins: 9, col: ['#f1e2b0', '#b7791f'], dishes: [['at1', 'Masala Dosa', 149, 1], ['at2', 'Idli Vada', 119, 1], ['at3', 'Filter Coffee', 59, 1]] },
  { id: 'cg', name: 'Chaat Gali 7', x: 50, y: 88, mins: 12, col: ['#f5b971', '#a8431f'], dishes: [['cg1', 'Pav Bhaji', 179, 1], ['cg2', 'Dahi Puri', 129, 1], ['cg3', 'Vada Pav', 69, 1]] },
];
export const FILTERS = [['fast', 'Under 15 min'], ['cheap', 'Under ₹250'], ['veg', 'Veg']];
// in the same order as RESTS, so each label sits under that restaurant's dish
export const CATS = ['Rolls', 'Noodles', 'Biryani', 'Bowls', 'Pizza', 'Dosa', 'Chaat'];
// What the three "Show me" buttons set up: dish id and how many.
export const DEMO = {
  eta: { cart: { rr1: 1, rr2: 1, dm1: 1 } },
  off: { cart: { rr1: 2, dm1: 1 }, off: 'dm' },
  under: { cart: { rr1: 1, at1: 1 } },
};
