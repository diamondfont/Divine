import type { Language } from '../types';

export interface TranslationDict {
  langName: string;
  nativeLabel: string;
  nav: {
    temples: string;
    map: string;
    destinations: string;
    memberships: string;
    stories: string;
    bookCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    internationalLabel: string;
    currencyLabel: string;
    languageLabel: string;
    controlsHide: string;
    controlsShow: string;
    lightingLabel: string;
    moodDawn: string;
    moodGolden: string;
    moodDusk: string;
    viewHero: string;
    viewElevated: string;
    viewSanctum: string;
    rotateHint: string;
    keyNotesTitle: string;
  };
  mapSection: {
    kicker: string;
    title: string;
    subtitle: string;
    legendRoute: string;
    legendSite: string;
    bestSeasonLabel: string;
    sacredSiteLabel: string;
    etiquetteTitle: string;
    highlightsTitle: string;
    reserveBtn: string;
    inspect3DBtn: string;
  };
  destinations: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterHimalayan: string;
    filterHeritage: string;
    filterCoastal: string;
    viewItinerary: string;
    hideItinerary: string;
    bookThis: string;
    fromLabel: string;
  };
  howItWorks: {
    kicker: string;
    title: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  membership: {
    kicker: string;
    title: string;
    subtitle: string;
    mostPopular: string;
    selectPlan: string;
    upToTravellers: string;
    offSuffix: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    modeMembership: string;
    modeSingle: string;
    selectTier: string;
    selectDestination: string;
    travellersLabel: string;
    departureDateLabel: string;
    fullNameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    countryLabel: string;
    guideLangLabel: string;
    dietaryLabel: string;
    specialRequestsLabel: string;
    addOnsTitle: string;
    addonGuide: string;
    addonAirport: string;
    addonRitual: string;
    summaryTitle: string;
    basePrice: string;
    membershipDiscount: string;
    addOnsSubtotal: string;
    totalDueNow: string;
    annualTripPayable: string;
    perTraveller: string;
    submitBtn: string;
    zeroSurgeNote: string;
    voucherHeading: string;
    voucherSubheading: string;
    printVoucher: string;
    newBooking: string;
    savedBookingsTitle: string;
    noSavedBookings: string;
    cancelBooking: string;
    statusConfirmed: string;
    statusCancelled: string;
  };
  footer: {
    tagline: string;
    officeHeading: string;
    linksHeading: string;
    hoursHeading: string;
    rights: string;
  };
}

