/* Textos animados en inglés. Los textos fijos están en el index.html de cada idioma.
   reviews: reemplaza los espacios por reseñas reales; "stars" va de 1 a 5.
   reels: agrega "video" (.mp4 vertical 9:16) y "poster" con archivos de assets/reels/. Sin "video" sale como próximo. */
window.T = {
  hero: [
    ["paint","Painting"],
    ["roof","Roofing"],
    ["build","Addition"],
    ["remodel","Kitchen"],
    ["work","Painting"]
  ],
  zones: [
    ["Roof",{"Roofing":"My roof has a leak.","Gutters":"My gutters are falling off.","Solar panels":"I’m interested in solar panels.","Insulation":"My house is freezing in winter."}],
    ["Exterior",{"Siding":"I want to replace my siding.","Windows and doors":"I need to replace some windows.","Masonry":"I want to build a brick wall.","Welding":"I need a metal gate."}],
    ["Interior",{"Painting":"Hi, I want to paint my house. How much is it?","Drywall":"I have a hole in the wall.","Flooring":"I want new flooring in the living room.","Tile":"I want new tile in the bathroom.","Cabinets":"I want to replace my cabinets.","Carpentry":"I want a wooden staircase.","Remodeling":"I want to remodel my kitchen."}],
    ["Systems",{"Electrical":"I need more outlets installed.","Plumbing":"I have a leak in the bathroom.","Heating and cooling":"My AC isn’t cooling.","General repairs":"I have several repairs pending."}],
    ["Yard",{"Fencing":"I want a fence for the backyard.","Decks":"I want a wooden deck.","Landscaping":"I need my yard fixed up.","Pools":"I want a pool in my backyard.","Paving":"I want to pave a parking lot."}],
    ["Construction",{"General construction":"I want to build a house.","Additions":"I need to add a room to my house.","Concrete":"I need a concrete driveway.","Demolition":"I need to take down a wall.","Excavation":"I need to dig for a foundation.","Site cleanup":"We finished a job and need cleanup."}]
  ],
  reviews: [
    {"text":"Your first client’s review will go here.","name":"Client name","job":"Trade and city","stars":0},
    {"text":"Another client’s review will go here.","name":"Client name","job":"Trade and city","stars":0},
    {"text":"One more review will go here.","name":"Client name","job":"Trade and city","stars":0}
  ],
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ],
  hours: [
    "8:00 AM",
    "10:00 AM",
    "4:00 PM"
  ],
  booked: [
    [0,0,"Carlos Méndez","New roof"],
    [0,2,"Luis Herrera","Backyard fence"],
    [1,1,"Rosa Aguilar","Kitchen cabinets"],
    [2,0,"Pedro Salinas","Drywall repair"],
    [2,2,"Elena Vargas","Bathroom tile"],
    [3,0,"Jorge Medina","Electrical installation"],
    [4,1,"Sofía Rivas","New windows"]
  ],
  clients: [
    {"name":"María López","job":"Living room painting","at":[1,0],"chat":["Hi, I want to paint my living room","Hi, María! 👋 For the visit I have Tuesday at 8:00 AM or Thursday at 4:00 PM.","Tuesday works","All set ✅ See you Tuesday at 8:00 AM."]},
    {"name":"Luis Herrera","job":"Backyard fence","at":[2,1],"from":[0,2],"chat":["I can’t make it Monday. Can we change the visit?","Sure, Luis. I have Wednesday at 10:00 AM. Does that work?","Yes, thanks","All set ✅ Your visit moved to Wednesday at 10:00 AM."]},
    {"name":"María López","job":"Living room painting","at":[1,0],"remind":true,"day":"Monday, the day before","chat":["Hi, María 👋 This is a reminder of your visit tomorrow, Tuesday at 8:00 AM, for the living room painting. Can you confirm?","Yes, confirmed. Thanks!","Perfect ✅ See you tomorrow at 8:00 AM."]}
  ],
  reels: [
    {"title":"Your social media, from a chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Your social media, from a chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Your social media, from a chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Your social media, from a chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Your social media, from a chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"}
  ],
  /* Chat de las nueve: "c" cliente, "a" agente; el último dato llena la reserva */
  booking: [
    ["c","Hi, I want to paint my house. How much is it?","9:02 PM"],
    ["a","Hi! 👋 I’m the virtual agent for Your business. The price depends on the space, so I have a few questions. Is it interior or exterior painting?","9:02 PM"],
    ["c","Interior. The living room and two bedrooms","9:03 PM",{"job":"Interior painting: living room and two bedrooms"}],
    ["a","Perfect. Do the walls have holes or damp spots to repair first?","9:03 PM"],
    ["c","No, they’re fine","9:03 PM"],
    ["a","Great. What’s the address for the job?","9:03 PM"],
    ["c","123 Main Street","9:04 PM",{"address":"123 Main Street"}],
    ["a","Yes, we cover that area. To measure and give you the estimate, I have Tuesday at 9:00 AM or Thursday at 2:00 PM. Which do you prefer?","9:04 PM"],
    ["c","Thursday at 2:00","9:04 PM",{"date":"Thursday, 2:00 PM"}],
    ["a","Booked. What name should I put on the visit?","9:05 PM"],
    ["c","Daniela Torres","9:05 PM",{"name":"Daniela Torres"}],
    ["a","Thanks, Daniela. Should I send you a reminder here the day before?","9:05 PM"],
    ["c","Yes, please","9:06 PM",{"remind":"On WhatsApp, the day before"}],
    ["a","All set! ✅ Your visit is confirmed:<br>📅 Thursday, 2:00 PM<br>📍 123 Main Street<br>🎨 Living room and two bedrooms<br>If you need to change it, just message me here.","9:06 PM"]
  ],
  bookingDone: "Booking confirmed",
  confirmed: "Confirmed",
  reminded: "Reminder sent to {name}. Visit confirmed.",
  free: "Available",
  pause: "Pause animation",
  resume: "Resume animation",
  stars: "out of 5 stars",
  unrated: "No rating yet",
  message: "Message",
  typing: "typing…",
  online: "online",
  today: "Today",
  pm: "PM",
  fresh: "New",
  answered: "Answered",
  week: "Your work week",
  booked1: "{name}, {day} at {hour}. Reminder scheduled.",
  soon: "Coming soon",
  play: "Play:",
  stop: "Pause:",
  form: {"subject":"Consultation request","name":"Name","phone":"Phone","email":"Email","service":"Service","via":"Prefers","message":"Message","mail":"We opened your email with the request ready. Just press Send.","sending":"Sending…","ok":"We received your request. We’ll be in touch soon.","fail":"It could not be sent. Call us at +1 786 233 7343 or try again."}
};
