// First content for a new database. It is added once and can all be changed in the admin panel.
// Rooms, prices, contact details and places come from the first version of this website. Anything made up says "sample".
const q = (s: string) => `'${s.replace(/'/g, "''")}'`;

const danfePost = `The danfe is the Himalayan monal, a large pheasant of the high mountains and the national bird of Nepal. In English you may also see it called the Impeyan pheasant, and in Nepali the name is written danfe or danphe.

## What does a danfe look like?

The male is the colourful one. He has a long, metallic green crest, coppery feathers on the back and neck, a white rump that shows when he flies, and a rust-coloured tail that is darker at the tip.

## Where do danfe live?

- **Height:** between about 2,100 and 4,500 metres, most often between 2,700 and 3,700 metres
- **Places:** upper oak and conifer forest, open grassy slopes, cliffs and alpine meadows
- **Winter:** they move down to around 2,000 metres

## Is there danfe country near Silgadhi?

Khaptad National Park, which is reached on foot from Silgadhi, reaches 3,200 metres at Sahashra Linga, its highest point. About 266 kinds of bird have been recorded in the park. Seeing any one of them depends on the season and on luck.

## When is a good time to go to Khaptad?

The park office suggests spring (March to May) and autumn (October to November). Paths are muddy in the monsoon, and winter brings snow.

## Sources

- [Himalayan monal, Wikipedia](https://en.wikipedia.org/wiki/Himalayan_monal)
- [Khaptad National Park, Department of National Parks and Wildlife Conservation](https://dnpwc.gov.np/en/conservation-area-detail/77)`;

const seasonPost = `## Spring, March to May

The rhododendrons bloom and the days are mild. The Khaptad park office suggests March to May as one of its two best times.

## Monsoon, June to August

The valleys are at their greenest and there are few other visitors. Rain is heavy, paths are muddy and roads can close, so leave spare days in your plan.

## Autumn, September to November

The air is clear after the rain. Dashain also falls in this season, when special pujas are offered at Shaileshwari Temple. Ask for a room early if your dates are near the festival.

## Winter, December to February

Days are cold and bright, and there is snow on the higher ground. Bring warm layers, and check the paths before you set out for Khaptad.

## Sources

- [Khaptad National Park, Department of National Parks and Wildlife Conservation](https://dnpwc.gov.np/en/conservation-area-detail/77)
- [Shaileshwari Temple, Nepal Tourism Board](https://ntb.gov.np/shaileshwari--doti-)`;

const packageText = "This is sample text. Replace it with what guests do on each day, who the package suits, and the best months for it.";

