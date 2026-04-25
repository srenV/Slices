export const categories = [
  { id: 'all', label: 'Alle' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'antipasti', label: 'Antipasti' },
  { id: 'dolci', label: 'Dolci' },
]

export const menuItems = [
  // Pizza
  { id: 'p1', name: 'Margherita', description: 'San Marzano, fior di latte, basilico, EVO', price: 12, category: 'pizza', tag: 'Klassiker', popular: true },
  { id: 'p2', name: 'Diavola', description: 'Spicy nduja, mozzarella, chili, Calabrisch', price: 15, category: 'pizza', tag: 'Scharf', popular: false },
  { id: 'p3', name: 'Tartufo', description: 'Schwarzer Trüffel, fontina, honig, Rucola', price: 19, category: 'pizza', tag: 'Premium', popular: true },
  { id: 'p4', name: 'Quattro Formaggi', description: 'Gorgonzola, parmigiano, fontina, mozzarella', price: 16, category: 'pizza', tag: null, popular: false },
  { id: 'p5', name: 'Prosciutto e Fichi', description: 'Prosciutto di Parma, Feigen, gorgonzola, Rucola', price: 17, category: 'pizza', tag: 'Saisonal', popular: false },
  { id: 'p6', name: 'Bianca', description: 'Weißer Teig, ricotta, rosmarin, Knoblauch, Olivenöl', price: 14, category: 'pizza', tag: null, popular: false },

  // Pasta
  { id: 'pa1', name: 'Cacio e Pepe', description: 'Pecorino romano, schwarzer Pfeffer, tonnarelli', price: 14, category: 'pasta', tag: 'Klassiker', popular: true },
  { id: 'pa2', name: 'Ragù Napoletano', description: 'Lang geschmorter Rindersugo, paccheri, ricotta', price: 16, category: 'pasta', tag: null, popular: false },
  { id: 'pa3', name: 'Truffle Risotto', description: 'Arborio, schwarzer Trüffel, parmigiano, butter', price: 18, category: 'pasta', tag: 'Premium', popular: false },
  { id: 'pa4', name: 'Vongole', description: 'Venusmuscheln, weißer Wein, Knoblauch, Petersilie, linguine', price: 17, category: 'pasta', tag: null, popular: true },

  // Antipasti
  { id: 'a1', name: 'Burrata', description: 'Cremige burrata, Prosciutto, geröstete Tomaten, Basilikum', price: 14, category: 'antipasti', tag: 'Empfehlung', popular: true },
  { id: 'a2', name: 'Bruschetta Trio', description: 'Dreierlei: Tomate, Pilz, Ricotta — je 2 Stück', price: 10, category: 'antipasti', tag: null, popular: false },
  { id: 'a3', name: 'Arancini', description: 'Gebackene Reisbällchen mit ragù und mozzarella', price: 9, category: 'antipasti', tag: null, popular: false },
  { id: 'a4', name: 'Carpaccio', description: 'Rinder-Carpaccio, Rucola, Kapern, Parmesansplitter', price: 13, category: 'antipasti', tag: null, popular: false },

  // Dolci
  { id: 'd1', name: 'Tiramisù', description: 'Klassisch nach Nonnas Rezept, Mascarpone, Espresso, Kakaopulver', price: 9, category: 'dolci', tag: 'Hausgemacht', popular: true },
  { id: 'd2', name: 'Panna Cotta', description: 'Vanille-Panna Cotta, frisches Beerencoulis, Minze', price: 8, category: 'dolci', tag: null, popular: false },
  { id: 'd3', name: 'Affogato', description: 'Vanille-Gelato, heißer Espresso, Amarettini', price: 7, category: 'dolci', tag: null, popular: true },
  { id: 'd4', name: 'Cannoli Siciliani', description: 'Knusprige Teigröllchen, süße Ricotta, Pistazien, Schokotröpfchen', price: 8, category: 'dolci', tag: null, popular: false },
]

export const specials = [
  { id: 's1', name: 'Osteria Mittagstisch', price: '€22', description: 'Primo + Secondo + Dolci — Mo–Fr 11:30–14:30', icon: 'UtensilsCrossed' },
  { id: 's2', name: 'Aperitivo Hour', price: '€12', description: 'Aperol Spritz + Antipasti Teller — täglich 17–19 Uhr', icon: 'Wine' },
  { id: 's3', name: 'Familiensunday', price: '€8', description: 'Kinderpizza (bis 12J) gratis bei Familienbestellung', icon: 'Users' },
]