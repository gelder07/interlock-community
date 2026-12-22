/* Textos animados en español. Los textos fijos están en el index.html de cada idioma.
   reviews: reemplaza los espacios por reseñas reales; "stars" va de 1 a 5.
   reels: agrega "video" (.mp4 vertical 9:16) y "poster" con archivos de assets/reels/. Sin "video" sale como próximo. */
window.T = {
  hero: [
    ["pintas","Pintura"],
    ["techas","Techo"],
    ["construyes","Ampliación"],
    ["remodelas","Cocina"],
    ["trabajas","Pintura"]
  ],
  zones: [
    ["Techo",{"Techos":"Mi techo tiene una gotera.","Canaletas":"Mis canaletas se están cayendo.","Paneles solares":"Me interesan los paneles solares.","Aislamiento":"Mi casa está muy fría en invierno."}],
    ["Fachada",{"Siding":"Quiero cambiar el siding de mi casa.","Ventanas y puertas":"Necesito cambiar unas ventanas.","Albañilería":"Quiero levantar un muro de ladrillo.","Soldadura":"Necesito un portón de metal."}],
    ["Interior",{"Pintura":"Hola, quiero pintar mi casa. ¿Cuánto cuesta?","Drywall":"Tengo un hoyo en la pared.","Pisos":"Quiero cambiar el piso de la sala.","Azulejos":"Quiero azulejos nuevos en el baño.","Gabinetes":"Quiero cambiar los gabinetes.","Carpintería":"Quiero una escalera de madera.","Remodelación":"Quiero remodelar mi cocina."}],
    ["Instalaciones",{"Electricidad":"Necesito instalar más enchufes.","Plomería":"Tengo una fuga en el baño.","Aire y calefacción":"Mi aire acondicionado no enfría.","Reparaciones generales":"Tengo varias reparaciones pendientes."}],
    ["Patio",{"Cercas":"Quiero una cerca para el patio.","Terrazas":"Quiero una terraza de madera.","Jardinería":"Necesito arreglar mi jardín.","Piscinas":"Quiero una piscina en mi patio.","Pavimentación":"Quiero pavimentar un estacionamiento."}],
    ["Construcción",{"Construcción general":"Quiero construir una casa.","Ampliaciones":"Necesito agregar un cuarto a mi casa.","Concreto":"Necesito una entrada de concreto.","Demolición":"Necesito quitar una pared.","Excavación":"Necesito excavar para un cimiento.","Limpieza de construcción":"Terminamos un proyecto y hay que limpiar."}]
  ],
  reviews: [
    {"text":"Aquí irá la reseña de tu primer cliente.","name":"Nombre del cliente","job":"Oficio y ciudad","stars":0},
    {"text":"Aquí irá la reseña de otro cliente.","name":"Nombre del cliente","job":"Oficio y ciudad","stars":0},
    {"text":"Aquí irá una reseña más.","name":"Nombre del cliente","job":"Oficio y ciudad","stars":0}
  ],
  days: [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes"
  ],
  hours: [
    "8:00 a. m.",
    "10:00 a. m.",
    "4:00 p. m."
  ],
  booked: [
    [0,0,"Carlos Méndez","Cambio de techo"],
    [0,2,"Luis Herrera","Cerca del patio"],
    [1,1,"Rosa Aguilar","Gabinetes de cocina"],
    [2,0,"Pedro Salinas","Reparación de drywall"],
    [2,2,"Elena Vargas","Azulejos del baño"],
    [3,0,"Jorge Medina","Instalación eléctrica"],
    [4,1,"Sofía Rivas","Ventanas nuevas"]
  ],
  clients: [
    {"name":"María López","job":"Pintura de la sala","at":[1,0],"chat":["Hola, quiero pintar la sala de mi casa","¡Hola, María! 👋 Para la visita tengo martes a las 8:00 a. m. o jueves a las 4:00 p. m.","El martes está bien","Listo ✅ Te esperamos el martes a las 8:00 a. m."]},
    {"name":"Luis Herrera","job":"Cerca del patio","at":[2,1],"from":[0,2],"chat":["No puedo el lunes. ¿Podemos cambiar la cita?","Claro, Luis. Tengo miércoles a las 10:00 a. m. ¿Te queda bien?","Sí, gracias","Listo ✅ Tu cita pasó al miércoles a las 10:00 a. m."]},
    {"name":"María López","job":"Pintura de la sala","at":[1,0],"remind":true,"day":"Lunes, un día antes","chat":["Hola, María 👋 Te recordamos tu cita de mañana, martes a las 8:00 a. m., para la pintura de la sala. ¿La confirmas?","Sí, confirmo. ¡Gracias!","Perfecto ✅ Nos vemos mañana a las 8:00 a. m."]}
  ],
  reels: [
    {"title":"Tus redes, desde un chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Tus redes, desde un chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Tus redes, desde un chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Tus redes, desde un chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"},
    {"title":"Tus redes, desde un chat","video":"assets/reels/agente-redes-vertical.mp4","poster":"assets/reels/agente-redes-vertical.png"}
  ],
  /* Chat de las nueve: "c" cliente, "a" agente; el último dato llena la reserva */
  booking: [
    ["c","Hola, quiero pintar mi casa. ¿Cuánto cuesta?","9:02 p. m."],
    ["a","¡Hola! 👋 Soy el agente virtual de Tu negocio. El precio depende del espacio, así que te hago unas preguntas. ¿Es pintura interior o exterior?","9:02 p. m."],
    ["c","Interior. La sala y dos cuartos","9:03 p. m.",{"job":"Pintura interior: sala y dos cuartos"}],
    ["a","Perfecto. ¿Las paredes tienen huecos o humedad que haya que reparar antes?","9:03 p. m."],
    ["c","No, están bien","9:03 p. m."],
    ["a","Muy bien. ¿En qué dirección sería el trabajo?","9:03 p. m."],
    ["c","123 Main Street","9:04 p. m.",{"address":"123 Main Street"}],
    ["a","Sí llegamos a esa zona. Para medir y darte el estimado tengo martes a las 9:00 a. m. o jueves a las 2:00 p. m. ¿Cuál prefieres?","9:04 p. m."],
    ["c","El jueves a las 2:00","9:04 p. m.",{"date":"Jueves, 2:00 p. m."}],
    ["a","Reservado. ¿A nombre de quién dejo la visita?","9:05 p. m."],
    ["c","Daniela Torres","9:05 p. m.",{"name":"Daniela Torres"}],
    ["a","Gracias, Daniela. ¿Te envío un recordatorio por aquí un día antes?","9:05 p. m."],
    ["c","Sí, por favor","9:06 p. m.",{"remind":"Por WhatsApp, un día antes"}],
    ["a","¡Listo! ✅ Tu visita quedó confirmada:<br>📅 Jueves, 2:00 p. m.<br>📍 123 Main Street<br>🎨 Sala y dos cuartos<br>Si necesitas cambiarla, escríbeme por aquí.","9:06 p. m."]
  ],
  bookingDone: "Reserva confirmada",
  confirmed: "Confirmada",
  reminded: "Recordatorio enviado a {name}. Cita confirmada.",
  free: "Disponible",
  pause: "Pausar animación",
  resume: "Reanudar animación",
  stars: "de 5 estrellas",
  unrated: "Sin calificación todavía",
  message: "Mensaje",
  typing: "escribiendo…",
  online: "en línea",
  today: "Hoy",
  pm: "p. m.",
  fresh: "Nuevo",
  answered: "Respondido",
  week: "Tu semana de trabajo",
  booked1: "{name}, {day} a las {hour} Recordatorio programado.",
  soon: "Próximo reel",
  play: "Reproducir:",
  stop: "Pausar:",
  form: {"subject":"Solicitud de asesoría","name":"Nombre","phone":"Teléfono","email":"Correo","service":"Servicio","via":"Prefiere","message":"Mensaje","mail":"Abrimos tu correo con la solicitud lista. Solo falta que presiones Enviar.","sending":"Enviando…","ok":"Recibimos tu solicitud. Te contactaremos pronto.","fail":"No se pudo enviar. Llámanos al +1 786 233 7343 o inténtalo de nuevo."}
};