export const LANGUAGE_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' },
];

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    langName: 'English',
    nativeLabel: 'EN',
    nav: {
      temples: '3D Temples',
      map: 'Cultural Map',
      destinations: 'Destinations',
      memberships: 'Memberships',
      stories: 'Stories',
      bookCta: 'Book Journey',
    },
    hero: {
      kicker: 'Sacred Heritage & Annual Luxury Tours',
      headline: 'Discover Timeless India in Golden Serenity',
      subtitle:
        'Curated 3-to-5-day luxury journeys across Kashmir, Darjeeling, Sikkim, Rajasthan, Goa, and Kerala for international guests—zero peak-season surge pricing, private chauffeurs, and multilingual concierge care.',
      primaryCta: 'Reserve Your Journey',
      secondaryCta: 'Explore Cultural Map',
      internationalLabel: 'International Visitor Preferences',
      currencyLabel: 'Currency',
      languageLabel: 'Language',
      controlsHide: 'Hide 3D Controls',
      controlsShow: 'Show 3D Controls',
      lightingLabel: 'Light',
      moodDawn: 'Saffron Dawn',
      moodGolden: 'Golden Noon',
      moodDusk: 'Temple Dusk',
      viewHero: 'Front',
      viewElevated: 'Aerial',
      viewSanctum: 'Close-Up',
      rotateHint: 'Drag to orbit 360°',
      keyNotesTitle: 'Architectural Elements',
    },
    mapSection: {
      kicker: 'Interactive Cultural Atlas',
      title: 'Sacred Geography of India',
      subtitle:
        'Select any golden marker across the subcontinent to reveal its temple heritage, seasonal weather, visitor etiquette, and curated multi-day itinerary.',
      legendRoute: 'Heritage Route Arc',
      legendSite: 'Curated Destination',
      bestSeasonLabel: 'Best Season',
      sacredSiteLabel: 'Sacred Landmark',
      etiquetteTitle: 'International Visitor Etiquette',
      highlightsTitle: 'Signature Highlights',
      reserveBtn: 'Reserve This Region',
      inspect3DBtn: 'Inspect 3D Temple Style',
    },
    destinations: {
      kicker: 'Signature Packages',
      title: 'Six Iconic Indian Regions',
      subtitle:
        'Every itinerary blends heritage luxury stays, daily MAP gourmet meals, private AC transport, and guided access to sacred architecture.',
      filterAll: 'All Regions',
      filterHimalayan: 'Himalayan',
      filterHeritage: 'Royal Heritage',
      filterCoastal: 'Coastal & Backwaters',
      viewItinerary: 'View Itinerary',
      hideItinerary: 'Hide Itinerary',
      bookThis: 'Book This Tour',
      fromLabel: 'Single tour from',
    },
    howItWorks: {
      kicker: 'Seamless International Experience',
      title: 'How Your Annual Membership Works',
      steps: [
        {
          num: '01',
          title: 'Purchase Membership',
          desc: 'Choose Silver, Gold, or Platinum with fixed international-friendly rates and instant digital activation.',
        },
        {
          num: '02',
          title: 'Select Tour & Dates',
          desc: 'Pick your destination, travel dates, language guide preference, and co-travellers in minutes.',
        },
        {
          num: '03',
          title: 'Zero Payable Trip Balance',
          desc: 'Your annual tour entitlement covers the core hotel, daily meals, and private chauffeured transfers at zero surge.',
        },
        {
          num: '04',
          title: 'Enjoy Sacred India',
          desc: 'Receive confirmed vouchers and meet your dedicated tour host upon arrival in India.',
        },
      ],
    },
    membership: {
      kicker: 'Annual Holiday Club',
      title: 'Guaranteed Annual Luxury Plans',
      subtitle:
        'Exact fixed annual pricing with zero peak-season hotel inflation—built for couples, families, and discerning international groups.',
      mostPopular: 'Most Popular',
      selectPlan: 'Choose Plan',
      upToTravellers: 'Up to',
      offSuffix: 'OFF',
      testimonialsTitle: 'Voices from Our Travellers',
      testimonialsSubtitle: 'Real journeys hosted across Darjeeling, Kashmir, and Goa.',
    },
    booking: {
      kicker: 'Multilingual Reservation Desk',
      title: 'Plan & Confirm Your India Journey',
      subtitle:
        'Submit your membership enrollment or single-tour reservation with transparent multi-currency totals and instant saved vouchers.',
      modeMembership: 'Annual Membership',
      modeSingle: 'Single International Tour',
      selectTier: 'Membership Tier',
      selectDestination: 'Destination Region',
      travellersLabel: 'Travellers',
      departureDateLabel: 'Preferred Departure Date',
      fullNameLabel: 'Lead Traveller Full Name',
      emailLabel: 'Email for Voucher Delivery',
      phoneLabel: 'Phone / WhatsApp (with country code)',
      countryLabel: 'Country of Residence',
      guideLangLabel: 'Preferred Tour Language',
      dietaryLabel: 'Dietary Preference (optional)',
      specialRequestsLabel: 'Special Requests / Arrival Flight (optional)',
      addOnsTitle: 'International Concierge Enhancements',
      addonGuide: 'Private Multilingual Cultural Guide',
      addonAirport: 'VIP Airport Meet & Greet Transfer',
      addonRitual: 'Guided Temple Etiquette & Offering Pass',
      summaryTitle: 'Live Reservation Summary',
      basePrice: 'Base Value',
      membershipDiscount: 'Annual Club Savings',
      addOnsSubtotal: 'Concierge Enhancements',
      totalDueNow: 'Estimated Total',
      annualTripPayable: 'Annual Tour Balance',
      perTraveller: 'Avg. per Traveller',
      submitBtn: 'Confirm Reservation Request',
      zeroSurgeNote: 'Zero peak-season surcharge guaranteed. Instant voucher saved locally.',
      voucherHeading: 'Reservation Voucher Confirmed',
      voucherSubheading: 'Present this reference code to your Divine Destinies India concierge upon confirmation.',
      printVoucher: 'Print Voucher',
      newBooking: 'Create Another Booking',
      savedBookingsTitle: 'Saved Reservations',
      noSavedBookings: 'Your confirmed reservations will appear here for easy return access.',
      cancelBooking: 'Cancel',
      statusConfirmed: 'Confirmed Inquiry',
      statusCancelled: 'Cancelled',
    },
    footer: {
      tagline: 'Curated sacred, heritage, and luxury India journeys welcoming travellers from around the world.',
      officeHeading: 'Head Office & Concierge',
      linksHeading: 'Explore',
      hoursHeading: 'Operating Hours',
      rights: 'Divine Destinies India. All rights reserved.',
    },
  },

  es: {
    langName: 'Español',
    nativeLabel: 'ES',
    nav: {
      temples: 'Templos 3D',
      map: 'Mapa Cultural',
      destinations: 'Destinos',
      memberships: 'Membresías',
      stories: 'Relatos',
      bookCta: 'Reservar Viaje',
    },
    hero: {
      kicker: 'Patrimonio Sagrado y Lujo Anual',
      headline: 'Descubre la India Eterna en Calma Dorada',
      subtitle:
        'Viajes de lujo de 3 a 5 días por Cachemira, Darjeeling, Sikkim, Rajastán, Goa y Kerala para viajeros internacionales—sin sobrecargos de temporada y con chofer privado.',
      primaryCta: 'Reservar Tu Viaje',
      secondaryCta: 'Explorar Mapa Cultural',
      internationalLabel: 'Preferencias Internacionales',
      currencyLabel: 'Moneda',
      languageLabel: 'Idioma',
      controlsHide: 'Ocultar Controles 3D',
      controlsShow: 'Mostrar Controles 3D',
      lightingLabel: 'Luz',
      moodDawn: 'Amanecer Azafrán',
      moodGolden: 'Mediodía Dorado',
      moodDusk: 'Atardecer Sagrado',
      viewHero: 'Frente',
      viewElevated: 'Aérea',
      viewSanctum: 'Detalle',
      rotateHint: 'Arrastra para girar 360°',
      keyNotesTitle: 'Elementos Arquitectónicos',
    },
    mapSection: {
      kicker: 'Atlas Cultural Interactivo',
      title: 'Geografía Sagrada de la India',
      subtitle:
        'Pulsa cualquier marcador dorado para descubrir templos, mejor época, etiqueta cultural e itinerario detallado.',
      legendRoute: 'Ruta Patrimonial',
      legendSite: 'Destino Curado',
      bestSeasonLabel: 'Mejor Época',
      sacredSiteLabel: 'Santuario Emblemático',
      etiquetteTitle: 'Etiqueta para Visitantes',
      highlightsTitle: 'Destacados',
      reserveBtn: 'Reservar Esta Región',
      inspect3DBtn: 'Ver Templo en 3D',
    },
    destinations: {
      kicker: 'Paquetes Insignia',
      title: 'Seis Regiones Emblemáticas',
      subtitle:
        'Cada itinerario incluye hoteles selectos, desayuno y cena gourmet, vehículo privado con A/C y visitas guiadas.',
      filterAll: 'Todas',
      filterHimalayan: 'Himalaya',
      filterHeritage: 'Patrimonio Real',
      filterCoastal: 'Costa y Canales',
      viewItinerary: 'Ver Itinerario',
      hideItinerary: 'Ocultar Itinerario',
      bookThis: 'Reservar Tour',
      fromLabel: 'Tour individual desde',
    },
    howItWorks: {
      kicker: 'Experiencia Sin Fronteras',
      title: 'Cómo Funciona Tu Membresía',
      steps: [
        { num: '01', title: 'Adquiere Membresía', desc: 'Elige Silver, Gold o Platinum con tarifa fija anual y activación digital inmediata.' },
        { num: '02', title: 'Elige Destino y Fechas', desc: 'Selecciona región, fecha de salida, idioma del guía y acompañantes.' },
        { num: '03', title: 'Saldo de Viaje Cero', desc: 'Tu cupo anual cubre estancia, comidas y traslados privados sin recargos.' },
        { num: '04', title: 'Disfruta la India', desc: 'Recibe tus bonos y encuentra a tu anfitrión dedicado al aterrizar.' },
      ],
    },
    membership: {
      kicker: 'Club Anual de Viajes',
      title: 'Planes Anuales Garantizados',
      subtitle: 'Tarifas transparentes sin inflación hotelera para parejas, familias y grupos internacionales.',
      mostPopular: 'Más Popular',
      selectPlan: 'Elegir Plan',
      upToTravellers: 'Hasta',
      offSuffix: 'DTO',
      testimonialsTitle: 'Voces de Nuestros Viajeros',
      testimonialsSubtitle: 'Experiencias reales en Darjeeling, Cachemira y Goa.',
    },
    booking: {
      kicker: 'Central de Reservas Multilingüe',
      title: 'Planifica y Confirma Tu Viaje',
      subtitle: 'Inscríbete a una membresía o solicita un tour individual con conversión de moneda en vivo.',
      modeMembership: 'Membresía Anual',
      modeSingle: 'Tour Individual',
      selectTier: 'Nivel de Membresía',
      selectDestination: 'Región de Destino',
      travellersLabel: 'Viajeros',
      departureDateLabel: 'Fecha Preferida de Salida',
      fullNameLabel: 'Nombre Completo del Titular',
      emailLabel: 'Correo para el Bono',
      phoneLabel: 'Teléfono / WhatsApp',
      countryLabel: 'País de Residencia',
      guideLangLabel: 'Idioma Preferido del Guía',
      dietaryLabel: 'Preferencia Alimentaria (opcional)',
      specialRequestsLabel: 'Solicitudes Especiales (opcional)',
      addOnsTitle: 'Servicios Internacionales Opcionales',
      addonGuide: 'Guía Cultural Privado Multilingüe',
      addonAirport: 'Bienvenida VIP en Aeropuerto',
      addonRitual: 'Pase de Etiqueta y Ofrenda en Templo',
      summaryTitle: 'Resumen de Reserva',
      basePrice: 'Valor Base',
      membershipDiscount: 'Ahorro Anual',
      addOnsSubtotal: 'Servicios Extra',
      totalDueNow: 'Total Estimado',
      annualTripPayable: 'Saldo del Viaje Anual',
      perTraveller: 'Promedio por Viajero',
      submitBtn: 'Confirmar Solicitud de Reserva',
      zeroSurgeNote: 'Cero recargos de temporada alta. Bono guardado localmente.',
      voucherHeading: 'Bono de Reserva Confirmado',
      voucherSubheading: 'Presenta este código a tu conserje de Divine Destinies India.',
      printVoucher: 'Imprimir Bono',
      newBooking: 'Nueva Reserva',
      savedBookingsTitle: 'Reservas Guardadas',
      noSavedBookings: 'Tus reservas confirmadas aparecerán aquí.',
      cancelBooking: 'Cancelar',
      statusConfirmed: 'Solicitud Confirmada',
      statusCancelled: 'Cancelada',
    },
    footer: {
      tagline: 'Viajes sagrados, culturales y de lujo por la India para visitantes de todo el mundo.',
      officeHeading: 'Sede y Conserjería',
      linksHeading: 'Explorar',
      hoursHeading: 'Horario de Atención',
      rights: 'Divine Destinies India. Todos los derechos reservados.',
    },
  },

  fr: {
    langName: 'Français',
    nativeLabel: 'FR',
    nav: {
      temples: 'Temples 3D',
      map: 'Carte Culturelle',
      destinations: 'Destinations',
      memberships: 'Abonnements',
      stories: 'Témoignages',
      bookCta: 'Réserver',
    },
    hero: {
      kicker: 'Patrimoine Sacré & Luxe Annuel',
      headline: 'Découvrez l’Inde Éternelle en Lumière Dorée',
      subtitle:
        'Voyages raffinés de 3 à 5 jours au Cachemire, Darjeeling, Sikkim, Rajasthan, Goa et Kerala pour les voyageurs internationaux—sans majoration saisonnière et avec chauffeur privé.',
      primaryCta: 'Réserver Votre Voyage',
      secondaryCta: 'Explorer la Carte',
      internationalLabel: 'Préférences Internationales',
      currencyLabel: 'Devise',
      languageLabel: 'Langue',
      controlsHide: 'Masquer les Contrôles 3D',
      controlsShow: 'Afficher les Contrôles 3D',
      lightingLabel: 'Lumière',
      moodDawn: 'Aube Safran',
      moodGolden: 'Midi Doré',
      moodDusk: 'Crépuscule Sacré',
      viewHero: 'Face',
      viewElevated: 'Aérienne',
      viewSanctum: 'Détail',
      rotateHint: 'Glisser pour pivoter à 360°',
      keyNotesTitle: 'Éléments Architecturaux',
    },
    mapSection: {
      kicker: 'Atlas Culturel Interactif',
      title: 'Géographie Sacrée de l’Inde',
      subtitle:
        'Cliquez sur chaque repère doré pour explorer l’héritage des temples, la meilleure saison et l’étiquette culturelle.',
      legendRoute: 'Route du Patrimoine',
      legendSite: 'Destination',
      bestSeasonLabel: 'Meilleure Saison',
      sacredSiteLabel: 'Site Sacré',
      etiquetteTitle: 'Étiquette des Visiteurs',
      highlightsTitle: 'Points Forts',
      reserveBtn: 'Réserver Cette Région',
      inspect3DBtn: 'Voir le Temple 3D',
    },
    destinations: {
      kicker: 'Itinéraires Signature',
      title: 'Six Régions Emblématiques',
      subtitle: 'Hôtels de charme, demi-pension gastronomique, véhicule privé climatisé et visites accompagnées.',
      filterAll: 'Toutes',
      filterHimalayan: 'Himalaya',
      filterHeritage: 'Patrimoine Royal',
      filterCoastal: 'Côte & Lagunes',
      viewItinerary: 'Voir l’Itinéraire',
      hideItinerary: 'Masquer l’Itinéraire',
      bookThis: 'Réserver',
      fromLabel: 'Circuit dès',
    },
    howItWorks: {
      kicker: 'Sérénité Internationale',
      title: 'Comment Fonctionne l’Abonnement',
      steps: [
        { num: '01', title: 'Choisir l’Abonnement', desc: 'Silver, Gold ou Platinum à tarif annuel fixe sans surprise.' },
        { num: '02', title: 'Sélectionner Dates', desc: 'Choisissez la région, les dates et la langue du guide.' },
        { num: '03', title: 'Solde de Voyage Nul', desc: 'Hôtel, repas quotidiens et chauffeur sont déjà couverts.' },
        { num: '04', title: 'Vivre l’Inde', desc: 'Accueil dédié dès votre arrivée en Inde avec vos bons.' },
      ],
    },
    membership: {
      kicker: 'Club Annuel de Voyages',
      title: 'Formules Annuelles Garanties',
      subtitle: 'Tarifs transparents sans hausse de haute saison pour couples, familles et groupes internationaux.',
      mostPopular: 'Le Plus Choisi',
      selectPlan: 'Choisir',
      upToTravellers: 'Jusqu’à',
      offSuffix: 'REMISE',
      testimonialsTitle: 'Paroles de Voyageurs',
      testimonialsSubtitle: 'Séjours authentiques à Darjeeling, au Cachemire et à Goa.',
    },
    booking: {
      kicker: 'Bureau de Réservation Multilingue',
      title: 'Planifiez Votre Séjour en Inde',
      subtitle: 'Adhérez au club annuel ou réservez un circuit unique avec estimation en direct.',
      modeMembership: 'Abonnement Annuel',
      modeSingle: 'Circuit Unique',
      selectTier: 'Formule',
      selectDestination: 'Destination',
      travellersLabel: 'Voyageurs',
      departureDateLabel: 'Date de Départ Souhaitée',
      fullNameLabel: 'Nom Complet du Voyageur Principal',
      emailLabel: 'E-mail pour le Bon',
      phoneLabel: 'Téléphone / WhatsApp',
      countryLabel: 'Pays de Résidence',
      guideLangLabel: 'Langue du Guide',
      dietaryLabel: 'Régime Alimentaire (optionnel)',
      specialRequestsLabel: 'Demandes Spéciales (optionnel)',
      addOnsTitle: 'Options Conciergerie Internationale',
      addonGuide: 'Guide Culturel Privé Multilingue',
      addonAirport: 'Accueil VIP à l’Aéroport',
      addonRitual: 'Accompagnement Offrande & Temple',
      summaryTitle: 'Récapitulatif',
      basePrice: 'Tarif de Base',
      membershipDiscount: 'Économie Annuelle',
      addOnsSubtotal: 'Options',
      totalDueNow: 'Total Estimé',
      annualTripPayable: 'Solde du Voyage Annuel',
      perTraveller: 'Par Voyageur',
      submitBtn: 'Confirmer la Demande',
      zeroSurgeNote: 'Aucun supplément haute saison. Bon enregistré localement.',
      voucherHeading: 'Bon de Réservation Confirmé',
      voucherSubheading: 'Présentez cette référence à votre concierge Divine Destinies India.',
      printVoucher: 'Imprimer',
      newBooking: 'Nouvelle Réservation',
      savedBookingsTitle: 'Réservations Enregistrées',
      noSavedBookings: 'Vos réservations confirmées s’affichent ici.',
      cancelBooking: 'Annuler',
      statusConfirmed: 'Demande Confirmée',
      statusCancelled: 'Annulée',
    },
    footer: {
      tagline: 'Voyages sacrés et raffinés en Inde accueillant les voyageurs du monde entier.',
      officeHeading: 'Siège & Conciergerie',
      linksHeading: 'Explorer',
      hoursHeading: 'Horaires',
      rights: 'Divine Destinies India. Tous droits réservés.',
    },
  },

  de: {
    langName: 'Deutsch',
    nativeLabel: 'DE',
    nav: {
      temples: '3D-Tempel',
      map: 'Kulturkarte',
      destinations: 'Reiseziele',
      memberships: 'Mitgliedschaften',
      stories: 'Erfahrungen',
      bookCta: 'Reise buchen',
    },
    hero: {
      kicker: 'Heiliges Erbe & Jährlicher Luxus',
      headline: 'Erleben Sie das zeitlose Indien in goldener Ruhe',
      subtitle:
        'Kuratierte 3-bis-5-tägige Luxusreisen nach Kaschmir, Darjeeling, Sikkim, Rajasthan, Goa und Kerala für internationale Gäste—ohne Hochsaisonzuschläge und mit privatem Chauffeur.',
      primaryCta: 'Reise reservieren',
      secondaryCta: 'Kulturkarte öffnen',
      internationalLabel: 'Internationale Einstellungen',
      currencyLabel: 'Währung',
      languageLabel: 'Sprache',
      controlsHide: '3D-Steuerung ausblenden',
      controlsShow: '3D-Steuerung anzeigen',
      lightingLabel: 'Licht',
      moodDawn: 'Safran-Morgen',
      moodGolden: 'Goldener Mittag',
      moodDusk: 'Tempeldämmerung',
      viewHero: 'Front',
      viewElevated: 'Vogelperspektive',
      viewSanctum: 'Nahansicht',
      rotateHint: 'Ziehen zum Drehen (360°)',
      keyNotesTitle: 'Architekturelemente',
    },
    mapSection: {
      kicker: 'Interaktiver Kulturatlas',
      title: 'Heilige Geografie Indiens',
      subtitle:
        'Wählen Sie eine goldene Markierung, um Tempelarchitektur, beste Reisezeit und kulturelle Hinweise anzuzeigen.',
      legendRoute: 'Kulturroute',
      legendSite: 'Reiseziel',
      bestSeasonLabel: 'Beste Reisezeit',
      sacredSiteLabel: 'Heilige Stätte',
      etiquetteTitle: 'Hinweise für Gäste',
      highlightsTitle: 'Höhepunkte',
      reserveBtn: 'Region reservieren',
      inspect3DBtn: '3D-Tempel ansehen',
    },
    destinations: {
      kicker: 'Ausgewählte Reisen',
      title: 'Sechs ikonische Regionen Indiens',
      subtitle: 'Komfortable Resorts, Frühstück & Abendessen, privater klimatisierter Wagen und geführte Kulturbesuche.',
      filterAll: 'Alle Regionen',
      filterHimalayan: 'Himalaya',
      filterHeritage: 'Königserbe',
      filterCoastal: 'Küste & Backwaters',
      viewItinerary: 'Reiseplan ansehen',
      hideItinerary: 'Reiseplan verbergen',
      bookThis: 'Reise buchen',
      fromLabel: 'Einzelreise ab',
    },
    howItWorks: {
      kicker: 'Nahtloser Service',
      title: 'So funktioniert die Mitgliedschaft',
      steps: [
        { num: '01', title: 'Mitgliedschaft wählen', desc: 'Silver, Gold oder Platinum zum festen Jahrestarif aktivieren.' },
        { num: '02', title: 'Ziel & Termine wählen', desc: 'Reiseziel, Reisedatum, Sprache und Mitreisende festlegen.' },
        { num: '03', title: 'Null Reiseguthaben-Rest', desc: 'Unterkunft, Mahlzeiten und privater Fahrer sind bereits abgedeckt.' },
        { num: '04', title: 'Indien genießen', desc: 'Persönliche Begrüßung und Begleitung direkt bei Ankunft.' },
      ],
    },
    membership: {
      kicker: 'Jährlicher Reiseclub',
      title: 'Garantierte Jahrespläne',
      subtitle: 'Verlässliche Preise ohne Saisonaufschläge für Paare, Familien und internationale Gruppen.',
      mostPopular: 'Beliebteste Wahl',
      selectPlan: 'Plan wählen',
      upToTravellers: 'Bis zu',
      offSuffix: 'RABATT',
      testimonialsTitle: 'Stimmen unserer Gäste',
      testimonialsSubtitle: 'Echte Reiseerlebnisse aus Darjeeling, Kaschmir und Goa.',
    },
    booking: {
      kicker: 'Mehrsprachige Reservierung',
      title: 'Ihre Indienreise planen & bestätigen',
      subtitle: 'Mitgliedschaft oder Einzelreise mit sofortiger Währungsumrechnung anfragen.',
      modeMembership: 'Jahresmitgliedschaft',
      modeSingle: 'Einzelreise',
      selectTier: 'Mitgliedschaftsstufe',
      selectDestination: 'Reiseziel',
      travellersLabel: 'Reisende',
      departureDateLabel: 'Wunschtermin',
      fullNameLabel: 'Vollständiger Name',
      emailLabel: 'E-Mail für Voucher',
      phoneLabel: 'Telefon / WhatsApp',
      countryLabel: 'Wohnsitzland',
      guideLangLabel: 'Bevorzugte Sprache',
      dietaryLabel: 'Ernährungswunsch (optional)',
      specialRequestsLabel: 'Besondere Wünsche (optional)',
      addOnsTitle: 'Optionale Concierge-Leistungen',
      addonGuide: 'Privater mehrsprachiger Kulturführer',
      addonAirport: 'VIP-Flughafenbegrüßung',
      addonRitual: 'Tempel-Etikette & Opfergabe-Pass',
      summaryTitle: 'Buchungsübersicht',
      basePrice: 'Grundpreis',
      membershipDiscount: 'Club-Ersparnis',
      addOnsSubtotal: 'Zusatzleistungen',
      totalDueNow: 'Geschätzter Gesamtpreis',
      annualTripPayable: 'Jahresreise-Restbetrag',
      perTraveller: 'Pro Reisendem',
      submitBtn: 'Reservierung bestätigen',
      zeroSurgeNote: 'Garantiert ohne Hochsaisonzuschlag. Lokal gespeicherter Voucher.',
      voucherHeading: 'Reservierungsvoucher bestätigt',
      voucherSubheading: 'Bitte nennen Sie diese Referenznummer Ihrem Divine Destinies India Concierge.',
      printVoucher: 'Voucher drucken',
      newBooking: 'Weitere Buchung',
      savedBookingsTitle: 'Gespeicherte Buchungen',
      noSavedBookings: 'Ihre bestätigten Anfragen erscheinen hier.',
      cancelBooking: 'Stornieren',
      statusConfirmed: 'Bestätigte Anfrage',
      statusCancelled: 'Storniert',
    },
    footer: {
      tagline: 'Heilige und luxuriöse Indienreisen für Gäste aus aller Welt.',
      officeHeading: 'Hauptsitz & Concierge',
      linksHeading: 'Entdecken',
      hoursHeading: 'Öffnungszeiten',
      rights: 'Divine Destinies India. Alle Rechte vorbehalten.',
    },
  },

  ja: {
    langName: '日本語',
    nativeLabel: 'JA',
    nav: {
      temples: '3D寺院',
      map: '文化マップ',
      destinations: '目的地',
      memberships: 'メンバーシップ',
      stories: '体験記',
      bookCta: '旅を予約',
    },
    hero: {
      kicker: '神聖な遺産と年間ラグジュアリー旅',
      headline: '黄金の静寂に包まれる、永遠のインドへ',
      subtitle:
        '海外からの旅行者向けに厳選されたカシミール、ダージリン、シッキム、ラジャスタン、ゴア、ケララの3〜5日間の旅。ハイシーズンの追加料金なし、専属ドライバー・多言語コンシェルジュ付き。',
      primaryCta: '旅を予約する',
      secondaryCta: '文化マップを見る',
      internationalLabel: '言語・通貨設定',
      currencyLabel: '通貨',
      languageLabel: '言語',
      controlsHide: '3D操作を隠す',
      controlsShow: '3D操作を表示',
      lightingLabel: '光',
      moodDawn: 'サフランの朝焼け',
      moodGolden: '黄金の正午',
      moodDusk: '寺院の夕暮れ',
      viewHero: '正面',
      viewElevated: '俯瞰',
      viewSanctum: 'クローズアップ',
      rotateHint: 'ドラッグで360°回転',
      keyNotesTitle: '建築の特徴',
    },
    mapSection: {
      kicker: 'インタラクティブ文化地図',
      title: 'インドの神聖な地理',
      subtitle: '地図上の黄金のピンを選ぶと、寺院遺産・ベストシーズン・参拝マナー・旅程が表示されます。',
      legendRoute: '遺産ルート',
      legendSite: '厳選エリア',
      bestSeasonLabel: 'ベストシーズン',
      sacredSiteLabel: '神聖な名所',
      etiquetteTitle: '海外旅行者のマナー',
      highlightsTitle: '主な見どころ',
      reserveBtn: 'この地域を予約',
      inspect3DBtn: '3D寺院を見る',
    },
    destinations: {
      kicker: '厳選パッケージ',
      title: 'インド6大エリア',
      subtitle: '上質な宿泊・朝夕食・専用エアコン車・寺院ガイド付き。',
      filterAll: 'すべて',
      filterHimalayan: 'ヒマラヤ',
      filterHeritage: '王宮遺産',
      filterCoastal: '海とバックウォーター',
      viewItinerary: '日程を見る',
      hideItinerary: '日程を閉じる',
      bookThis: 'この旅を予約',
      fromLabel: '単発ツアー目安',
    },
    howItWorks: {
      kicker: '安心の海外サポート',
      title: '年間メンバーシップの流れ',
      steps: [
        { num: '01', title: 'プランを選択', desc: '固定料金のSilver・Gold・Platinumから選んで登録。' },
        { num: '02', title: '目的地と日程決定', desc: 'エリア、出発日、ガイド言語、人数を入力。' },
        { num: '03', title: '追加料金ゼロ', desc: '年間の宿泊・食事・専用車は会員特典でカバーされます。' },
        { num: '04', title: 'インドを満喫', desc: 'バウチャーを受け取り、現地専属ホストがお迎えします。' },
      ],
    },
    membership: {
      kicker: '年間トラベルクラブ',
      title: '保証付き年間プラン',
      subtitle: '価格変動なしの定額プラン。カップル・ご家族・グループに最適。',
      mostPopular: '人気No.1',
      selectPlan: 'このプランを選ぶ',
      upToTravellers: '最大',
      offSuffix: 'OFF',
      testimonialsTitle: 'お客様の声',
      testimonialsSubtitle: 'ダージリン、カシミール、ゴアでの実体験。',
    },
    booking: {
      kicker: '多言語予約デスク',
      title: 'インドの旅を計画・予約',
      subtitle: 'メンバーシップ登録または単発ツアー予約を通貨換算付きでお申し込みいただけます。',
      modeMembership: '年間メンバーシップ',
      modeSingle: '単発ツアー予約',
      selectTier: '会員プラン',
      selectDestination: '目的地エリア',
      travellersLabel: '旅行人数',
      departureDateLabel: 'ご希望出発日',
      fullNameLabel: '代表者お名前',
      emailLabel: 'バウチャー送付先メール',
      phoneLabel: '電話番号 / WhatsApp',
      countryLabel: 'お住まいの国',
      guideLangLabel: '希望ガイド言語',
      dietaryLabel: 'お食事の希望（任意）',
      specialRequestsLabel: '特別なご要望（任意）',
      addOnsTitle: '海外ゲスト向けオプション',
      addonGuide: '専属多言語カルチャーガイド',
      addonAirport: 'VIP空港お出迎え送迎',
      addonRitual: '寺院マナー＆お供えサポート',
      summaryTitle: '予約お見積り',
      basePrice: '基本料金',
      membershipDiscount: '会員割引',
      addOnsSubtotal: 'オプション合計',
      totalDueNow: 'お見積り合計',
      annualTripPayable: '年間旅行精算残高',
      perTraveller: '1名様あたり目安',
      submitBtn: '予約リクエストを確定',
      zeroSurgeNote: 'ハイシーズン割増ゼロ保証。バウチャーはブラウザに保存されます。',
      voucherHeading: '予約バウチャーが発行されました',
      voucherSubheading: 'コンシェルジュへこちらの予約番号をお知らせください。',
      printVoucher: 'バウチャー印刷',
      newBooking: '新しい予約を作成',
      savedBookingsTitle: '保存済みの予約',
      noSavedBookings: '確定した予約履歴がここに表示されます。',
      cancelBooking: 'キャンセル',
      statusConfirmed: '予約リクエスト完了',
      statusCancelled: 'キャンセル済み',
    },
    footer: {
      tagline: '世界中の旅行者をお迎えする、神聖で上質なインドの旅。',
      officeHeading: '本社・コンシェルジュ',
      linksHeading: 'リンク',
      hoursHeading: '営業時間',
      rights: 'Divine Destinies India. All rights reserved.',
    },
  },

  hi: {
    langName: 'हिन्दी',
    nativeLabel: 'हिन्दी',
    nav: {
      temples: '3D मंदिर',
      map: 'सांस्कृतिक मानचित्र',
      destinations: 'गंतव्य',
      memberships: 'सदस्यता',
      stories: 'अनुभव',
      bookCta: 'यात्रा बुक करें',
    },
    hero: {
      kicker: 'पावन धरोहर एवं वार्षिक लग्ज़री यात्रा',
      headline: 'स्वर्णिम शांति में दिव्य भारत का दर्शन करें',
      subtitle:
        'अंतरराष्ट्रीय यात्रियों के लिए कश्मीर, दार्जिलिंग, सिक्किम, राजस्थान, गोवा और केरल की 3 से 5 दिवसीय विशेष यात्राएँ—बिना पीक-सीज़न अतिरिक्त शुल्क, निजी वाहन और बहुभाषी सहायता के साथ।',
      primaryCta: 'अपनी यात्रा बुक करें',
      secondaryCta: 'मानचित्र देखें',
      internationalLabel: 'अंतरराष्ट्रीय भाषा व मुद्रा',
      currencyLabel: 'मुद्रा',
      languageLabel: 'भाषा',
      controlsHide: '3D नियंत्रण छिपाएँ',
      controlsShow: '3D नियंत्रण दिखाएँ',
      lightingLabel: 'प्रकाश',
      moodDawn: 'केसरी भोर',
      moodGolden: 'स्वर्णिम दोपहर',
      moodDusk: 'संध्या आरती',
      viewHero: 'मुख्य दृश्य',
      viewElevated: 'शिखर दृश्य',
      viewSanctum: 'निकट दृश्य',
      rotateHint: '360° घुमाने के लिए खींचें',
      keyNotesTitle: 'स्थापत्य विशेषताएँ',
    },
    mapSection: {
      kicker: 'इंटरएक्टिव सांस्कृतिक मानचित्र',
      title: 'भारत का पावन भूगोल',
      subtitle:
        'किसी भी स्वर्णिम चिह्न को चुनें और उस क्षेत्र की मंदिर धरोहर, उत्तम मौसम, शिष्टाचार और दैनिक यात्रा कार्यक्रम जानें।',
      legendRoute: 'धरोहर मार्ग',
      legendSite: 'प्रमुख गंतव्य',
      bestSeasonLabel: 'उत्तम समय',
      sacredSiteLabel: 'पावन स्थल',
      etiquetteTitle: 'यात्री शिष्टाचार',
      highlightsTitle: 'प्रमुख आकर्षण',
      reserveBtn: 'यह क्षेत्र बुक करें',
      inspect3DBtn: '3D मंदिर देखें',
    },
    destinations: {
      kicker: 'विशेष यात्रा पैकेज',
      title: 'भारत के छह प्रमुख क्षेत्र',
      subtitle: 'लग्ज़री होटल, प्रतिदिन नाश्ता व रात्रिभोज, निजी एसी वाहन और अनुभवी मार्गदर्शन सहित।',
      filterAll: 'सभी क्षेत्र',
      filterHimalayan: 'हिमालय',
      filterHeritage: 'शाही धरोहर',
      filterCoastal: 'तटीय व बैकवॉटर',
      viewItinerary: 'कार्यक्रम देखें',
      hideItinerary: 'कार्यक्रम छिपाएँ',
      bookThis: 'बुक करें',
      fromLabel: 'एकल यात्रा प्रारंभ',
    },
    howItWorks: {
      kicker: 'सरल अंतरराष्ट्रीय अनुभव',
      title: 'आपकी वार्षिक सदस्यता कैसे काम करती है',
      steps: [
        { num: '01', title: 'सदस्यता चुनें', desc: 'Silver, Gold या Platinum प्लान निश्चित वार्षिक शुल्क पर चुनें।' },
        { num: '02', title: 'गंतव्य व तिथियाँ चुनें', desc: 'स्थान, यात्रा तिथि, भाषा गाइड और यात्रियों की संख्या तय करें।' },
        { num: '03', title: 'शून्य अतिरिक्त यात्रा शुल्क', desc: 'आपकी वार्षिक यात्रा में होटल, भोजन व निजी वाहन शामिल होते हैं।' },
        { num: '04', title: 'दिव्य भारत का आनंद लें', desc: 'वाउचर प्राप्त करें और आगमन पर अपने टूर मैनेजर से मिलें।' },
      ],
    },
    membership: {
      kicker: 'वार्षिक हॉलिडे क्लब',
      title: 'गारंटीड वार्षिक लग्ज़री प्लान',
      subtitle: 'बिना पीक-सीज़न वृद्धि के पारदर्शी वार्षिक मूल्य—दंपतियों, परिवारों और समूहों के लिए।',
      mostPopular: 'सर्वाधिक लोकप्रिय',
      selectPlan: 'प्लान चुनें',
      upToTravellers: 'अधिकतम',
      offSuffix: 'छूट',
      testimonialsTitle: 'हमारे यात्रियों के अनुभव',
      testimonialsSubtitle: 'दार्जिलिंग, कश्मीर और गोवा की वास्तविक यात्राएँ।',
    },
    booking: {
      kicker: 'बहुभाषी बुकिंग केंद्र',
      title: 'अपनी भारत यात्रा की योजना बनाएँ',
      subtitle: 'सदस्यता या एकल अंतरराष्ट्रीय यात्रा तुरंत मुद्रा रूपांतरण के साथ बुक करें।',
      modeMembership: 'वार्षिक सदस्यता',
      modeSingle: 'एकल यात्रा',
      selectTier: 'सदस्यता प्लान',
      selectDestination: 'गंतव्य क्षेत्र',
      travellersLabel: 'यात्री संख्या',
      departureDateLabel: 'प्रस्तावित प्रस्थान तिथि',
      fullNameLabel: 'मुख्य यात्री का नाम',
      emailLabel: 'वाउचर हेतु ईमेल',
      phoneLabel: 'फ़ोन / व्हाट्सऐप',
      countryLabel: 'निवास देश',
      guideLangLabel: 'पसंदीदा गाइड भाषा',
      dietaryLabel: 'भोजन प्राथमिकता (वैकल्पिक)',
      specialRequestsLabel: 'विशेष अनुरोध (वैकल्पिक)',
      addOnsTitle: 'अतिरिक्त अंतरराष्ट्रीय सेवाएँ',
      addonGuide: 'निजी बहुभाषी सांस्कृतिक गाइड',
      addonAirport: 'वीआईपी एयरपोर्ट स्वागत व वाहन',
      addonRitual: 'मंदिर दर्शन व पूजन मार्गदर्शन',
      summaryTitle: 'बुकिंग सारांश',
      basePrice: 'मूल राशि',
      membershipDiscount: 'वार्षिक सदस्यता बचत',
      addOnsSubtotal: 'अतिरिक्त सेवाएँ',
      totalDueNow: 'अनुमानित कुल राशि',
      annualTripPayable: 'वार्षिक यात्रा देय राशि',
      perTraveller: 'प्रति यात्री औसत',
      submitBtn: 'बुकिंग अनुरोध सुरक्षित करें',
      zeroSurgeNote: 'पीक-सीज़न अतिरिक्त शुल्क नहीं। वाउचर ब्राउज़र में सहेजा जाएगा।',
      voucherHeading: 'बुकिंग वाउचर पुष्टि',
      voucherSubheading: 'पुष्टि के लिए यह संदर्भ संख्या अपने Divine Destinies India सलाहकार को बताएँ।',
      printVoucher: 'वाउचर प्रिंट करें',
      newBooking: 'नई बुकिंग करें',
      savedBookingsTitle: 'सहेजी गई बुकिंग',
      noSavedBookings: 'आपकी सहेजी गई बुकिंग यहाँ दिखाई देंगी।',
      cancelBooking: 'रद्द करें',
      statusConfirmed: 'अनुरोध सुरक्षित',
      statusCancelled: 'रद्द',
    },
    footer: {
      tagline: 'विश्वभर के यात्रियों के लिए भारत की पावन और लग्ज़री यात्राएँ।',
      officeHeading: 'मुख्यालय व सहायता',
      linksHeading: 'एक्सप्लोर करें',
      hoursHeading: 'कार्यालय समय',
      rights: 'Divine Destinies India. सर्वाधिकार सुरक्षित।',
    },
  },
};