const settings: Record<string, string> = {
  hero_eyebrow: "Silgadhi, Doti, Nepal",
  hero_title: "Hotel | Danfe",
  hero_tagline: "Gateway to the far Himalayas",
  hero_text: "A hotel in Silgadhi, Doti, in the hills of far-western Nepal.",
  story_title: "A quiet base in | the hills of Doti",
  story_text: "Hotel Danfe is in the Buspark area of Silgadhi, the old seat of the Doti Kingdom. Shaileshwari Temple is five minutes away, and the walk to Khaptad National Park starts from town.\n\nWe take our name from the danfe, the Himalayan monal, which is Nepal’s national bird.",
  stats: "4.4 | guest rating\n3 | room types\n24/7 | reception",
  rooms_title: "Three rooms for | one to four guests",
  packages_title: "Stays planned | around Doti",
  amenities_title: "What you get | at the hotel",
  amenities: "Restaurant | Doteli and Nepali food, such as dhido, gundruk and sel roti.\nFree Wi-Fi | In every room and in the shared areas.\nFree parking | Space for your vehicle on the hotel grounds.\n24/7 reception | Someone is at the desk day and night.\nAirport transfer | Pick-up and drop-off at Dipayal airport.\nTrekking desk | Help with routes and guides for Khaptad.\nTerrace | On the roof, with a view over the Silgadhi hills.\nLaundry | Washed and ironed the same day.",
  explore_title: "Places to see | around Silgadhi",
  gallery_title: "The hotel | and the hills",
  reviews_title: "What our | guests say",
  booking_title: "Ask for | your dates",
  booking_text: "Tell us when you are coming and which room you would like. We reply by phone or email to confirm. You don’t pay anything on this website.",
  address: "Buspark area, Silgadhi, Doti\nSudurpashchim Province, Nepal",
  phone: "+977 9848431439",
  whatsapp: "+977 9848431439",
  email: "hoteldanfe188@gmail.com",
  alert_to: "hoteldanfe188@gmail.com",
  map_query: "Hotel Danfe, Silgadhi, Doti, Nepal",
  directions: "- **By air:** fly from Kathmandu to Dhangadhi, then travel on to Dipayal and Silgadhi. Check first whether flights to Dipayal airport are running.\n- **By road:** take a bus from Kathmandu to Dhangadhi, then a local bus to Silgadhi.\n- **From Dipayal airport:** the hotel can pick you up. Tell us your flight when you send your dates.",
  check_in_time: "1 pm (sample)",
  check_out_time: "11 am (sample)",
  currency: "NPR",
  timezone: "Asia/Kathmandu",
  about_story: "Hotel Danfe is in the Buspark area of Silgadhi, in Doti district. Silgadhi was the seat of the Doti Kingdom, and is still the town people pass through on the way to Khaptad.\n\nGuests come to visit Shaileshwari Temple, to walk to Khaptad National Park, or to see family and do business in the district. We look after each of them in the same way: a clean room, hot food and good directions.\n\n## The bird in our name\n\nThe danfe is the Nepali name for the Himalayan monal, a pheasant of the high mountains and the national bird of Nepal. [Read more about the danfe](/blog/what-is-a-danfe)",
  about_team: "Sample name | Owner\nSample name | Reception\nSample name | Kitchen",
  explore_quote: "Doti is a quiet corner of Nepal, where | old stories live in the hills.",
  tips: "Getting here | Fly to Dhangadhi or take the overnight bus from Kathmandu, then travel on to Silgadhi by local bus or jeep.\nWhat to pack | Warm layers, walking shoes, sunscreen and a rain jacket for the monsoon.\nMoney | Bring cash. There are few cash machines outside the main towns.\nGetting around | Jeeps and local buses connect Silgadhi to most places. Our trekking desk can arrange one.\nFood on the way | Teahouses on the walking routes serve simple hot meals.\nHelp | Ask us about routes, permits and guides before you set out.",
  seasons: "March to May | Spring | Rhododendrons in bloom and mild days for walking.\nJune to August | Monsoon | Green valleys, heavy rain and few visitors.\nSeptember to November | Autumn | The clearest views, and the Dashain festival.\nDecember to February | Winter | Cold, bright days with snow on the high ground.",
  dining: "Our restaurant serves Doteli and Nepali food, cooked when you order. Ask for the local dishes first: dhido with gundruk, and sel roti fresh from the pan.",
  menu: "Dhido | Thick buckwheat or millet porridge, eaten with soup and vegetables\nGundruk | Soup of fermented and dried leafy greens\nSel roti | Ring-shaped bread of ground rice, fried until crisp\nDal bhat | Rice, lentils and vegetables of the day",
  events: "This is sample text. Say which events the hotel hosts, how many guests fit, and what is included.",
  policy_terms: "This is sample text. Write your booking rules here: how a booking is confirmed, how guests pay, ID needed at check-in, and house rules.",
  policy_cancellation: "This is sample text. Write how many days before arrival a guest can cancel, and what they pay after that.",
  send_confirmation: "yes",
};

