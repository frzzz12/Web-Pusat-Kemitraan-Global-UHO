// SAMPLE DUMMY DATA. Replace with official UHO professor & associate professor profiles.
// When an author's SINTA ID is available, set `sintaId` (e.g. '6012345') so `sintaUrl(r)`
// opens their direct SINTA profile; otherwise it opens a SINTA author search for their name.

export const researchers = [
  {
    id: 1,
    name: 'Prof. Dr. Ir. Hasniati Rahim, M.Sc.',
    sortName: 'Hasniati Rahim',
    rank: 'Professor',
    degree: 'Dr. (Marine Ecology), Kyushu University',
    faculty: 'Fisheries and Marine Science',
    department: 'Marine Science',
    lab: 'Coral Reef and Coastal Ecology Laboratory',
    email: 'hasniati.rahim@uho.ac.id',
    researchField: 'Marine & Coastal Sciences',
    themes: ['Coral reef ecology', 'Marine biodiversity', 'Coastal management'],
    keywords: ['Coral bleaching', 'Wakatobi National Park', 'Reef restoration', 'Benthic monitoring', 'Marine protected areas'],
    sdgs: [
      { code: 'SDG 14', title: 'Life Below Water' },
      { code: 'SDG 13', title: 'Climate Action' },
    ],
    summary:
      'Studies coral reef resilience, bleaching recovery, and benthic community dynamics across the Wakatobi archipelago and Kendari Bay, advising regional authorities on marine protected area zoning.',
    academicBackground: [
      { period: '2006 - 2010', degree: 'Ph.D. in Marine Environmental Science', institution: 'Kyushu University, Japan' },
      { period: '1999 - 2002', degree: 'M.Sc. in Marine Biology', institution: 'Universitas Hasanuddin, Indonesia' },
      { period: '1992 - 1997', degree: 'Ir. in Marine Science', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Thermal Stress Resilience of Acropora Communities in Wakatobi Coral Triangle', role: 'Principal Investigator', sponsor: 'Kemdiktisaintek Fundamental Research Grant' },
      { period: '2022 - 2024', title: 'Community-Led Reef Rehabilitation & Coastal Livelihood Integration in Southeast Sulawesi', role: 'Co-Investigator', sponsor: 'UHO - RIHN Japan Collaborative Grant' },
    ],
    papers: [
      { year: 2025, authors: 'Rahim, H., Tanaka, K., & Yusuf, M.', title: 'Long-term recovery trajectories of hard coral cover following thermal anomalies in Wakatobi waters', journal: 'Regional Studies in Marine Science, 78, 103412', indexing: 'Scopus Q2' },
      { year: 2023, authors: 'Rahim, H., & Aslan, L. O. M.', title: 'Spatial zoning effectiveness for artisanal reef fisheries in eastern Sulawesi', journal: 'Jurnal Ilmu dan Teknologi Kelautan Tropis, 15(2), 211-226', indexing: 'Scopus Q3 / SINTA 1' },
      { year: 2021, authors: 'Rahim, H., Sari, N., & Sato, T.', title: 'Sedimentation impacts on juvenile coral recruitment near Kendari Bay', journal: 'Marine Pollution Bulletin, 171, 112740', indexing: 'Scopus Q1' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Ekologi Terumbu Karang Kepulauan Wallacea', detail: 'UHO Press, ISBN 978-623-419-012-4' },
      { year: 2022, type: 'Copyright', title: 'Modul Monitoring Tutupan Karang Berbasis Transek Foto Bawah Air', detail: 'DJKI Kemenkumham EC00202248190' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Welcomes international co-supervision and visiting graduate fellows working on tropical reef ecology or coastal conservation.',
    },
    sintaId: null,
  },
  {
    id: 2,
    name: 'Prof. Dr. Ir. Arman Syafruddin, M.T.',
    sortName: 'Arman Syafruddin',
    rank: 'Professor',
    degree: 'Dr. (Mining Engineering), Institut Teknologi Bandung',
    faculty: 'Engineering',
    department: 'Mining Engineering',
    lab: 'Mineral Processing and Mine Reclamation Laboratory',
    email: 'arman.syafruddin@uho.ac.id',
    researchField: 'Mining, Earth & Environmental Engineering',
    themes: ['Nickel laterite processing', 'Post-mining land reclamation', 'Environmental monitoring'],
    keywords: ['Hydrometallurgy', 'Nickel laterite', 'Tailings management', 'Slope stability', 'Sustainable mining'],
    sdgs: [
      { code: 'SDG 9', title: 'Industry, Innovation and Infrastructure' },
      { code: 'SDG 15', title: 'Life on Land' },
    ],
    summary:
      'Investigates sustainable lateritic nickel extraction, bio-hydrometallurgical recovery, and topsoil rehabilitation across post-mining concessions in Southeast and Central Sulawesi.',
    academicBackground: [
      { period: '2008 - 2012', degree: 'Dr. in Mining Engineering', institution: 'Institut Teknologi Bandung, Indonesia' },
      { period: '2001 - 2003', degree: 'M.T. in Metallurgical Engineering', institution: 'Institut Teknologi Bandung, Indonesia' },
      { period: '1994 - 1999', degree: 'Ir. in Mining Engineering', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Low-Acid Atmospheric Leaching of Limonite Nickel Ore Using Organic Chelating Agents', role: 'Principal Investigator', sponsor: 'LPDP RISPRO Industry Collaboration' },
      { period: '2023 - 2025', title: 'Geotechnical Slope Monitoring and Revegetation Index on Ultramafic Mine Spoils', role: 'Principal Investigator', sponsor: 'UHO - Mining Industry Consortium' },
    ],
    papers: [
      { year: 2025, authors: 'Syafruddin, A., & Pratama, F.', title: 'Organic acid leaching kinetics of Southeast Sulawesi limonite nickel ores', journal: 'Hydrometallurgy, 224, 106218', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Syafruddin, A., & Wibowo, R.', title: 'Slope stability assessment of lateritic nickel benches under tropical rainfall', journal: 'Jurnal Rekayasa Sipil dan Pertambangan, 11(1), 44-58', indexing: 'SINTA 4' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Patent', title: 'Komposisi Media Reklamasi Lahan Pasca Tambang Nikel Berbasis Kompos Sagu', detail: 'Paten Sederhana IDS000007412' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Open to industry-linked doctoral co-supervision on mineral processing and environmental mine closure.',
    },
    sintaId: null,
  },
  {
    id: 3,
    name: 'Dr. Ir. Wa Ode Sitti Nurjana, M.P.',
    sortName: 'Wa Ode Sitti Nurjana',
    rank: 'Associate Professor',
    degree: 'Dr. (Agronomy), IPB University',
    faculty: 'Agriculture',
    department: 'Agrotechnology',
    lab: 'Tropical Crop Physiology and Post-Harvest Laboratory',
    email: 'nurjana.agrotek@uho.ac.id',
    researchField: 'Agricultural & Food Sciences',
    themes: ['Sago agronomy', 'Tropical food crops', 'Post-harvest technology'],
    keywords: ['Metroxylon sagu', 'Local food security', 'Starch modification', 'Upland rice', 'Soil fertility'],
    sdgs: [
      { code: 'SDG 2', title: 'Zero Hunger' },
      { code: 'SDG 12', title: 'Responsible Consumption and Production' },
    ],
    summary:
      'Focuses on sago palm (Metroxylon sagu) cultivation, drought-tolerant upland rice, and value-added post-harvest starch processing in collaboration with rural farming groups in Konawe and Muna.',
    academicBackground: [
      { period: '2011 - 2015', degree: 'Dr. in Agronomy and Horticulture', institution: 'IPB University, Indonesia' },
      { period: '2004 - 2006', degree: 'M.P. in Crop Science', institution: 'Universitas Hasanuddin, Indonesia' },
      { period: '1997 - 2002', degree: 'S.P. in Agrotechnology', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Starch Yield Optimization and Shelf-Life Improvement of Traditional Sago Processing', role: 'Principal Investigator', sponsor: 'BRIN - UHO Regional Innovation Grant' },
      { period: '2022 - 2024', title: 'Agronomic Characterization of Local Upland Rice Germplasm in Muna Island', role: 'Principal Investigator', sponsor: 'UHO Applied Research Grant' },
    ],
    papers: [
      { year: 2024, authors: 'Nurjana, W. O. S., & Tamrin, M. R.', title: 'Physicochemical properties of modified Metroxylon sagu starch from Southeast Sulawesi peatlands', journal: 'Journal of Tropical Crop Science, 11(3), 185-194', indexing: 'Scopus Q3 / SINTA 2' },
      { year: 2022, authors: 'Nurjana, W. O. S.', title: 'Yield stability of local red upland rice cultivars under low-input cultivation', journal: 'Jurnal Agroteknos, 12(1), 19-28', indexing: 'SINTA 3' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Budidaya dan Pengolahan Sagu Berkelanjutan di Sulawesi Tenggara', detail: 'Deepublish, ISBN 978-623-02-6412-9' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English'],
      notes: 'Accepts exchange students and Master candidates researching tropical tubers, sago, and smallholder agroecology.',
    },
    sintaId: null,
  },
  {
    id: 4,
    name: 'Prof. Dr. La Ode Muhammad Aslan, S.Hut., M.Si.',
    sortName: 'La Ode Muhammad Aslan',
    rank: 'Professor',
    degree: 'Dr. (Forest Ecology), Universitas Gadjah Mada',
    faculty: 'Forestry and Environmental Science',
    department: 'Forestry',
    lab: 'Silviculture and Blue Carbon Assessment Unit',
    email: 'laode.aslan@uho.ac.id',
    researchField: 'Forestry, Ecology & Climate Change',
    themes: ['Mangrove carbon', 'Forest conservation', 'Watershed management'],
    keywords: ['Blue carbon', 'Mangrove restoration', 'REDD+', 'Tropical forest inventory', 'Biodiversity'],
    sdgs: [
      { code: 'SDG 13', title: 'Climate Action' },
      { code: 'SDG 15', title: 'Life on Land' },
    ],
    summary:
      'Quantifies above- and below-ground carbon stocks across mangrove ecosystems and lowland tropical forests in Southeast Sulawesi, partnering with conservation NGOs and coastal communities.',
    academicBackground: [
      { period: '2007 - 2011', degree: 'Dr. in Forestry Science', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '2001 - 2004', degree: 'M.Si. in Environmental Science', institution: 'Universitas Indonesia, Indonesia' },
      { period: '1994 - 1999', degree: 'S.Hut. in Forestry', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2027', title: 'Blue Carbon Stock Mapping and Mangrove Rehabilitation Models in Kendari Bay and Tiworo Strait', role: 'Principal Investigator', sponsor: 'UHO - YKAN & International Climate Initiative' },
      { period: '2023 - 2025', title: 'Permanent Sample Plots for Carbon Sequestration Monitoring in Rawa Aopa', role: 'Co-Investigator', sponsor: 'Michigan State University - UHO Joint Project' },
    ],
    papers: [
      { year: 2025, authors: 'Aslan, L. O. M., & Kasim, R. D.', title: 'Allometric biomass equations and soil organic carbon in Rhizophora-dominated mangroves of Southeast Sulawesi', journal: 'Forest Ecology and Management, 556, 121740', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Aslan, L. O. M.', title: 'Participatory mangrove restoration outcomes in coastal villages of Konawe Selatan', journal: 'Biodiversitas, 24(4), 2104-2114', indexing: 'Scopus Q2' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Copyright', title: 'Panduan Lapangan Inventarisasi Karbon Biru Ekosistem Mangrove', detail: 'DJKI Kemenkumham EC00202411203' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Experienced co-supervisor for international doctoral researchers conducting fieldwork in Wallacea.',
    },
    sintaId: null,
  },
  {
    id: 5,
    name: 'Dr. Sri Wahyuni Basri, S.Pd., M.Pd.',
    sortName: 'Sri Wahyuni Basri',
    rank: 'Associate Professor',
    degree: 'Dr. (English Language Education), Universitas Pendidikan Indonesia',
    faculty: 'Teacher Training and Education',
    department: 'English Education',
    lab: 'Language Pedagogy and Micro-Teaching Center',
    email: 'sri.wahyuni.basri@uho.ac.id',
    researchField: 'Education & Applied Linguistics',
    themes: ['Language teaching', 'Teacher education', 'Curriculum design'],
    keywords: ['TESOL', 'Pre-service teacher practicum', 'Bilingual education', 'Classroom discourse', 'SEA Teacher'],
    sdgs: [
      { code: 'SDG 4', title: 'Quality Education' },
    ],
    summary:
      'Researches pre-service English teacher preparation, communicative curriculum development in eastern Indonesian schools, and cross-border student teacher practicum coordination.',
    academicBackground: [
      { period: '2014 - 2018', degree: 'Dr. in English Education', institution: 'Universitas Pendidikan Indonesia, Indonesia' },
      { period: '2007 - 2009', degree: 'M.Pd. in English Language Studies', institution: 'Universitas Negeri Makassar, Indonesia' },
      { period: '2001 - 2005', degree: 'S.Pd. in English Education', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2025', title: 'Intercultural Competence of Pre-Service Teachers in Southeast Asian Mobility Programs', role: 'Principal Investigator', sponsor: 'UHO FKIP Research Scheme' },
    ],
    papers: [
      { year: 2024, authors: 'Basri, S. W., & Rahman, L. O. A.', title: 'Reflective journals of Indonesian student teachers during cross-border practicum', journal: 'Indonesian Journal of Applied Linguistics, 14(1), 89-102', indexing: 'Scopus Q2 / SINTA 1' },
      { year: 2022, authors: 'Basri, S. W.', title: 'Task-based speaking instruction in secondary schools across coastal Southeast Sulawesi', journal: 'Jurnal Penelitian Pendidikan Insani, 19(2), 112-125', indexing: 'SINTA 3' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Practicum Handbook for Pre-Service English Teachers', detail: 'UHO Press, ISBN 978-623-419-088-9' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English'],
      notes: 'Coordinates SEA Teacher mentorship and advises Master theses in TESOL and curriculum evaluation.',
    },
    sintaId: null,
  },
  {
    id: 6,
    name: 'Prof. Dr. Andi Mappiasse, S.E., M.Si.',
    sortName: 'Andi Mappiasse',
    rank: 'Professor',
    degree: 'Dr. (Development Economics), Universitas Hasanuddin',
    faculty: 'Economics and Business',
    department: 'Development Economics',
    lab: 'Regional Economic Policy and Maritime MSME Studio',
    email: 'andi.mappiasse@uho.ac.id',
    researchField: 'Economics, Business & Governance',
    themes: ['Regional economics', 'Coastal MSMEs', 'Blue economy'],
    keywords: ['Blue economy', 'Fiscal decentralization', 'Small enterprise', 'Poverty alleviation', 'Eastern Indonesia'],
    sdgs: [
      { code: 'SDG 8', title: 'Decent Work and Economic Growth' },
      { code: 'SDG 1', title: 'No Poverty' },
    ],
    summary:
      'Analyses structural transformation in resource-rich Indonesian provinces, micro-enterprise value chains in coastal communities, and sustainable regional fiscal policy.',
    academicBackground: [
      { period: '2009 - 2013', degree: 'Dr. in Economics', institution: 'Universitas Hasanuddin, Indonesia' },
      { period: '2002 - 2004', degree: 'M.Si. in Regional Economics', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '1994 - 1999', degree: 'S.E. in Development Economics', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Value Chain Upgrading of Seaweed and Small-Scale Fisheries Enterprises in Southeast Sulawesi', role: 'Principal Investigator', sponsor: 'Bank Indonesia Regional Policy Research Grant' },
    ],
    papers: [
      { year: 2024, authors: 'Mappiasse, A.', title: 'Mining industrialization and household income inequality in eastern Indonesian districts', journal: 'Journal of Asian Finance, Economics and Business, 11(2), 55-66', indexing: 'Scopus Q3' },
      { year: 2023, authors: 'Mappiasse, A., & Latief, N.', title: 'Microcredit access and resilience among women-led coastal enterprises', journal: 'Jurnal Ekonomi Pembangunan, 21(1), 33-47', indexing: 'SINTA 2' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Ekonomi Biru dan Pembangunan Wilayah Kepulauan', detail: 'Rajawali Pers, ISBN 978-623-372-214-0' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Supervises doctoral dissertations in regional economics, natural resource governance, and MSME finance.',
    },
    sintaId: null,
  },
  {
    id: 7,
    name: 'Dr. dr. Nurhayati Latief, M.Kes.',
    sortName: 'Nurhayati Latief',
    rank: 'Associate Professor',
    degree: 'Dr. (Epidemiology), Universitas Indonesia',
    faculty: 'Public Health',
    department: 'Epidemiology',
    lab: 'Island and Coastal Public Health Surveillance Unit',
    email: 'nurhayati.latief@uho.ac.id',
    researchField: 'Medicine, Pharmacy & Public Health',
    themes: ['Child stunting', 'Maternal health', 'Tropical infectious diseases'],
    keywords: ['Stunting prevention', 'Archipelagic epidemiology', 'Malaria', 'Nutrition surveillance', 'Health policy'],
    sdgs: [
      { code: 'SDG 3', title: 'Good Health and Well-Being' },
      { code: 'SDG 6', title: 'Clean Water and Sanitation' },
    ],
    summary:
      'Investigates nutritional determinants of childhood stunting, water-borne disease risks, and maternal healthcare delivery across island and coastal settlements in Southeast Sulawesi.',
    academicBackground: [
      { period: '2013 - 2017', degree: 'Dr. in Epidemiology', institution: 'Universitas Indonesia, Indonesia' },
      { period: '2006 - 2008', degree: 'M.Kes. in Public Health', institution: 'Universitas Hasanuddin, Indonesia' },
      { period: '1997 - 2003', degree: 'dr. (Medical Doctor)', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Integrated Coastal Sanitation and Maternal Nutrition Intervention to Reduce Stunting in Konawe Kepulauan', role: 'Principal Investigator', sponsor: 'BKKBN - Kemkes Collaborative Research' },
    ],
    papers: [
      { year: 2025, authors: 'Latief, N., & Sari, D. K.', title: 'Household water access and childhood stunting prevalence in archipelagic districts of Sulawesi', journal: 'BMC Public Health, 25, 412', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Latief, N.', title: 'Barriers to antenatal care utilization among Bajau sea-nomad communities', journal: 'Kesmas: National Public Health Journal, 18(2), 98-106', indexing: 'Scopus Q3 / SINTA 1' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Copyright', title: 'Instrumen Surveilans Gizi Ibu dan Anak Wilayah Pesisir', detail: 'DJKI Kemenkumham EC00202409812' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)'],
      languages: ['Indonesian', 'English'],
      notes: 'Supervises field epidemiology and maternal-child nutrition studies.',
    },
    sintaId: null,
  },
  {
    id: 8,
    name: 'Prof. Dr. Ir. Muh. Ridwan Tamrin, M.Si.',
    sortName: 'Muh. Ridwan Tamrin',
    rank: 'Professor',
    degree: 'Dr. (Animal Nutrition), IPB University',
    faculty: 'Animal Husbandry',
    department: 'Animal Science',
    lab: 'Ruminant Nutrition and Feed Biotechnology Laboratory',
    email: 'ridwan.tamrin@uho.ac.id',
    researchField: 'Agricultural & Food Sciences',
    themes: ['Bali cattle nutrition', 'Agricultural by-product feed', 'Livestock genetics'],
    keywords: ['Bali cattle', 'Ruminant feed', 'Silage fermentation', 'Agro-industrial waste', 'Smallholder farming'],
    sdgs: [
      { code: 'SDG 2', title: 'Zero Hunger' },
      { code: 'SDG 12', title: 'Responsible Consumption and Production' },
    ],
    summary:
      'Develops fermented cattle feed formulations from cocoa husks, sago waste, and cassava residues to improve Bali cattle productivity in smallholder crop-livestock systems.',
    academicBackground: [
      { period: '2007 - 2011', degree: 'Dr. in Animal Nutrition and Feed Science', institution: 'IPB University, Indonesia' },
      { period: '1999 - 2002', degree: 'M.Si. in Animal Science', institution: 'IPB University, Indonesia' },
      { period: '1991 - 1996', degree: 'Ir. in Animal Husbandry', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Probiotic-Enriched Cocoa Pod Husk Silage for Sustainable Bali Cattle Fattening', role: 'Principal Investigator', sponsor: 'Kemdiktisaintek Applied Innovation Grant' },
    ],
    papers: [
      { year: 2024, authors: 'Tamrin, M. R., & Nurjana, W. O. S.', title: 'In vitro rumen digestibility of fermented sago pith waste supplemented with Leucaena', journal: 'Tropical Animal Science Journal, 47(2), 188-197', indexing: 'Scopus Q2 / SINTA 1' },
      { year: 2022, authors: 'Tamrin, M. R.', title: 'Growth performance of Bali cattle under semi-intensive grazing in Bombana savanna', journal: 'Jurnal Agribisnis dan Peternakan UHO, 8(2), 77-86', indexing: 'SINTA 4' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Patent', title: 'Formulasi Pakan Konsentrat Berbasis Limbah Kakao dan Ampas Sagu', detail: 'DJKI Paten IDP000084521' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Welcomes international collaboration on tropical ruminant nutrition and circular agro-waste feed.',
    },
    sintaId: null,
  },
  {
    id: 9,
    name: 'Dr. Drs. La Ode Abdul Rahman, M.Hum.',
    sortName: 'La Ode Abdul Rahman',
    rank: 'Associate Professor',
    degree: 'Dr. (Philology & Linguistics), Universitas Gadjah Mada',
    faculty: 'Humanities',
    department: 'Indonesian Language and Literature',
    lab: 'Buton Manuscript and Oral Tradition Archive',
    email: 'laode.rahman@uho.ac.id',
    researchField: 'Humanities, Culture & Languages',
    themes: ['Buton manuscripts', 'Austronesian languages', 'BIPA pedagogy'],
    keywords: ['Wolio script', 'Manuscript digitisation', 'Tolaki language', 'Muna oral literature', 'BIPA'],
    sdgs: [
      { code: 'SDG 4', title: 'Quality Education' },
      { code: 'SDG 11', title: 'Sustainable Cities and Communities' },
    ],
    summary:
      'Documents endangered Austronesian languages and digitises Sultanate of Buton historical manuscripts written in Wolio-Arabic script, while leading Indonesian language (BIPA) instruction for visiting students.',
    academicBackground: [
      { period: '2012 - 2016', degree: 'Dr. in Humanities (Philology)', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '2003 - 2005', degree: 'M.Hum. in Linguistics', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '1993 - 1998', degree: 'Drs. in Indonesian Literature', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2023 - 2026', title: 'Cataloguing and High-Resolution Digitisation of Sultanate of Buton Historical Manuscripts', role: 'Lead Researcher', sponsor: 'UHO - Leiden University Archival Collaboration' },
    ],
    papers: [
      { year: 2024, authors: 'Rahman, L. O. A.', title: 'Maritime law principles in 18th-century Wolio manuscripts of the Buton Sultanate', journal: 'Wacana: Journal of the Humanities of Indonesia, 25(1), 102-121', indexing: 'Scopus Q1 / SINTA 1' },
      { year: 2023, authors: 'Rahman, L. O. A., & Basri, S. W.', title: 'Cultural immersion modules in BIPA instruction for Southeast Asian exchange students', journal: 'Litera, 22(2), 145-158', indexing: 'SINTA 2' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Katalog Naskah Kuno Kesultanan Buton', detail: 'Obor Indonesia, ISBN 978-623-321-190-5' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English'],
      notes: 'Open to visiting fellows in Austronesian linguistics, philology, and Indonesian cultural studies.',
    },
    sintaId: null,
  },
  {
    id: 10,
    name: 'Prof. Dr. Rahmat Hidayat, S.Si., M.Si.',
    sortName: 'Rahmat Hidayat',
    rank: 'Professor',
    degree: 'Dr. (Organic Chemistry), Osaka University',
    faculty: 'Mathematics and Natural Sciences',
    department: 'Chemistry',
    lab: 'Natural Products and Marine Biotechnology Laboratory',
    email: 'rahmat.hidayat@uho.ac.id',
    researchField: 'Natural Sciences & Biotechnology',
    themes: ['Marine natural products', 'Bioactive compounds', 'Functional food'],
    keywords: ['Sponge metabolites', 'Antioxidant screening', 'NMR spectroscopy', 'Endophytic fungi', 'Drug discovery'],
    sdgs: [
      { code: 'SDG 3', title: 'Good Health and Well-Being' },
      { code: 'SDG 14', title: 'Life Below Water' },
    ],
    summary:
      'Isolates and elucidates novel bioactive secondary metabolites from Wallacean marine sponges, tunicates, and terrestrial medicinal plants for antibacterial and functional food applications.',
    academicBackground: [
      { period: '2008 - 2012', degree: 'Ph.D. in Chemistry', institution: 'Osaka University, Japan' },
      { period: '2002 - 2005', degree: 'M.Si. in Organic Chemistry', institution: 'Institut Teknologi Bandung, Indonesia' },
      { period: '1996 - 2001', degree: 'S.Si. in Chemistry', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Bioassay-Guided Isolation of Antimicrobial Alkaloids from Marine Sponges of Tolitoli and Wakatobi', role: 'Principal Investigator', sponsor: 'Kemdiktisaintek - SNU Joint Biotech Grant' },
    ],
    papers: [
      { year: 2025, authors: 'Hidayat, R., & Sari, D. K.', title: 'New brominated alkaloids from marine sponge Agelas sp. collected off Wakatobi reef', journal: 'Marine Drugs, 23(4), 165', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Hidayat, R.', title: 'Total phenolic content and radical scavenging activity of Sulawesi endemic Etlingera species', journal: 'Indonesian Journal of Chemistry, 23(3), 712-724', indexing: 'Scopus Q2 / SINTA 1' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Patent', title: 'Metode Ekstraksi Senyawa Bioaktif Rumput Laut Eucheuma cottonii untuk Suplemen Imunomodulator', detail: 'DJKI Paten IDS000006890' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English', 'Japanese'],
      notes: 'Welcomes international graduate students and postdocs in natural products chemistry and spectroscopy.',
    },
    sintaId: null,
  },
  {
    id: 11,
    name: 'Prof. Dr. Ir. Bambang Suprapto, M.Eng.',
    sortName: 'Bambang Suprapto',
    rank: 'Professor',
    degree: 'Dr.Eng. (Geotechnical Engineering), Tokyo Institute of Technology',
    faculty: 'Engineering',
    department: 'Civil Engineering',
    lab: 'Geotechnical and Coastal Infrastructure Laboratory',
    email: 'bambang.suprapto@uho.ac.id',
    researchField: 'Mining, Earth & Environmental Engineering',
    themes: ['Coastal geotechnics', 'Earthquake-resistant structures', 'Soft clay stabilization'],
    keywords: ['Peat stabilization', 'Nickel slag aggregate', 'Seismic hazard', 'Coastal seawall', 'Geopolymer concrete'],
    sdgs: [
      { code: 'SDG 9', title: 'Industry, Innovation and Infrastructure' },
      { code: 'SDG 11', title: 'Sustainable Cities and Communities' },
    ],
    summary:
      'Works on soft coastal clay stabilization, seismic vulnerability mapping along Sulawesi fault zones, and valorization of nickel smelter slag as sustainable road and concrete aggregate.',
    academicBackground: [
      { period: '2007 - 2011', degree: 'Dr.Eng. in Civil and Environmental Engineering', institution: 'Tokyo Institute of Technology, Japan' },
      { period: '2000 - 2002', degree: 'M.Eng. in Geotechnical Engineering', institution: 'Asian Institute of Technology, Thailand' },
      { period: '1992 - 1997', degree: 'Ir. in Civil Engineering', institution: 'Universitas Gadjah Mada, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Valorization of Ferronickel Slag for High-Durability Marine Concrete in Eastern Indonesia Ports', role: 'Principal Investigator', sponsor: 'LPDP - Ministry of Public Works Grant' },
    ],
    papers: [
      { year: 2024, authors: 'Suprapto, B., & Syafruddin, A.', title: 'Mechanical durability of geopolymer concrete incorporating Southeast Sulawesi ferronickel slag under seawater exposure', journal: 'Construction and Building Materials, 419, 135482', indexing: 'Scopus Q1' },
      { year: 2022, authors: 'Suprapto, B.', title: 'Seismic microzonation of Kendari alluvial basin using HVSR ambient vibration measurements', journal: 'Civil Engineering Dimension, 24(2), 88-96', indexing: 'Scopus Q3 / SINTA 1' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Patent', title: 'Campuran Beton Geopolimer Berbasis Terak Feronikel untuk Konstruksi Dermaga', detail: 'DJKI Paten IDP000089114' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Supervises research on coastal infrastructure, seismic engineering, and industrial slag reuse.',
    },
    sintaId: null,
  },
  {
    id: 12,
    name: 'Dr. Dian Kartika Sari, S.Farm., M.Sc., Apt.',
    sortName: 'Dian Kartika Sari',
    rank: 'Associate Professor',
    degree: 'Dr. (Pharmaceutical Sciences), Universitas Gadjah Mada',
    faculty: 'Pharmacy',
    department: 'Pharmacy',
    lab: 'Phytochemistry and Drug Delivery Laboratory',
    email: 'dian.kartika@uho.ac.id',
    researchField: 'Medicine, Pharmacy & Public Health',
    themes: ['Ethnopharmacology', 'Herbal nanoparticle delivery', 'Phytochemistry'],
    keywords: ['Wallacea medicinal plants', 'Antimalarial herbs', 'Nanoemulsion', 'Standardized extract', 'Pharmacokinetics'],
    sdgs: [
      { code: 'SDG 3', title: 'Good Health and Well-Being' },
    ],
    summary:
      'Investigates traditional medicinal plants used by Tolaki, Muna, and Buton communities, standardizing bioactive phytochemical extracts and formulating lipid-based nanocarriers.',
    academicBackground: [
      { period: '2015 - 2019', degree: 'Dr. in Pharmaceutical Sciences', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '2009 - 2011', degree: 'M.Sc. in Pharmacy', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '2003 - 2008', degree: 'S.Farm., Apt.', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Standardization and Anti-Inflammatory Nanoemulsion Formulation of Endemic Alpinia Extracts', role: 'Principal Investigator', sponsor: 'BPOM - UHO Collaborative Research' },
    ],
    papers: [
      { year: 2024, authors: 'Sari, D. K., & Hidayat, R.', title: 'Antiplasmodial activity and cytotoxicity of ethnomedicinal plants from Muna Island', journal: 'Journal of Ethnopharmacology, 326, 117945', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Sari, D. K.', title: 'Optimization of nanoemulsion formulations from Southeast Sulawesi Curcuma rhizomes', journal: 'Majalah Obat Tradisional, 28(1), 41-50', indexing: 'SINTA 2' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Copyright', title: 'Inventarisasi Etnofarmasi Tumbuhan Obat Tradisional Suku Tolaki dan Buton', detail: 'DJKI Kemenkumham EC00202431002' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English'],
      notes: 'Accepts Master students and exchange researchers interested in ethnopharmacology and herbal formulation.',
    },
    sintaId: null,
  },
  {
    id: 13,
    name: "Prof. Dr. H. Zainuddin Ma'ruf, S.H., M.H.",
    sortName: 'Zainuddin Maruf',
    rank: 'Professor',
    degree: 'Dr. (Law), Universitas Airlangga',
    faculty: 'Law',
    department: 'Law',
    lab: 'Maritime, Agrarian and Customary Law Study Center',
    email: 'zainuddin.maruf@uho.ac.id',
    researchField: 'Economics, Business & Governance',
    themes: ['Maritime law', 'Agrarian & customary rights', 'Environmental governance'],
    keywords: ['UNCLOS', 'Adat coastal rights', 'Mining regulation', 'Spatial planning', 'Marine zoning law'],
    sdgs: [
      { code: 'SDG 16', title: 'Peace, Justice and Strong Institutions' },
      { code: 'SDG 14', title: 'Life Below Water' },
    ],
    summary:
      'Researches Indonesian archipelagic maritime jurisdiction, customary sea-tenure rights (Hak Ulayat Laut) in eastern Indonesia, and legal frameworks governing mineral and coastal conservation.',
    academicBackground: [
      { period: '2007 - 2011', degree: 'Dr. in Legal Science', institution: 'Universitas Airlangga, Indonesia' },
      { period: '1999 - 2002', degree: 'M.H. in Constitutional & Maritime Law', institution: 'Universitas Airlangga, Indonesia' },
      { period: '1990 - 1995', degree: 'S.H. in Law', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Legal Recognition of Customary Coastal Tenure (Kaombo) in Regional Marine Spatial Planning', role: 'Principal Investigator', sponsor: 'ATR/BPN - UHO Legal Policy Study' },
    ],
    papers: [
      { year: 2024, authors: "Ma'ruf, Z.", title: 'Integrating customary marine tenure into provincial coastal zoning regulations in Southeast Sulawesi', journal: 'Marine Policy, 163, 106122', indexing: 'Scopus Q1' },
      { year: 2022, authors: "Ma'ruf, Z.", title: 'Corporate environmental liability in nickel mining reclamation compliance', journal: 'Yuridika, 37(3), 521-540', indexing: 'Scopus Q3 / SINTA 1' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Book', title: 'Hukum Laut Kepulauan dan Hak Masyarakat Adat Pesisir', detail: 'Sinar Grafika, ISBN 978-979-007-982-1' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Supervises doctoral research in maritime law, environmental regulation, and customary land governance.',
    },
    sintaId: null,
  },
  {
    id: 14,
    name: 'Dr. Ir. Yusuf Halim, M.Sc.',
    sortName: 'Yusuf Halim',
    rank: 'Associate Professor',
    degree: 'Ph.D. (Aquaculture), Universiti Putra Malaysia',
    faculty: 'Fisheries and Marine Science',
    department: 'Aquaculture',
    lab: 'Brackishwater and Seaweed Aquaculture Station',
    email: 'yusuf.halim@uho.ac.id',
    researchField: 'Marine & Coastal Sciences',
    themes: ['Seaweed tissue culture', 'Lobster & mud crab farming', 'Integrated multitrophic aquaculture'],
    keywords: ['Kappaphycus alvarezii', 'IMTA', 'Spiny lobster', 'Mud crab', 'Biosecurity'],
    sdgs: [
      { code: 'SDG 14', title: 'Life Below Water' },
      { code: 'SDG 2', title: 'Zero Hunger' },
    ],
    summary:
      'Works on disease-resistant Kappaphycus seaweed tissue culture, mud crab silvofishery in mangrove zones, and integrated multitrophic aquaculture systems along coastal Southeast Sulawesi.',
    academicBackground: [
      { period: '2013 - 2017', degree: 'Ph.D. in Aquaculture', institution: 'Universiti Putra Malaysia, Malaysia' },
      { period: '2006 - 2008', degree: 'M.Sc. in Mariculture', institution: 'Universitas Hasanuddin, Indonesia' },
      { period: '1999 - 2004', degree: 'S.Pi. in Aquaculture', institution: 'Universitas Halu Oleo, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Ice-Ice Disease Mitigation in Seaweed Farming Using Tissue-Cultured Seedlings', role: 'Principal Investigator', sponsor: 'UHO - Climate Foundation Collaborative Trial' },
    ],
    papers: [
      { year: 2024, authors: 'Halim, Y., & Rahim, H.', title: 'Growth rate and carrageenan yield of tissue-cultured Kappaphycus alvarezii in Tiworo Strait', journal: 'Aquaculture Reports, 36, 102091', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Halim, Y.', title: 'Mangrove-friendly mud crab fattening systems for coastal households', journal: 'Jurnal Akuakultur Indonesia, 22(1), 64-73', indexing: 'Scopus Q3 / SINTA 1' },
    ],
    booksAndIp: [
      { year: 2023, type: 'Copyright', title: 'SOP Kultur Jaringan Bibit Rumput Laut Tahan Perubahan Suhu Laut', detail: 'DJKI Kemenkumham EC00202387412' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English', 'Malay'],
      notes: 'Welcomes international students for mariculture field trials and joint aquaculture research.',
    },
    sintaId: null,
  },
  {
    id: 15,
    name: 'Prof. Dr. Ir. Ratna Dewi Kasim, M.Si.',
    sortName: 'Ratna Dewi Kasim',
    rank: 'Professor',
    degree: 'Ph.D. (Conservation Biology), Australian National University',
    faculty: 'Mathematics and Natural Sciences',
    department: 'Biology',
    lab: 'Wallacea Biodiversity and Conservation Ecology Laboratory',
    email: 'ratna.kasim@uho.ac.id',
    researchField: 'Forestry, Ecology & Climate Change',
    themes: ['Wallacea endemism', 'Anoa & Sulawesi wildlife conservation', 'Karst ecology'],
    keywords: ['Bubalus depressicornis', 'Wallacea', 'Karst biodiversity', 'Camera trapping', 'Conservation genetics'],
    sdgs: [
      { code: 'SDG 15', title: 'Life on Land' },
    ],
    summary:
      'Monitors endemic Wallacean mammals, cave karst fauna, and forest bird diversity across protected reserves such as Tanjung Peropa, Lambusango, and Rawa Aopa Watumohai.',
    academicBackground: [
      { period: '2009 - 2013', degree: 'Ph.D. in Conservation Biology', institution: 'Australian National University, Australia' },
      { period: '2001 - 2004', degree: 'M.Si. in Biology', institution: 'Universitas Indonesia, Indonesia' },
      { period: '1993 - 1998', degree: 'S.Si. in Biology', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2023 - 2026', title: 'Population Viability and Habitat Connectivity of Lowland Anoa (Bubalus depressicornis) in Southeast Sulawesi', role: 'Principal Investigator', sponsor: 'UHO - ANU & Naturevolution Expeditions' },
    ],
    papers: [
      { year: 2025, authors: 'Kasim, R. D., & Aslan, L. O. M.', title: 'Camera-trap occupancy modeling of endemic lowland anoa across fragmented karst forests', journal: 'Oryx, 59(1), 45-56', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Kasim, R. D.', title: 'Endemic cave-dwelling arthropods of the Matarombeo karst massif, Sulawesi', journal: 'Journal of Tropical Biodiversity and Biotechnology, 8(2), 78102', indexing: 'Scopus Q3 / SINTA 2' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Book', title: 'Fauna Endemik Kawasan Karst dan Hutan Wallacea Sulawesi Tenggara', detail: 'BRIN Publishing, ISBN 978-623-805-114-2' },
    ],
    supervision: {
      open: true,
      levels: ['Master (S2)', 'Doctoral (S3)'],
      languages: ['Indonesian', 'English'],
      notes: 'Experienced co-supervisor for international ecology and wildlife genetics expeditions.',
    },
    sintaId: null,
  },
  {
    id: 16,
    name: 'Dr. Muhammad Fajar Pratama, S.Kom., M.Cs.',
    sortName: 'Muhammad Fajar Pratama',
    rank: 'Associate Professor',
    degree: 'Ph.D. (Information Science), Kanazawa University',
    faculty: 'Engineering',
    department: 'Informatics Engineering',
    lab: 'Intelligent Systems and Coastal IoT Laboratory',
    email: 'fajar.pratama@uho.ac.id',
    researchField: 'Computing, AI & Remote Sensing',
    themes: ['Environmental IoT sensors', 'Remote sensing AI', 'Smart coastal logistics'],
    keywords: ['Deep learning', 'Satellite imagery', 'Mangrove mapping', 'IoT water quality', 'Edge computing'],
    sdgs: [
      { code: 'SDG 9', title: 'Industry, Innovation and Infrastructure' },
      { code: 'SDG 13', title: 'Climate Action' },
    ],
    summary:
      'Designs low-power coastal IoT sensor networks and satellite-based deep learning models to monitor mangrove cover, marine aquaculture water quality, and maritime weather hazards.',
    academicBackground: [
      { period: '2016 - 2020', degree: 'Ph.D. in Electrical Engineering and Computer Science', institution: 'Kanazawa University, Japan' },
      { period: '2011 - 2013', degree: 'M.Cs. in Computer Science', institution: 'Universitas Gadjah Mada, Indonesia' },
      { period: '2006 - 2010', degree: 'S.Kom. in Informatics', institution: 'Universitas Hasanuddin, Indonesia' },
    ],
    researchProjects: [
      { period: '2024 - 2026', title: 'Real-Time LoRaWAN Buoy Network and Sentinel-2 AI Pipeline for Seaweed Water-Quality Forecasting', role: 'Principal Investigator', sponsor: 'UHO - Kanazawa University Joint Research' },
    ],
    papers: [
      { year: 2025, authors: 'Pratama, M. F., & Sato, H.', title: 'Multimodal Sentinel-2 and SAR transformer segmentation for tropical mangrove degradation detection', journal: 'IEEE Journal of Selected Topics in Applied Earth Observations, 18, 2241-2254', indexing: 'Scopus Q1' },
      { year: 2023, authors: 'Pratama, M. F.', title: 'Solar-powered LoRaWAN sensor nodes for nearshore aquaculture monitoring in Kendari', journal: 'Register: Jurnal Ilmiah Teknologi Sistem Informasi, 9(2), 130-141', indexing: 'SINTA 2' },
    ],
    booksAndIp: [
      { year: 2024, type: 'Copyright', title: 'Perangkat Lunak Pemantau Kualitas Perairan Tambak Berbasis IoT (AquaSense-UHO)', detail: 'DJKI Kemenkumham EC00202455201' },
    ],
    supervision: {
      open: true,
      levels: ['Bachelor (S1)', 'Master (S2)'],
      languages: ['Indonesian', 'English', 'Japanese'],
      notes: 'Open for joint research, ICT credit transfer students, and co-supervision in AI and environmental sensing.',
    },
    sintaId: null,
  },
]

export const sintaUrl = (researcher) =>
  researcher.sintaId
    ? `https://sinta.kemdiktisaintek.go.id/authors/profile/${researcher.sintaId}`
    : `https://sinta.kemdiktisaintek.go.id/authors?q=${encodeURIComponent(researcher.sortName || researcher.name)}`
