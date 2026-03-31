export const translations = {
  en: {
    nav: {
      home: "Home",
      property: "The Property",
      amenities: "Amenities",
      gallery: "Gallery",
      location: "Location",
      contact: "Contact",
      bookNow: "Book Now",
    },
    hero: {
      title: "Arenas Celeste",
      subtitle: "Your tropical retreat in Pacifico Naumi, Costa Rica",
      cta: "Book Your Stay",
    },
    property: {
      title: "The Property",
      description:
        "Nestled in the lush valley of Pacifico Naumi, Arenas Celeste is a modern condo offering the perfect blend of comfort and tropical beauty. Wake up to stunning valley views, enjoy the warm Pacific breeze, and experience the magic of Costa Rica's stunning coastline — all from the comfort of your own private retreat.",
      highlights: [
        "Valley views from private balcony",
        "Modern furnishings & full kitchen",
        "Steps from pools & beach access",
        "Professional property management by SunCoast",
      ],
    },
    amenities: {
      title: "Amenities",
      items: [
        { icon: "bed", label: "Comfortable Bedroom", desc: "Queen bed with premium linens" },
        { icon: "kitchen", label: "Full Kitchen", desc: "Modern appliances & cookware" },
        { icon: "wifi", label: "High-Speed WiFi", desc: "Stay connected on vacation" },
        { icon: "pool", label: "Pool Access", desc: "Resort-style swimming pools" },
        { icon: "ac", label: "Air Conditioning", desc: "Stay cool in the tropics" },
        { icon: "parking", label: "Free Parking", desc: "Secure on-site parking" },
        { icon: "beach", label: "Beach Nearby", desc: "Minutes from the Pacific coast" },
        { icon: "security", label: "24/7 Security", desc: "Gated community with guards" },
      ],
    },
    location: {
      title: "Location",
      description:
        "Pacifico Naumi is located in Playas del Coco, Guanacaste — one of Costa Rica's most sought-after beach destinations. Enjoy world-class surfing, snorkeling, and dining, all within minutes of your door.",
      highlights: [
        "10 min to Playas del Coco beach",
        "30 min from Liberia International Airport (LIR)",
        "Close to restaurants, shops & nightlife",
        "Easy access to national parks & adventure tours",
      ],
    },
    contact: {
      title: "Contact Us",
      description: "Have questions? Reach out and we'll be happy to help you plan your stay.",
      email: "Email Us",
      booking: "Book Through SunCoast",
    },
    footer: {
      rights: "All rights reserved.",
      managed: "Professionally managed by SunCoast Costa Rica",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      property: "La Propiedad",
      amenities: "Comodidades",
      gallery: "Galería",
      location: "Ubicación",
      contact: "Contacto",
      bookNow: "Reservar",
    },
    hero: {
      title: "Arenas Celeste",
      subtitle: "Tu refugio tropical en Pacifico Naumi, Costa Rica",
      cta: "Reserva Tu Estadía",
    },
    property: {
      title: "La Propiedad",
      description:
        "Ubicado en el exuberante valle de Pacifico Naumi, Arenas Celeste es un condominio moderno que ofrece la combinación perfecta de comodidad y belleza tropical. Despierta con impresionantes vistas al valle, disfruta de la cálida brisa del Pacífico y experimenta la magia de la costa de Costa Rica — todo desde la comodidad de tu propio refugio privado.",
      highlights: [
        "Vistas al valle desde el balcón privado",
        "Muebles modernos y cocina completa",
        "A pasos de piscinas y acceso a la playa",
        "Gestión profesional por SunCoast",
      ],
    },
    amenities: {
      title: "Comodidades",
      items: [
        { icon: "bed", label: "Habitación Cómoda", desc: "Cama queen con ropa de cama premium" },
        { icon: "kitchen", label: "Cocina Completa", desc: "Electrodomésticos modernos y utensilios" },
        { icon: "wifi", label: "WiFi de Alta Velocidad", desc: "Mantente conectado en vacaciones" },
        { icon: "pool", label: "Acceso a Piscina", desc: "Piscinas estilo resort" },
        { icon: "ac", label: "Aire Acondicionado", desc: "Mantente fresco en el trópico" },
        { icon: "parking", label: "Estacionamiento Gratis", desc: "Estacionamiento seguro en el sitio" },
        { icon: "beach", label: "Playa Cercana", desc: "A minutos de la costa del Pacífico" },
        { icon: "security", label: "Seguridad 24/7", desc: "Comunidad cerrada con vigilancia" },
      ],
    },
    location: {
      title: "Ubicación",
      description:
        "Pacifico Naumi está ubicado en Playas del Coco, Guanacaste — uno de los destinos de playa más buscados de Costa Rica. Disfruta de surf, snorkel y gastronomía de clase mundial, todo a minutos de tu puerta.",
      highlights: [
        "10 min a la playa de Playas del Coco",
        "30 min del Aeropuerto Internacional de Liberia (LIR)",
        "Cerca de restaurantes, tiendas y vida nocturna",
        "Fácil acceso a parques nacionales y tours de aventura",
      ],
    },
    contact: {
      title: "Contáctanos",
      description: "¿Tienes preguntas? Escríbenos y te ayudaremos a planificar tu estadía.",
      email: "Envíanos un Email",
      booking: "Reserva con SunCoast",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      managed: "Gestión profesional por SunCoast Costa Rica",
    },
  },
} as const;

export type Lang = keyof typeof translations;
export const defaultLang: Lang = "en";