// Where each stock photo from the first version is shown: place, picture, alt text, gallery category, in the gallery, width, height.
// A place is written as "page:about", or as "room/hill-view-room" for the room with that web address.
const U = "https://images.unsplash.com/photo-", temple = "/images/doti.jpg", templeAlt = "Statue of the goddess with eight arms above a large lion’s head in Silgadhi";
const photos: [string, string, string, string, boolean, number, number][] = [
  ["top:home", `${U}1506905925346-21bda4d32df4`, "Stock photo of mountains", "", false, 2000, 1250],
  ["top:explore", `${U}1544735716-392fe2489ffa`, "Stock photo of the Himalaya", "", false, 2000, 1250],
  ["top:rooms", `${U}1591088398332-8a7791972843`, "Stock photo of a hotel room", "", false, 2000, 1250],
  ["page:home", `${U}1544735716-392fe2489ffa`, "Stock photo of the Himalaya", "", false, 1200, 1300],
  ["room/hill-view-room", `${U}1631049307264-da0ec9d70304`, "Stock photo of a hotel room", "Rooms", true, 1500, 1000],
  ["room/deluxe-suite", `${U}1591088398332-8a7791972843`, "Stock photo of a hotel suite", "Rooms", true, 1500, 1000],
  ["room/family-room", `${U}1582719478250-c89cae4dc85b`, "Stock photo of a hotel room", "Rooms", true, 1500, 1000],
  ["package/khaptad-walk", `${U}1464822759023-fed622ff2c3b`, "Stock photo of mountains", "", false, 1500, 1000],
  ["package/temple-visit", temple, templeAlt, "", false, 841, 900],
  ["package/family-weekend", `${U}1582719478250-c89cae4dc85b`, "Stock photo of a hotel room", "", false, 1500, 1000],
  ["place/khaptad-national-park", `${U}1506905925346-21bda4d32df4`, "Stock photo of mountains", "Views", true, 1500, 1000],
  ["place/seti-river-valley", `${U}1586348943529-beaae6c28db9`, "Stock photo of a river", "Views", true, 1500, 1000],
  ["place/doti-kingdom-ruins", `${U}1544735716-392fe2489ffa`, "Stock photo of the Himalaya", "Views", true, 1500, 1000],
  ["place/gurukhola-dham", `${U}1518002054494-3a6f94352e9d`, "Stock photo", "", false, 1500, 1000],
  ["place/silgadhi-hills", `${U}1464822759023-fed622ff2c3b`, "Stock photo of mountains", "Views", true, 1500, 1000],
  ["place/shaileshwari-temple", temple, templeAlt, "Views", true, 841, 900],
  ["post/best-time-to-visit-doti", `${U}1464822759023-fed622ff2c3b`, "Stock photo of mountains", "", false, 1500, 1000],
];
const owner = (place: string) => { const [t, slug] = place.split("/"); return slug ? `'${t}:' || (select id from ${t}s where slug = ${q(slug)})` : q(place); };

