// The BookMyShow case: every word on the page and every sample event in the concept.
// The findings are from my 2023 deck: the six reasons and their weights, Anant, the six
// steps of the journey, the banner with 230 events. Nothing is added to them.
// The events in the concept are invented, and so are their venues.
// How to write here: short sentences, plain words, first person. Say the thing once.

export const HEAD = {
  kicker: 'BookMyShow · my own concept, 2023',
  title: 'The weekend conundrum',
  dek: 'People want to go out on weekends and can’t pick what to do. I reworked BookMyShow to help them plan.',
  walk: ['Walk through the case', 'With an app you can try'],
  deck: ['See the 2023 deck', '11 slides, as I made them'],
  skip: 'Skip to solution',
};

export const PROBLEM = {
  k: 'Problem', big: ['51', 'hours'], h: 'That’s your weekend',
  p: ['Friday 6pm to Sunday 9pm. About 30% of your week.', 'People told me they want to use it well and don’t know how.'],
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  quote: '“Yaar, kal fir Monday hai.”', quoteBy: 'I heard this a lot about Sunday evenings.',
  aim: 'BookMyShow says it wants to be the one-stop shop for going out. I held it to that.',
};

export const USER = {
  k: 'User', h: 'Meet Anant',
  p: ['He’s 24 and works as a data scientist. He has the money to go out and he wants to.', 'His problem is choice. He likes too many things and can’t rank them.'],
  note: 'Anant is a mix of the people I interviewed.',
  name: 'Anant', meta: '24 · data scientist', ask: 'Saturday evening?',
  // each interest, and the poster style it borrows from the concept
  likes: [['Stand-up', 'comedy'], ['Concerts', 'music'], ['Photography', 'photo'], ['Fitness', 'fitness'], ['Travel', 'outdoors'], ['Reading', 'books'], ['Courses', 'learn'], ['Dog meetups', 'dogs']],
};

export const CAUSES = {
  k: 'Why', h: 'Why people don’t plan',
  p: ['I asked people what stops them. I heard six reasons and gave each a weight. The weights are my estimate.'],
  hint: 'Tap a reason.',
  list: [
    { id: 'aware', w: 40, t: 'Don’t know what’s on', p: 'He doesn’t know what’s happening around him, so he misses things he’d have liked.', fix: true },
    { id: 'passive', w: 30, t: 'Don’t plan ahead', p: 'He goes with the flow and ends up in whatever his friends planned.', fix: true },
    { id: 'company', w: 10, t: 'No one to go with', p: 'His friends are busy or not interested.' },
    { id: 'gonogo', w: 10, t: 'Not sure it’s worth it', p: 'He can’t tell if he’ll enjoy something new, so he drops it.' },
    { id: 'how', w: 5, t: 'Don’t know how to start', p: 'He wants to try something new and has no one to show him.' },
    { id: 'commit', w: 5, t: 'Weekend already taken', p: 'Chores and family plans fill the days he left open.' },
  ],
  groups: ['I worked on these', 'I left these'],
  call: 'The first two add up to 70%. Both are discovery problems, and BookMyShow can fix those inside its own app.',
  aside: 'I left the other four. Finding company needs a social network. The rest are small.',
};

export const TODAY = {
  k: 'Today', h: 'What the app does today',
  p: ['Anant opens BookMyShow to plan his weekend. Six steps later he has one ticket and no plan.'],
  hint: 'His mood, step by step',
  // mood: 2 happy, 1 flat, 0 low, -1 worn out. Read off the journey map in the deck.
  stages: [
    { t: 'Opens the app', says: 'Let me plan this weekend.', mood: 2 },
    { t: 'Scrolls the home page', says: 'Too many options.', mood: 1 },
    { t: 'Finds the weekend banner', says: 'A section for the weekend. Good.', mood: 2 },
    { t: 'Opens it', says: 'I wanted to plan the whole weekend.', mood: 1 },
    { t: 'Reads about one show', says: 'I’ll book this and look for more later.', mood: 0 },
    { t: 'Pays', says: 'I don’t feel like I planned anything.', mood: -1 },
  ],
  line: '“BookMyShow helps me book, not plan.”',
  fail: 'The weekend banner opened one list of 230 events when I checked. Nothing in it helps him narrow down.',
  wallK: '230 events, one list',
};

