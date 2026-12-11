/* ==========================================================================
   Configuración centralizada · Paola Solórzano
   Aquí se editan imágenes, enlaces, datos de contacto y servicios.
   ========================================================================== */
window.SITE_CONFIG = {
  brand: {
    name: "Paola Solórzano",
    role: "Makeup Artist",
    handle: "@paosolorzano_maquilladora",
    bridalHandle: "@lasolorzanobride",
    domain: "paosolorzano.com"
  },

  contact: {
    // Número en formato internacional, sin "+", espacios ni guiones. Ej.: "5215512345678"
    // Vacío = el botón abre WhatsApp sin destinatario fijo.
    whatsappNumber: "573165218367",
    whatsappMessage: "Hola Paola, me gustaría consultar disponibilidad y recibir información sobre sus servicios.",
    // Correo editable. Reemplazar por el correo oficial.
    email: "paola.solorzano@paosolorzano.com",
    // Perfil oficial de Instagram.
    instagramUrl: "https://www.instagram.com/paosolorzano_maquilladora/",
    // Cuenta de novias.
    bridalInstagramUrl: "https://www.instagram.com/lasolorzanobride/",
    // Enlace externo para agendar cita (citas en línea). Vacío = el botón lleva al formulario de contacto.
    bookingUrl: ""
  },

  // Imágenes principales. Si el archivo no existe, la página muestra un marcador elegante.
  images: {
    hero: "assets/img/pao.png",
    about: "assets/img/group.png",
    philosophy: "assets/img/philosophy.jpg"
  },

  // Portafolio: EXACTAMENTE 8 posiciones. Para reemplazar una fotografía, cambiar solo su "src".
  // Las imágenes actuales son provisionales de referencia y no son trabajos reales de Paola.
  gallery: [
    { src: "assets/img/desfile.png", alt: "Maquillaje editorial en una sesión de moda, foto de referencia", altEn: "Editorial makeup in a fashion shoot, reference photo", category: "Editorial", categoryEn: "Editorial", title: "Luz cálida", titleEn: "Warm light" },
    { src: "assets/img/portfolio-02.jpg", alt: "Preparación de maquillaje para una novia, foto de referencia", altEn: "Bridal makeup preparation, reference photo", category: "Novias", categoryEn: "Bridal", title: "Preparación nupcial", titleEn: "Bridal preparation" },
    { src: "assets/img/portfolio-03.jpg", alt: "Detalle de maquillaje de ojos editorial, foto de referencia", altEn: "Editorial eye makeup detail, reference photo", category: "Mirada", categoryEn: "Eyes", title: "Color y expresión", titleEn: "Color and expression" },
    { src: "assets/img/portfolio-04.jpg", alt: "Mujer aplicando maquillaje frente al espejo, foto de referencia", altEn: "Woman applying makeup in a mirror, reference photo", category: "Natural", categoryEn: "Natural", title: "Ritual de belleza", titleEn: "Beauty ritual" },
    { src: "assets/img/portfolio-05.jpg", alt: "Aplicación de labial en una sesión editorial, foto de referencia", altEn: "Lipstick application in an editorial shoot, reference photo", category: "Detalle", categoryEn: "Detail", title: "Labios satinados", titleEn: "Satin lips" },
    { src: "assets/img/portfolio-06.jpg", alt: "Maquilladora aplicando delineador, foto de referencia", altEn: "Makeup artist applying eyeliner, reference photo", category: "Técnica", categoryEn: "Technique", title: "Precisión", titleEn: "Precision" },
    { src: "assets/img/portfolio-07.jpg", alt: "Proceso de maquillaje en una sesión fotográfica, foto de referencia", altEn: "Makeup in progress during a photo shoot, reference photo", category: "Proceso", categoryEn: "Process", title: "Entre brochas", titleEn: "In the process" },
    { src: "assets/img/portfolio-08.jpg", alt: "Brochas y cosméticos en una composición editorial, foto de referencia", altEn: "Brushes and cosmetics in an editorial composition, reference photo", category: "Detalle", categoryEn: "Detail", title: "Herramientas", titleEn: "The tools" }
  ],

  // Servicios provisionales: editables. "preview" es el índice (0-7) de la galería que se muestra al pasar el cursor.
  // Revisar los textos antes de publicar; no representan servicios confirmados.
  services: [
    {
      title: "Maquillaje social",
      description: "Un acabado luminoso y pulido para celebrar, cenar o asistir a una ocasión especial, siempre con un resultado que se sienta tuyo.",
      titleEn: "Social makeup",
      descriptionEn: "A luminous, polished look for celebrations, dinners, or special occasions—always with a result that still feels like you.",
      preview: 3
    },
    {
      title: "Eventos especiales",
      description: "Maquillaje para graduaciones, presentaciones, fiestas y momentos que merecen una mirada cuidada de principio a fin.",
      titleEn: "Special events",
      descriptionEn: "Makeup for graduations, celebrations, parties, and moments that deserve a considered look from start to finish.",
      preview: 5
    },
    {
      title: "Maquillaje de novia",
      description: "Una propuesta íntima y duradera para el día más importante, con equilibrio entre elegancia, naturalidad y comodidad.",
      titleEn: "Bridal makeup",
      descriptionEn: "A personal, long-wearing look for your wedding day, balancing elegance, natural beauty, and comfort.",
      preview: 1
    },
    {
      title: "Maquillaje editorial",
      description: "Dirección estética para sesiones fotográficas y producciones visuales, con una mirada artística y cinematográfica.",
      titleEn: "Editorial makeup",
      descriptionEn: "A creative direction for photo shoots and visual productions, with an artistic, cinematic perspective.",
      preview: 0
    },
    {
      title: "Asesoría y experiencias de belleza",
      description: "Sesiones para descubrir tu estilo, tu paleta de color y tus rutinas, pensadas para acompañarte más allá del evento.",
      titleEn: "Beauty consultations",
      descriptionEn: "Sessions to explore your style, color palette, and routine, designed to accompany you beyond a single event.",
      preview: 7
    }
  ],

  // Tienda: se llena cuando existan productos reales. Mientras tanto muestra "Próximamente".
  store: {
    // Enlace externo a la tienda online (opcional). Vacío = el botón lleva al formulario de contacto.
    storeUrl: "",
    // Ejemplo: { name: "Nombre del producto", price: "$00.000", image: "assets/img/product-01.jpg", url: "https://..." }
    products: []
  }
};
