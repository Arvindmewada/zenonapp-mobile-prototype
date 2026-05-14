import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi" | "es" | "fr";

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    es: string;
    fr: string;
  };
}

const translations: Translations = {
  // App Name
  appName: {
    en: "ZenonApp",
    hi: "ज़ेनॉनऐप",
    es: "ZenonApp",
    fr: "ZenonApp",
  },
  tagline: {
    en: "Next-Gen Commerce",
    hi: "नेक्स्ट-जेन कॉमर्स",
    es: "Comercio de Próxima Generación",
    fr: "Commerce Nouvelle Génération",
  },
  neuralAI: {
    en: "Neural AI • Immersive Shopping",
    hi: "न्यूरल AI • इमर्सिव शॉपिंग",
    es: "IA Neural • Compras Inmersivas",
    fr: "IA Neuronale • Shopping Immersif",
  },

  // Navigation
  home: {
    en: "Home",
    hi: "होम",
    es: "Inicio",
    fr: "Accueil",
  },
  explore: {
    en: "Explore",
    hi: "एक्सप्लोर",
    es: "Explorar",
    fr: "Explorer",
  },
  profile: {
    en: "Profile",
    hi: "प्रोफाइल",
    es: "Perfil",
    fr: "Profil",
  },

  // Login Screen
  welcomeBack: {
    en: "Welcome Back",
    hi: "वापसी पर स्वागत है",
    es: "Bienvenido de Nuevo",
    fr: "Bon Retour",
  },
  signInContinue: {
    en: "Sign in to continue your vibe 🔥",
    hi: "अपनी वाइब जारी रखने के लिए साइन इन करें 🔥",
    es: "Inicia sesión para continuar tu vibra 🔥",
    fr: "Connectez-vous pour continuer votre vibe 🔥",
  },
  mobileNumber: {
    en: "Mobile Number",
    hi: "मोबाइल नंबर",
    es: "Número de Móvil",
    fr: "Numéro de Mobile",
  },
  enterMobile: {
    en: "Enter mobile number",
    hi: "मोबाइल नंबर दर्ज करें",
    es: "Ingrese número de móvil",
    fr: "Entrez le numéro de mobile",
  },
  chooseJourney: {
    en: "Choose Your Journey",
    hi: "अपनी यात्रा चुनें",
    es: "Elige tu Viaje",
    fr: "Choisissez Votre Voyage",
  },
  buyer: {
    en: "Buyer",
    hi: "खरीदार",
    es: "Comprador",
    fr: "Acheteur",
  },
  seller: {
    en: "Seller",
    hi: "विक्रेता",
    es: "Vendedor",
    fr: "Vendeur",
  },
  loginOTP: {
    en: "Login with OTP",
    hi: "OTP से लॉगिन करें",
    es: "Iniciar con OTP",
    fr: "Connexion avec OTP",
  },

  // Home Screen
  discover: {
    en: "Discover",
    hi: "डिस्कवर करें",
    es: "Descubrir",
    fr: "Découvrir",
  },
  trending: {
    en: "Trending Now",
    hi: "ट्रेंडिंग",
    es: "Tendencias",
    fr: "Tendances",
  },
  trendingSubtitle: {
    en: "What Gen Z is buying 🔥",
    hi: "जेन Z क्या खरीद रहा है 🔥",
    es: "Lo que compra la Gen Z 🔥",
    fr: "Ce que la Gen Z achète 🔥",
  },
  liveShopping: {
    en: "Live Shopping 📺",
    hi: "लाइव शॉपिंग 📺",
    es: "Compras en Vivo 📺",
    fr: "Shopping en Direct 📺",
  },
  buyNow: {
    en: "Buy Now",
    hi: "अभी खरीदें",
    es: "Comprar Ahora",
    fr: "Acheter",
  },
  startingFrom: {
    en: "Starting from",
    hi: "शुरुआत",
    es: "Desde",
    fr: "À partir de",
  },

  // Help Hub
  helpHub: {
    en: "Help Hub",
    hi: "हेल्प हब",
    es: "Centro de Ayuda",
    fr: "Centre d'Aide",
  },
  trustService: {
    en: "Trust & Service Center",
    hi: "ट्रस्ट एंड सर्विस सेंटर",
    es: "Centro de Confianza y Servicio",
    fr: "Centre de Confiance et Service",
  },
  aiConcierge: {
    en: "AI Concierge",
    hi: "AI कंसीयर्ज",
    es: "Conserje IA",
    fr: "Concierge IA",
  },
  liveSupport: {
    en: "Live Support",
    hi: "लाइव सपोर्ट",
    es: "Soporte en Vivo",
    fr: "Support en Direct",
  },
  tickets: {
    en: "Tickets",
    hi: "टिकट",
    es: "Tickets",
    fr: "Tickets",
  },
  alwaysHelp: {
    en: "Always here to help",
    hi: "मदद के लिए हमेशा यहाँ",
    es: "Siempre aquí para ayudar",
    fr: "Toujours là pour aider",
  },
  typeMessage: {
    en: "Type your message...",
    hi: "अपना संदेश टाइप करें...",
    es: "Escribe tu mensaje...",
    fr: "Tapez votre message...",
  },

  // 3D Explore
  explore3D: {
    en: "3D Explore Mode",
    hi: "3D एक्सप्लोर मोड",
    es: "Modo Explorar 3D",
    fr: "Mode Explorer 3D",
  },
  searchNeural: {
    en: "Search Neural 3D products...",
    hi: "न्यूरल 3D प्रोडक्ट्स खोजें...",
    es: "Buscar productos 3D Neural...",
    fr: "Rechercher produits 3D Neural...",
  },
  neuralProducts: {
    en: "Neural Products",
    hi: "न्यूरल प्रोडक्ट्स",
    es: "Productos Neural",
    fr: "Produits Neural",
  },
  view360: {
    en: "360° View",
    hi: "360° व्यू",
    es: "Vista 360°",
    fr: "Vue 360°",
  },

  // Profile
  savedItems: {
    en: "Saved Items",
    hi: "सेव किए गए आइटम",
    es: "Artículos Guardados",
    fr: "Articles Sauvegardés",
  },
  orderHistory: {
    en: "Order History",
    hi: "ऑर्डर हिस्ट्री",
    es: "Historial de Pedidos",
    fr: "Historique des Commandes",
  },
  settings: {
    en: "Settings",
    hi: "सेटिंग्स",
    es: "Configuración",
    fr: "Paramètres",
  },
  logout: {
    en: "Logout",
    hi: "लॉगआउट",
    es: "Cerrar Sesión",
    fr: "Déconnexion",
  },

  // Cart & Checkout
  shoppingBag: {
    en: "Shopping Bag",
    hi: "शॉपिंग बैग",
    es: "Bolsa de Compras",
    fr: "Panier",
  },
  checkout: {
    en: "Checkout",
    hi: "चेकआउट",
    es: "Pagar",
    fr: "Commander",
  },
  payment: {
    en: "Payment",
    hi: "भुगतान",
    es: "Pago",
    fr: "Paiement",
  },
  total: {
    en: "Total",
    hi: "कुल",
    es: "Total",
    fr: "Total",
  },

  // Language Selector
  selectLanguage: {
    en: "Select Language",
    hi: "भाषा चुनें",
    es: "Seleccionar Idioma",
    fr: "Choisir la Langue",
  },
  english: {
    en: "English",
    hi: "अंग्रेज़ी",
    es: "Inglés",
    fr: "Anglais",
  },
  hindi: {
    en: "Hindi",
    hi: "हिंदी",
    es: "Hindi",
    fr: "Hindi",
  },
  spanish: {
    en: "Spanish",
    hi: "स्पेनिश",
    es: "Español",
    fr: "Espagnol",
  },
  french: {
    en: "French",
    hi: "फ्रेंच",
    es: "Francés",
    fr: "Français",
  },

  // AI Chat
  aiGreeting: {
    en: "Hi! I'm your AI Concierge 🤖 How can I assist you today?",
    hi: "नमस्ते! मैं आपका AI कंसीयर्ज हूँ 🤖 आज मैं आपकी कैसे मदद कर सकता हूँ?",
    es: "¡Hola! Soy tu Conserje IA 🤖 ¿Cómo puedo ayudarte hoy?",
    fr: "Salut! Je suis votre Concierge IA 🤖 Comment puis-je vous aider aujourd'hui?",
  },
  realTimeTranslation: {
    en: "Real-time Translation",
    hi: "रियल-टाइम अनुवाद",
    es: "Traducción en Tiempo Real",
    fr: "Traduction en Temps Réel",
  },
  voiceCommand: {
    en: "Voice Command",
    hi: "वॉइस कमांड",
    es: "Comando de Voz",
    fr: "Commande Vocale",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
