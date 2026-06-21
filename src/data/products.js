export const products = [
  {
    id: "prod-1",
    name: "Royal Brass Lever Door Handle",
    price: 125.00,
    category: "door-handles",
    finish: "Gold/Brass",
    stock: 15,
    rating: 4.8,
    description: "An elegant, premium brass lever door handle featuring an ergonomic grip and heavy-duty internal spring assembly. Established design meets modern hardware excellence.",
    specs: {
      material: "Solid Brass",
      finishType: "Polished Gold/Brass Lacquered",
      warranty: "10 Years",
      compatibility: "Fits standard 35mm - 45mm thickness doors"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='55' y='40' width='20' height='120' rx='5' fill='%23C5A059'/><circle cx='65' cy='60' r='6' fill='%231A1A1A'/><circle cx='65' cy='140' r='6' fill='%231A1A1A'/><rect x='65' y='80' width='80' height='20' rx='4' fill='%23D4AF37'/><circle cx='65' cy='90' r='12' fill='%23C5A059'/></svg>"
  },
  {
    id: "prod-2",
    name: "Imperial Gold Cabinet T-Bar Pull",
    price: 45.00,
    category: "cabinet-hardware",
    finish: "Gold/Brass",
    stock: 40,
    rating: 4.7,
    description: "Upgrade your cabinets with this luxury gold T-bar drawer pull. Solid brass bar with refined knurling for a comfortable touch and elegant design.",
    specs: {
      material: "Brass",
      finishType: "Knurled Satin Gold",
      length: "150mm",
      centers: "96mm"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='90' y='40' width='20' height='120' rx='3' fill='%23C5A059'/><rect x='75' y='60' width='15' height='12' fill='%23D4AF37'/><rect x='75' y='128' width='15' height='12' fill='%23D4AF37'/></svg>"
  },
  {
    id: "prod-3",
    name: "Regent Gold Mortise Lock Handle",
    price: 185.00,
    category: "door-handles",
    finish: "Gold/Brass",
    stock: 8,
    rating: 4.9,
    description: "Classic styling for grand entry doors. High security mortise plate handle finished in beautiful polished gold lacquer, resisting tarnishing and heavy wear.",
    specs: {
      material: "Forged Brass",
      finishType: "Polished Gold/Brass",
      backset: "57mm",
      cylinderType: "Euro Profile"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='50' y='30' width='35' height='140' rx='8' fill='%23C5A059' stroke='%23D4AF37' stroke-width='2'/><circle cx='67.5' cy='75' r='14' fill='%23D4AF37'/><rect x='67.5' y='68' width='85' height='14' rx='4' fill='%23C5A059'/><path d='M67.5,115 L67.5,135 L62,145 L73,145 Z' fill='%231A1A1A'/><circle cx='67.5' cy='115' r='6' fill='%231A1A1A'/></svg>"
  },
  {
    id: "prod-4",
    name: "Sentinel Stainless Deadbolt Lock",
    price: 79.99,
    category: "security-locks",
    finish: "Silver/Chrome",
    stock: 25,
    rating: 4.6,
    description: "Grade 1 heavy-duty security deadbolt lock. Hardened steel core provides superior protection against picking, drilling, and sawing attacks.",
    specs: {
      material: "Stainless Steel",
      finishType: "Satin Chrome",
      throw: "1 inch (25.4mm)",
      securityRating: "ANSI Grade 1"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><circle cx='100' cy='100' r='50' fill='%23E5E7EB' stroke='%239CA3AF' stroke-width='4'/><circle cx='100' cy='100' r='30' fill='%23D1D5DB'/><rect x='92' y='90' width='16' height='30' rx='3' fill='%234B5563'/><circle cx='100' cy='85' r='6' fill='%234B5563'/></svg>"
  },
  {
    id: "prod-5",
    name: "Titanium Shackle Security Padlock",
    price: 55.00,
    category: "security-locks",
    finish: "Silver/Chrome",
    stock: 30,
    rating: 4.8,
    description: "All-weather heavy duty security padlock. Features a boron-carbide shackle and dual ball-bearing locking mechanism for extreme pry resistance.",
    specs: {
      material: "Solid Steel Body / Boron Shackle",
      finishType: "Chrome Plated",
      width: "55mm",
      shackleDiameter: "10mm"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><path d='M60,90 L60,60 A40,40 0 0,1 140,60 L140,90' fill='none' stroke='%239CA3AF' stroke-width='16' stroke-linecap='round'/><rect x='50' y='85' width='100' height='75' rx='10' fill='%23D1D5DB' stroke='%239CA3AF' stroke-width='4'/><circle cx='100' cy='120' r='10' fill='%234B5563'/><path d='M100,130 L100,145' stroke='%234B5563' stroke-width='6' stroke-linecap='round'/></svg>"
  },
  {
    id: "prod-6",
    name: "Aegis Biometric Smart Deadbolt",
    price: 299.00,
    category: "smart-locks",
    finish: "Silver/Chrome",
    stock: 12,
    rating: 4.9,
    description: "Enter your home keylessly using your fingerprint, custom passcodes, or mobile app. Includes auto-locking features and full integration with smart home assistants.",
    specs: {
      material: "Zinc Alloy / Tempered Glass",
      finishType: "Brushed Chrome",
      power: "4 AA Batteries (Included)",
      users: "Up to 100 Fingerprints"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='60' y='30' width='80' height='140' rx='10' fill='%231A1A1A' stroke='%239CA3AF' stroke-width='4'/><rect x='75' y='45' width='50' height='40' rx='4' fill='%230F172A'/><circle cx='100' cy='120' r='22' fill='none' stroke='%23D4AF37' stroke-width='3'/><path d='M92,120 A8,8 0 0,1 108,120' fill='none' stroke='%23D4AF37' stroke-width='2'/><path d='M88,120 A12,12 0 0,1 112,120' fill='none' stroke='%23D4AF37' stroke-width='2'/><text x='100' y='70' fill='%23C5A059' font-family='monospace' font-size='12' text-anchor='middle'>15:50</text></svg>"
  },
  {
    id: "prod-7",
    name: "Neo-Matte Black Square Lever",
    price: 95.00,
    category: "door-handles",
    finish: "Black Matte",
    stock: 20,
    rating: 4.7,
    description: "Add a bold modern accent to your home. Square rose lever handle in deep matte black. Features smooth mechanical action and a comfortable feel.",
    specs: {
      material: "Aluminium Alloy",
      finishType: "Matte Black Electroplated",
      warranty: "5 Years",
      roseSize: "65mm x 65mm"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='60' y='60' width='80' height='80' rx='8' fill='%231A1A1A'/><circle cx='100' cy='100' r='25' fill='%23374151'/><rect x='100' y='90' width='80' height='20' rx='4' fill='%231A1A1A'/></svg>"
  },
  {
    id: "prod-8",
    name: "Apex Slim Black Cabinet Pull",
    price: 28.50,
    category: "cabinet-hardware",
    finish: "Black Matte",
    stock: 50,
    rating: 4.5,
    description: "Slender and architectural, this matte black pull transforms standard cabinets into designer installations. Features a durable powder-coated black finish.",
    specs: {
      material: "Stainless Steel",
      finishType: "Powder Coated Black",
      length: "220mm",
      centers: "192mm"
    },
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><rect x='50' y='92' width='100' height='16' rx='2' fill='%231A1A1A'/><rect x='60' y='108' width='12' height='20' fill='%23374151'/><rect x='128' y='108' width='12' height='20' fill='%23374151'/></svg>"
  }
];