export const samples = `
insert into rooms (slug, name, kind, summary, description, beds, features, max_guests, quantity, price, position)
select * from (values
  ('hill-view-room', 'Hill View Room', 'Standard room', 'A room with a view of the Silgadhi hills, for one or two guests.', 'The Hill View Room looks out over the hills around Silgadhi. It suits a couple or someone travelling alone, with a king bed or two single beds.', 'King or twin beds', 'View of the hills\nPrivate bathroom with hot water\nFree Wi-Fi\nFlat-screen TV', 2, 4, 2500, 1),
  ('deluxe-suite', 'Deluxe Suite', 'Deluxe room', 'More space, a sitting area and a wide view of the Seti valley.', 'The Deluxe Suite is our largest room for two. It has a king bed, a place to sit and read, and windows onto the Seti River valley.', 'King bed', 'View of the valley\nBathtub and rain shower\nSitting area\nMinibar', 2, 2, 4000, 2),
  ('family-room', 'Family Room', 'Family room', 'A double and twin beds, for up to four guests together.', 'The Family Room keeps everyone together, with a double bed, twin beds and a lounge to share.', 'Double and twin beds', 'Room for four guests\nShared lounge\nPrivate bathroom next to the room', 4, 2, 5500, 3)
) as v where not exists (select 1 from settings where key = 'seeded');
insert into packages (slug, name, category, summary, description, duration, price, price_note, inclusions, exclusions, terms, is_featured, is_sample, position)
select * from (values
  ('khaptad-walk', 'Khaptad walk', 'Nature', 'Stay in Silgadhi before and after a walk to Khaptad National Park.', ${q(packageText)}, '4 nights', 12000, 'for each person', ${q("Sample: room and breakfast\nSample: packed lunch")}, ${q("Sample: park entry fee\nSample: guide")}, 'Sample terms.', true, true, 1),
  ('temple-visit', 'Shaileshwari temple visit', 'Pilgrimage', 'A short stay for families visiting the temple in Silgadhi.', ${q(packageText)}, '2 nights', 5000, 'for two people', ${q("Sample: room and breakfast")}, ${q("Sample: offerings and donations")}, 'Sample terms.', true, true, 2),
  ('family-weekend', 'Family weekend', 'Family', 'A family room and meals for two nights.', ${q(packageText)}, '2 nights', 9000, 'for four people', ${q("Sample: family room\nSample: breakfast and dinner")}, ${q("Sample: transport")}, 'Sample terms.', true, true, 3)
) as v where not exists (select 1 from settings where key = 'seeded');
insert into places (slug, name, category, summary, description, facts, position)
select * from (values
  ('shaileshwari-temple', 'Shaileshwari Temple', 'Spiritual', 'The best-known shrine in the far west, a short walk from the hotel.', ${q("Shaileshwari Temple is in Silgadhi and is dedicated to the goddess Shaileshwari. Pilgrims come from across far-western Nepal, most of all during Dashain, when special pujas are offered.\n\nThe grounds also hold a Shiva lingam and shrines to Chaturbhuj Narayan, Ganesh, Bhairab and Masta. [More from the Nepal Tourism Board](https://ntb.gov.np/shaileshwari--doti-)")}, ${q("From the hotel | 5 minutes on foot\nBest time | All year\nEntry | Free")}, 1),
  ('khaptad-national-park', 'Khaptad National Park', 'Nature', 'Forest and open grassland, reached on foot from Silgadhi.', ${q("Khaptad covers 225 square kilometres of forest and open grassland. It is also known for the hermitage of Khaptad Baba, a holy man who lived there.\n\nFrom Silgadhi it is a walk of about 6 hours to the park entrance, and another 7 to 8 hours to the park headquarters. [More from the park office](https://dnpwc.gov.np/en/conservation-area-detail/77)")}, ${q("From Silgadhi | About 6 hours on foot to the entrance\nBest time | March to May, October to November\nPermit | Needed")}, 2),
  ('seti-river-valley', 'Seti River valley', 'River', 'Pale mountain water winding through green valleys.', ${q("The Seti is a mountain river with pale, milky water. It runs through the valleys below Silgadhi, and is at its best early or late in the day, when the light is low.")}, ${q("From the hotel | 15 to 20 minutes by road\nBest time | October to May\nEntry | Free")}, 3),
  ('doti-kingdom-ruins', 'Doti Kingdom ruins', 'History', 'What is left of the fort and temples of a medieval kingdom.', ${q("The Doti Kingdom once ruled this part of the far west. Parts of its fort, temples and stone inscriptions can still be seen. Go with a local guide, because there are few signs.")}, ${q("From the hotel | 20 to 30 minutes by road\nBest time | All year\nGuide | Recommended")}, 4),
  ('gurukhola-dham', 'Gurukhola Dham', 'Spiritual', 'A quiet pilgrimage site beside running water.', ${q("Gurukhola Dham is a quiet place of pilgrimage, with the sound of the stream and birds around it.")}, ${q("From the hotel | 30 to 40 minutes by road\nBest time | All year\nEntry | Free")}, 5),
  ('silgadhi-hills', 'Silgadhi hills', 'Nature', 'Short walks above town, with far peaks on a clear day.', ${q("The hills around Silgadhi make a good short walk at sunrise or sunset. On a clear day you can see snow peaks along the horizon.")}, ${q("From the hotel | 10 to 20 minutes on foot\nBest time | October to May\nEntry | Free")}, 6)
) as v where not exists (select 1 from settings where key = 'seeded');
insert into posts (slug, name, category, summary, description, author, published_on, meta_title, meta_description, position)
select * from (values
  ('best-time-to-visit-doti', 'When is the best time to visit Doti?', 'Travel tips', 'Visit Doti in autumn, from September to November, for the clearest views, or in spring, from March to May, for rhododendrons.', ${q(seasonPost)}, 'Hotel Danfe', '2026-12-30', 'Best time to visit Doti and Khaptad, season by season', 'Autumn has the clearest views and spring has rhododendrons. See what each season is like in Silgadhi, Doti and Khaptad before you choose your dates.', 1),
  ('what-is-a-danfe', 'What is a danfe?', 'Nature', 'The danfe is the Himalayan monal, a pheasant of the high mountains and the national bird of Nepal.', ${q(danfePost)}, 'Hotel Danfe', '2026-12-29', 'What is a danfe? Nepal''s national bird explained', 'The danfe is the Himalayan monal, Nepal''s national bird. See what it looks like, how high it lives, and when to visit Khaptad from Silgadhi.', 2)
) as v where not exists (select 1 from settings where key = 'seeded');
insert into reviews (name, source, description, is_sample, position)
select * from (values
  ('Priya Sharma', 'Kathmandu', 'Hotel Danfe was a perfect base for our Khaptad trek. The staff’s warmth and local knowledge made our visit to Doti truly unforgettable.', true, 1),
  ('Marco Bianchi', 'Italy', 'The rooftop terrace at sunrise was magical, with the hills in golden light and a cup of Nepali tea in hand. I felt completely at peace.', true, 2),
  ('Rajendra Joshi', 'Dadeldhura', 'Comfortable rooms, delicious local food, and a team that goes above and beyond. Hotel Danfe is the best accommodation in Silgadhi.', true, 3)
) as v where not exists (select 1 from settings where key = 'seeded');
insert into faqs (name, category, description, is_visible, position)
select * from (values
  ('How do I book a room?', 'Booking', 'Send an enquiry with your dates from any room or package page. The hotel replies by phone or email and confirms the room with you.', true, 1),
  ('Do I pay on this website?', 'Booking', 'No. The website only sends your enquiry to the hotel. You agree on payment with the hotel when it replies.', true, 2),
  ('Where is Hotel Danfe?', 'Getting here', 'In the Buspark area of Silgadhi, in Doti district, Sudurpashchim Province, Nepal.', true, 3),
  ('Is there parking?', 'Getting here', 'Yes. Parking on the hotel grounds is free.', true, 4),
  ('Can the hotel pick me up from the airport?', 'Getting here', 'Yes, from Dipayal airport. Tell us your flight when you send your dates.', true, 5),
  ('Is there Wi-Fi?', 'Your stay', 'Yes. Wi-Fi is free in every room and in the shared areas.', true, 6),
  ('What time is check-in?', 'Your stay', 'Write the answer here, then turn on "Show on the website".', false, 7),
  ('Can I cancel?', 'Booking', 'Write the answer here, then turn on "Show on the website".', false, 8),
  ('Are pets allowed?', 'Your stay', 'Write the answer here, then turn on "Show on the website".', false, 9)
) as v where not exists (select 1 from settings where key = 'seeded');
${photos.map(([place, url, alt, category, gallery, w, h], i) => `insert into photos (place, url, alt, category, in_gallery, width, height, position) select ${owner(place)}, ${q(url)}, ${q(alt)}, ${q(category)}, ${gallery}, ${w}, ${h}, ${i + 1} where not exists (select 1 from settings where key = 'seeded');`).join("\n")}
${Object.entries(settings).map(([k, v]) => `insert into settings (key, value) select ${q(k)}, ${q(v)} where not exists (select 1 from settings where key = 'seeded') on conflict do nothing;`).join("\n")}
insert into settings (key, value) values ('seeded', 'yes') on conflict do nothing;
`;
