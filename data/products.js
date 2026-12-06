// Data Produk — Menggunakan aset gambar lokal hasil pemindaian folder Assets/
window.PRODUCTS = [
  {
    id: "melina-abaya",
    name: "Melina Abaya Dress",
    category: "Dress & Abaya",
    price: 215000,
    originalPrice: 249000,
    badge: "Terlaris",
    createdAt: "2026-11-28",
    images: [
      "Assets/Melina Abaya Dress.jpg"
    ],
    variants: [
      { name: "Earth Mocca", hex: "#8C6239", imageIndex: 0 },
      { name: "Hitam Elegan", hex: "#1F2937", imageIndex: 0 }
    ],
    sizes: ["S", "M", "L", "XL"],
    material: "Crinkle Airflow Premium (Jatuh, Adem, Tidak Mudah Kusut)",
    description:
      "Abaya dress berpotongan longgar dan anggun untuk acara formal, pengajian, maupun busana harian. Dilengkapi resleting depan (busui friendly) dan lengan wudhu friendly.",
    sizeChart: [
      { size: "S", ld: "98 cm", lp: "—", panjang: "135 cm" },
      { size: "M", ld: "104 cm", lp: "—", panjang: "138 cm" },
      { size: "L", ld: "110 cm", lp: "—", panjang: "140 cm" },
      { size: "XL", ld: "116 cm", lp: "—", panjang: "142 cm" }
    ]
  },
  {
    id: "mukena-lisa-princes",
    name: "Mukena Lisa Princes",
    category: "Mukena",
    price: 195000,
    originalPrice: 225000,
    badge: "Baru",
    createdAt: "2026-11-27",
    images: [
      "Assets/Mukena Lisa Princes/0a06967c-62d3-42a1-a251-d9a6a5c366fa.jpg",
      "Assets/Mukena Lisa Princes/2c70ca9d-ebe4-4ac8-a3cf-52060f14ebb7.jpg",
      "Assets/Mukena Lisa Princes/8370b184-b11a-45fd-b663-a5ed68afc28e (1).jpg",
      "Assets/Mukena Lisa Princes/ffee9c5c-e371-4868-92be-455386c7c1d1.jpg"
    ],
    variants: [
      { name: "Varian 1", hex: "#D6C5B3", imageIndex: 0 },
      { name: "Varian 2", hex: "#A47551", imageIndex: 1 },
      { name: "Varian 3", hex: "#7E8C7D", imageIndex: 2 },
      { name: "Varian 4", hex: "#C8A6A6", imageIndex: 3 }
    ],
    sizes: ["All Size (Dewasa)"],
    material: "Rayon Silk / Katun Mikro Premium (Halus, Sejuk, Tidak Menerawang)",
    description:
      "Mukena dewasa dengan aksen renda lembut dan potongan wajah nyaman tanpa karet ketat di dahi. Sudah termasuk tas mukena serasi yang praktis dibawa bepergian.",
    sizeChart: [
      { size: "All Size", ld: "Atasan Depan 120 cm", lp: "Rok 60–130 cm", panjang: "Rok 115 cm" }
    ]
  },
  {
    id: "atasan-motif-casual",
    name: "Atasan Motif / Casual",
    category: "Atasan",
    price: 125000,
    originalPrice: null,
    badge: "Baru",
    createdAt: "2026-11-26",
    images: [
      "Assets/Atasan/77d4eb8b-16dc-4109-af37-e1b576ea60ce.jpg",
      "Assets/Atasan/abe4a817-2406-44bd-add7-a8a64028094f.jpg",
      "Assets/Atasan/dca99967-6bee-422f-99a3-10a33e9d3366.jpg",
      "Assets/Atasan/ec37bccc-18ef-4157-854b-b2dd7501d322.jpg"
    ],
    variants: [
      { name: "Motif / Warna 1", hex: "#8C6239", imageIndex: 0 },
      { name: "Motif / Warna 2", hex: "#B59A84", imageIndex: 1 },
      { name: "Motif / Warna 3", hex: "#5F6F65", imageIndex: 2 },
      { name: "Motif / Warna 4", hex: "#374151", imageIndex: 3 }
    ],
    sizes: ["All Size", "M", "L", "XL"],
    material: "Katun Rayon Premium (Adem, Menyerap Keringat, Nyaman Seharian)",
    description:
      "Koleksi atasan wanita motif dan casual yang mudah dipadukan dengan celana kulot maupun rok. Potongan rapi, nyaman dipakai kerja, santai, atau acara keluarga.",
    sizeChart: [
      { size: "M", ld: "100 cm", lp: "—", panjang: "66 cm" },
      { size: "L", ld: "106 cm", lp: "—", panjang: "68 cm" },
      { size: "XL", ld: "112 cm", lp: "—", panjang: "70 cm" },
      { size: "All Size", ld: "108 cm", lp: "—", panjang: "68 cm" }
    ]
  },
  {
    id: "celana-mocci",
    name: "Celana Mocci",
    category: "Celana & Kulot",
    price: 110000,
    originalPrice: 135000,
    badge: "Diskon",
    createdAt: "2026-11-25",
    images: [
      "Assets/Celana Mocci/77dc45e4-7dda-4fc9-ac82-d57151cc8bf8.jpg",
      "Assets/Celana Mocci/92ace43b-06cf-4530-83f4-1714de6da105.jpg",
      "Assets/Celana Mocci/aae75619-212d-4d21-a9a2-719641d58363.jpg",
      "Assets/Celana Mocci/c67c3c19-ef46-4951-8121-4140feb57f1d.jpg"
    ],
    variants: [
      { name: "Warna 1", hex: "#A47551", imageIndex: 0 },
      { name: "Warna 2", hex: "#C8B8A6", imageIndex: 1 },
      { name: "Warna 3", hex: "#6B5B4D", imageIndex: 2 },
      { name: "Warna 4", hex: "#1F2937", imageIndex: 3 }
    ],
    sizes: ["All Size", "L", "XL"],
    material: "Scuba / Katun Stretch Premium (Elastis, Rapi, Tidak Nerawang)",
    description:
      "Celana Mocci berpotongan nyaman dengan pinggang karet elastis dan saku fungsional. Memberi tampilan rapi untuk aktivitas harian maupun semi-formal.",
    sizeChart: [
      { size: "All Size", ld: "—", lp: "68–96 cm", panjang: "94 cm" },
      { size: "L", ld: "—", lp: "72–100 cm", panjang: "96 cm" },
      { size: "XL", ld: "—", lp: "78–108 cm", panjang: "98 cm" }
    ]
  },
  {
    id: "kulot-barel",
    name: "Kulot Barel",
    category: "Celana & Kulot",
    price: 118000,
    originalPrice: null,
    badge: "Terlaris",
    createdAt: "2026-11-24",
    images: [
      "Assets/Kulot Barel/18c15276-765e-47ea-a159-44c92c973016.jpg",
      "Assets/Kulot Barel/1db82435-e807-4879-846e-54aebf4f9e43.jpg",
      "Assets/Kulot Barel/2dc0f627-dd71-438e-9857-d1e550f19eef.jpg",
      "Assets/Kulot Barel/a74a0843-7530-4d77-ad70-19d7682ca837.jpg",
      "Assets/Kulot Barel/f1d11d38-657b-4267-a74a-6ce35442504c.jpg"
    ],
    variants: [
      { name: "Warna 1", hex: "#8C6239", imageIndex: 0 },
      { name: "Warna 2", hex: "#D2C3B2", imageIndex: 1 },
      { name: "Warna 3", hex: "#7A746E", imageIndex: 2 },
      { name: "Warna 4", hex: "#5A6B5C", imageIndex: 3 },
      { name: "Warna 5", hex: "#1F2937", imageIndex: 4 }
    ],
    sizes: ["All Size", "L", "XL"],
    material: "Linen Crinkle / Katun Twill Ringan (Adem, Jatuh, Leluasa)",
    description:
      "Kulot Barel dengan siluet lebar modern yang nyaman bergerak dan tidak membentuk lekuk tubuh. Pinggang karet elastis cocok untuk berbagai bentuk badan.",
    sizeChart: [
      { size: "All Size", ld: "—", lp: "68–98 cm", panjang: "96 cm" },
      { size: "L", ld: "—", lp: "72–102 cm", panjang: "98 cm" },
      { size: "XL", ld: "—", lp: "78–110 cm", panjang: "100 cm" }
    ]
  }
];