export const CONCEPT = {
  k: 'Solution', h: 'Plan first, pay once',
  p: ['I kept the weekend banner and changed what it opens. It’s now a planner.'],
  badge: 'Working demo', nudge: 'This phone works. Tap it.',
  todoK: 'Try this',
  todo: ['Tap “Plan your weekend”', 'Add an event to a slot', 'Add a second event', 'Book the weekend'],
  done: 'You planned a weekend.',
  changesK: 'What I changed',
  changes: [
    ['Days and time slots', '“What do you like?” is hard to answer. “What goes in Saturday evening?” is easy.'],
    ['Add to plan', 'Picking one event no longer ends the visit. The next slot is waiting.'],
    ['One payment', 'He sees the total for the weekend and pays once.'],
  ],
  bet: ['Why BookMyShow should want this', 'More tickets in each checkout. That’s my bet.'],
  own: 'This is my concept, not BookMyShow’s. The events are made up.',
  open: 'Open the app', label: 'Weekend planner concept. Not a BookMyShow product.',
  strip: 'Concept by Adhokshaj W. · not a BookMyShow product',
  coach: 'Tap here',
};

export const HARD = {
  k: 'Edge cases', h: 'When things go wrong', go: 'Show me',
  list: [
    { id: 'sold', t: 'A show sells out before he pays', p: 'He keeps the rest of the plan. He can swap the show or pay without it.' },
    { id: 'clash', t: 'Two events overlap', p: 'The app warns him and offers another showtime.' },
    { id: 'cancel', t: 'He cancels one ticket', p: 'He gets that money back. The other tickets stay.' },
  ],
  keep: 'He can still book a single ticket the old way.',
};

export const METRICS = {
  k: 'Metrics', h: 'How I’d measure it',
  list: [
    { t: 'Plans finished', f: ['plans paid', 'plans started'], p: 'Shows if people finish planning.' },
    { t: 'Events per plan', f: ['events booked', 'plans paid'], p: 'The main one. If it stays at 1, I only made checkout slower.', run: true },
    { t: 'Repeat use', f: ['people who plan again', 'people who planned once'], p: 'Shows if the planned weekend was a good one.' },
    { t: 'Single tickets', f: ['single tickets booked', 'events opened'], p: 'Must not drop. The planner shouldn’t cost bookings.' },
  ],
  run: ['From your run', 'events in one payment', 'Plan a weekend above and this fills in.'],
};

export const LIMITS = {
  k: 'Open questions', h: 'What I don’t know yet',
  list: [
    ['Few interviews', 'I spoke to a handful of people. I’d test the weights with more.'],
    ['Travel time', 'The app catches time clashes. It doesn’t know how far apart two venues are.'],
    ['Company', 'It doesn’t help someone with no one to go with. I’d try sharing a plan with friends next.'],
  ],
};

export const FOOT = { nextK: 'Next case study', back: 'Back to case studies' };

/* ================================================================== the concept's sample data
   Everything below is invented for the concept. */
export const CITY = 'Bengaluru';
export const DAYS = [
  { id: 'fri', name: 'Friday', short: 'Fri', slots: ['e'] },
  { id: 'sat', name: 'Saturday', short: 'Sat', slots: ['m', 'a', 'e'] },
  { id: 'sun', name: 'Sunday', short: 'Sun', slots: ['m', 'a', 'e'] },
];
export const SLOTS = { m: 'morning', a: 'afternoon', e: 'evening' };
export const CHIPS = [
  ['comedy', 'Comedy'], ['music', 'Live music'], ['art', 'Art'], ['outdoors', 'Outdoors'], ['fitness', 'Fitness'],
  ['learn', 'Learn something'], ['food', 'Food'], ['photo', 'Photography'], ['books', 'Books'], ['dogs', 'Dogs'],
];
export const CATS = {
  comedy: ['Comedy', '#2a1b4d', '#ffb648'], music: ['Live music', '#0d2f4f', '#5fd3ff'], art: ['Art', '#3d1230', '#ff7aa8'],
  outdoors: ['Outdoors', '#123a2c', '#b7f07a'], fitness: ['Fitness', '#40210f', '#ff9a5c'], learn: ['Workshop', '#1d2a57', '#9db4ff'],
  food: ['Food', '#4a1f14', '#ffd27a'], photo: ['Photography', '#1f2326', '#e9e4d6'], books: ['Books', '#2f2a12', '#f2d96b'],
  dogs: ['Pets', '#113640', '#7fe6d4'], film: ['Film', '#2b1020', '#f59bd0'], theatre: ['Theatre', '#3b0f15', '#ff8f7a'],
  dance: ['Dance', '#35103f', '#e6a0ff'], games: ['Games', '#11313a', '#ffd95c'],
};
// t: showtimes as [start, end] in minutes from midnight. The first is the default.
const h = (a, b = 0) => a * 60 + b;
export const EVENTS = [
  // Friday evening
  { id: 'f1', d: 'fri', s: 'e', cat: 'comedy', tags: ['comedy'], name: 'Open Mic Friday', venue: 'The Back Room', area: 'Indiranagar', price: 399, t: [[h(20), h(21, 30)]], info: ['90 min', 'English, Hindi', '16+'], about: 'Ten new comics get five minutes each. Some of it lands, and that is the fun of it.' },
  { id: 'f2', d: 'fri', s: 'e', cat: 'music', tags: ['music'], name: 'Three Bands, One Night', venue: 'Low Ceiling', area: 'Koramangala', price: 799, t: [[h(19, 30), h(22, 30)]], info: ['3 hrs', 'Standing', '18+'], about: 'Three independent bands from the city play short sets back to back.' },
  { id: 'f3', d: 'fri', s: 'e', cat: 'food', tags: ['food'], name: 'Night Market Food Walk', venue: 'Starts at the clock tower', area: 'Shivajinagar', price: 600, t: [[h(19), h(21)]], info: ['2 hrs', 'Walking', 'All ages'], about: 'Eight stops with small plates, led by a guide who knows the stall owners.' },
  { id: 'f4', d: 'fri', s: 'e', cat: 'film', tags: ['art'], name: 'Short Films Under the Sky', venue: 'Terrace Nine', area: 'JP Nagar', price: 300, t: [[h(20, 30), h(22)]], info: ['90 min', 'Subtitled', '13+'], about: 'Six short films by local makers on a rooftop screen. Bring a jacket.' },
  { id: 'f5', d: 'fri', s: 'e', cat: 'games', tags: [], name: 'Friday Quiz Night', venue: 'Corner Table', area: 'HSR Layout', price: 250, t: [[h(19, 30), h(21, 30)]], info: ['2 hrs', 'Teams of four', '18+'], about: 'Six rounds of general knowledge. Come alone and you are put in a team.' },
  // Saturday morning
  { id: 'a1', d: 'sat', s: 'm', cat: 'outdoors', tags: ['outdoors', 'fitness'], name: 'Sunrise Trek to the Ridge', venue: 'Pickup from the metro', area: 'Hebbal', price: 1200, t: [[h(5), h(11)]], info: ['6 hrs', 'Easy to moderate', '12+'], about: 'A short climb timed for sunrise, with breakfast at the top and transport both ways.' },
  { id: 'a2', d: 'sat', s: 'm', cat: 'photo', tags: ['photo', 'learn'], name: 'Street Photography Walk', venue: 'Starts at the flower market', area: 'KR Market', price: 700, t: [[h(7), h(9, 30)]], info: ['2.5 hrs', 'Any camera', 'All ages'], about: 'A working photographer walks ten people through the market and shows how to frame a crowd.' },
  { id: 'a3', d: 'sat', s: 'm', cat: 'dogs', tags: ['dogs', 'outdoors'], name: 'Dog Meetup in the Park', venue: 'East lawn', area: 'Cubbon Park', price: 250, t: [[h(8), h(10)]], info: ['2 hrs', 'Dogs optional', 'All ages'], about: 'Forty dogs and the people who follow them around. You can come without one.' },
  { id: 'a4', d: 'sat', s: 'm', cat: 'learn', tags: ['learn', 'art'], name: 'Pottery Wheel for Beginners', venue: 'Clay Shed', area: 'Whitefield', price: 1500, t: [[h(10), h(12)]], info: ['2 hrs', '8 seats', '14+'], about: 'You throw two pieces on the wheel. They are fired and ready to collect in a week.' },
  { id: 'a5', d: 'sat', s: 'm', cat: 'fitness', tags: ['fitness'], name: 'Saturday 5K', venue: 'Lake gate', area: 'Ulsoor', price: 199, t: [[h(6, 30), h(7, 30)]], info: ['1 hr', 'Timed', 'All ages'], about: 'A timed five kilometres around the lake, with coffee afterwards.' },
  // Saturday afternoon
  { id: 'b1', d: 'sat', s: 'a', cat: 'art', tags: ['art'], name: 'Rooms of Light', venue: 'Hall B', area: 'Whitefield', price: 1100, t: [[h(13), h(14)], [h(15), h(16)]], info: ['1 hr', 'Timed entry', 'All ages'], about: 'Six rooms of projected colour that you walk through at your own pace.' },
  { id: 'b2', d: 'sat', s: 'a', cat: 'learn', tags: ['learn', 'food'], name: 'Coffee Brewing Class', venue: 'Roast House', area: 'Indiranagar', price: 900, t: [[h(14), h(15, 30)]], info: ['90 min', '10 seats', '16+'], about: 'Three ways to brew, tasted side by side. You take a bag of beans home.' },
  { id: 'b3', d: 'sat', s: 'a', cat: 'games', tags: [], name: 'Board Game Afternoon', venue: 'Corner Table', area: 'HSR Layout', price: 300, t: [[h(15), h(17, 30)]], info: ['2.5 hrs', 'Drop in', 'All ages'], about: 'Two hundred games on the shelf and a host who teaches the rules.' },
  { id: 'b4', d: 'sat', s: 'a', cat: 'music', tags: ['music', 'learn'], name: 'Guitar Basics, Session One', venue: 'Six Strings Studio', area: 'Koramangala', price: 800, t: [[h(13), h(14, 30)]], info: ['90 min', 'Guitars provided', '12+'], about: 'Four chords and one song by the end. You need no experience.' },
  { id: 'b5', d: 'sat', s: 'a', cat: 'books', tags: ['books'], name: 'Second-hand Book Fair', venue: 'Town Hall annexe', area: 'Basavanagudi', price: 100, t: [[h(12), h(17)]], info: ['Open entry', '30 stalls', 'All ages'], about: 'Thirty stalls of used books, priced to move. Entry is for the whole afternoon.' },
  // Saturday evening
  { id: 'c1', d: 'sat', s: 'e', cat: 'comedy', tags: ['comedy'], name: 'New Hour, Trial Show', venue: 'The Back Room', area: 'Indiranagar', price: 800, t: [[h(19), h(20, 30)], [h(21, 30), h(23)]], info: ['90 min', 'English', '18+'], about: 'A touring comic tests a new hour before taking it on the road.' },
  { id: 'c2', d: 'sat', s: 'e', cat: 'music', tags: ['music'], name: 'Carnatic Meets Jazz', venue: 'Chamber Hall', area: 'Malleshwaram', price: 1000, t: [[h(19, 30), h(21, 30)]], info: ['2 hrs', 'Seated', 'All ages'], about: 'A violinist and a jazz trio trade ragas and standards for two hours.' },
  { id: 'c3', d: 'sat', s: 'e', cat: 'outdoors', tags: ['outdoors', 'fitness'], name: 'Sunset Kayaking', venue: 'Boat jetty', area: 'Hesaraghatta', price: 900, t: [[h(17), h(18, 30)], [h(17, 45), h(19, 15)]], info: ['90 min', 'Life jackets provided', '12+'], about: 'A guided paddle across the lake as the light goes.' },
  { id: 'c4', d: 'sat', s: 'e', cat: 'food', tags: ['food'], name: 'Supper Club: Coastal Table', venue: 'A home kitchen', area: 'Cooke Town', price: 1800, t: [[h(20), h(22, 30)]], info: ['2.5 hrs', '12 seats', '18+'], about: 'Seven courses from the west coast, cooked by a home chef for one long table.' },
  { id: 'c5', d: 'sat', s: 'e', cat: 'dance', tags: ['music', 'fitness'], name: 'Salsa Social', venue: 'Studio Floor', area: 'Koramangala', price: 400, t: [[h(20), h(22)]], info: ['2 hrs', 'Beginners welcome', '18+'], about: 'A half-hour lesson, then the floor is open. Nobody minds if you are new.' },
  // Sunday morning
  { id: 'd1', d: 'sun', s: 'm', cat: 'fitness', tags: ['fitness', 'outdoors'], name: 'Cycling Loop, 30 km', venue: 'Starts at the stadium', area: 'Kanteerava', price: 350, t: [[h(6), h(8, 30)]], info: ['2.5 hrs', 'Cycle hire extra', '14+'], about: 'A marshalled ride through empty Sunday roads, with one chai stop.' },
  { id: 'd2', d: 'sun', s: 'm', cat: 'outdoors', tags: ['outdoors', 'photo'], name: 'Bird Walk at the Lake', venue: 'North bund', area: 'Hebbal', price: 300, t: [[h(6, 30), h(8, 30)]], info: ['2 hrs', 'Binoculars shared', 'All ages'], about: 'A naturalist points out what is on the water. On a good day you see around forty species.' },
  { id: 'd3', d: 'sun', s: 'm', cat: 'food', tags: ['food'], name: 'Farmers’ Market Breakfast', venue: 'School grounds', area: 'Jayanagar', price: 250, t: [[h(8), h(11)]], info: ['Open entry', 'Breakfast included', 'All ages'], about: 'Growers sell direct, and the entry ticket covers a plate of breakfast.' },
  { id: 'd4', d: 'sun', s: 'm', cat: 'art', tags: ['art', 'learn'], name: 'Sketching the Old Town', venue: 'Starts at the fort gate', area: 'Chickpet', price: 600, t: [[h(9), h(11, 30)]], info: ['2.5 hrs', 'Materials included', '12+'], about: 'An illustrator leads a slow walk with three stops to sit and draw.' },
  { id: 'd5', d: 'sun', s: 'm', cat: 'fitness', tags: ['fitness'], name: 'Yoga in the Park', venue: 'Bandstand', area: 'Cubbon Park', price: 200, t: [[h(7), h(8)]], info: ['1 hr', 'Bring a mat', 'All ages'], about: 'An hour on the grass with a teacher who keeps it simple.' },
  // Sunday afternoon
  { id: 'e1', d: 'sun', s: 'a', cat: 'books', tags: ['books'], name: 'Book Swap and Reading Circle', venue: 'The Lending Room', area: 'Indiranagar', price: 150, t: [[h(15), h(17)]], info: ['2 hrs', 'Bring one book', 'All ages'], about: 'Bring a book you finished and leave with one you haven’t read.' },
  { id: 'e2', d: 'sun', s: 'a', cat: 'photo', tags: ['photo', 'learn'], name: 'Photo Editing Workshop', venue: 'Darkroom Two', area: 'Koramangala', price: 1200, t: [[h(13), h(16)]], info: ['3 hrs', 'Laptop needed', '16+'], about: 'Bring twenty of your own photos and learn to edit them properly.' },
  { id: 'e3', d: 'sun', s: 'a', cat: 'fitness', tags: ['fitness'], name: 'Bouldering Taster', venue: 'The Wall', area: 'HSR Layout', price: 700, t: [[h(14), h(15, 30)], [h(16), h(17, 30)]], info: ['90 min', 'Shoes included', '12+'], about: 'An instructor gets you up a low wall above a soft floor. You will be sore on Monday.' },
  { id: 'e4', d: 'sun', s: 'a', cat: 'dogs', tags: ['dogs'], name: 'Pet Adoption Fair', venue: 'Community hall', area: 'Jayanagar', price: 0, t: [[h(12), h(16)]], info: ['Open entry', 'Shelters attending', 'All ages'], about: 'Five shelters bring dogs and cats who need homes. Entry is free with a ticket.' },
  { id: 'e5', d: 'sun', s: 'a', cat: 'film', tags: ['art'], name: 'Documentary Matinee', venue: 'Screen Room', area: 'Malleshwaram', price: 250, t: [[h(14, 30), h(16, 15)]], info: ['105 min', 'Subtitled', '13+'], about: 'A feature documentary about the city’s lakes, with the director taking questions after.' },
  // Sunday evening, done by 9pm
  { id: 'g1', d: 'sun', s: 'e', cat: 'music', tags: ['music'], name: 'Sunday Sundowner Set', venue: 'Terrace Nine', area: 'JP Nagar', price: 600, t: [[h(17, 30), h(19, 30)]], info: ['2 hrs', 'Acoustic', 'All ages'], about: 'Two singer-songwriters play as the sun goes down. You are home in time for Monday.' },
  { id: 'g2', d: 'sun', s: 'e', cat: 'comedy', tags: ['comedy'], name: 'Clean Comedy Hour', venue: 'The Back Room', area: 'Indiranagar', price: 499, t: [[h(18), h(19)]], info: ['1 hr', 'English', 'All ages'], about: 'Four comics keep it clean and finish early.' },
  { id: 'g3', d: 'sun', s: 'e', cat: 'theatre', tags: ['art'], name: 'Two Chairs, a Play', venue: 'Black Box', area: 'Jayanagar', price: 500, t: [[h(18, 30), h(20)]], info: ['90 min', 'Kannada and English', '13+'], about: 'Two actors and two chairs. A father and daughter argue about selling the family house.' },
  { id: 'g4', d: 'sun', s: 'e', cat: 'learn', tags: ['learn', 'outdoors'], name: 'Stargazing on the Terrace', venue: 'Science centre roof', area: 'Basavanagudi', price: 500, t: [[h(19), h(20, 30)]], info: ['90 min', 'Telescopes provided', 'All ages'], about: 'Three telescopes and an astronomer who tells you what you are looking at.' },
];
// The made-up cards under "Recommended" on the concept's home screen.
export const HOME_ROW = ['c2', 'b1', 'f2', 'd3'];
// What the three "Show me" buttons set up.
export const DEMO = {
  sold: { plan: { 'fri-e': ['f1', 0, 1], 'sat-m': ['a2', 0, 1], 'sat-e': ['c2', 0, 2] }, gone: 'sat-e' },
  clash: { plan: { 'sat-a': ['b3', 0, 1] }, open: 'c3' },
  cancel: { plan: { 'sat-m': ['a3', 0, 1], 'sat-e': ['c1', 0, 2], 'sun-a': ['e1', 0, 1] } },
};
