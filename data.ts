// Mzansi Life Simulator — fictional South African life sim
// All brand/character names below are fictional, SA-inspired.

export const FIRST_NAMES_M = ["Sipho","Thabo","Bongani","Lwazi","Themba","Mandla","Andile","Sizwe","Jaco","Pieter","Riaan","Liam","Ethan","Tariq","Kagiso","Tshepo","Musa","Khaya","Zweli","Vusi","Lebo","Tumelo","Bafana","Sandile"];
export const FIRST_NAMES_F = ["Nomvula","Thandi","Lerato","Zinhle","Nandi","Ayanda","Palesa","Boitumelo","Refilwe","Anika","Marike","Carla","Amahle","Lindiwe","Naledi","Zanele","Buhle","Mbali","Nokuthula","Asanda","Karabo","Thando"];
export const SURNAMES = ["Nkosi","Dlamini","Mokoena","Van der Merwe","Botha","Naidoo","Pillay","Khumalo","Zulu","Mahlangu","Smit","Du Plessis","Mthembu","Sithole","Maseko","Ndlovu","Adams","Jacobs","Petersen","Tshabalala","Mabaso","Hlongwane"];

export type Background = "township" | "rural" | "suburb" | "luxury";

export const BACKGROUNDS: { id: Background; label: string; desc: string; startMoney: number; startHappy: number; startSmarts: number }[] = [
  { id: "township", label: "Township (Kasi)", desc: "Born in Soweto/Khayelitsha. Hustle from day one.", startMoney: 0, startHappy: 70, startSmarts: 35 },
  { id: "rural", label: "Rural village", desc: "Born in deep Limpopo/EC. Quiet, but no opportunities.", startMoney: 0, startHappy: 75, startSmarts: 30 },
  { id: "suburb", label: "Middle-class suburb", desc: "Born in Randburg/Pinelands. Decent start.", startMoney: 5000, startHappy: 80, startSmarts: 50 },
  { id: "luxury", label: "Luxury estate", desc: "Born in Sandton/Bishopscourt. Old money.", startMoney: 250000, startHappy: 85, startSmarts: 55 },
];

// === All 9 Provinces with cities ===

export type ProvinceData = {
  id: string;
  name: string;
  cities: { name: string; tier: "township" | "city" | "luxury" | "town"; vibe: string }[];
  colMultiplier: number;
  partyBias: Record<string, number>; // partyId -> popularity 0..100
};

export const PROVINCES: ProvinceData[] = [
  { id: "gp", name: "Gauteng", colMultiplier: 1.3, partyBias: { anc: 35, da: 28, eff: 14, mk: 8, actionsa: 6, ifp: 2, ffp: 3, pa: 2 },
    cities: [
      { name: "Johannesburg", tier: "city", vibe: "Hustle capital, M1 traffic" },
      { name: "Sandton", tier: "luxury", vibe: "Richest square mile in Africa" },
      { name: "Pretoria", tier: "city", vibe: "Jacarandas and government" },
      { name: "Soweto", tier: "township", vibe: "Vilakazi Street legacy" },
      { name: "Alexandra", tier: "township", vibe: "Alex — Madiba's first home" },
      { name: "Ekurhuleni", tier: "city", vibe: "East Rand industrial" },
    ] },
  { id: "wc", name: "Western Cape", colMultiplier: 1.2, partyBias: { da: 52, anc: 20, eff: 4, pa: 12, ffp: 3, mk: 1, actionsa: 4, ifp: 1 },
    cities: [
      { name: "Cape Town", tier: "city", vibe: "Mountain, ocean, load-shedding" },
      { name: "Camps Bay", tier: "luxury", vibe: "Atlantic seaboard money" },
      { name: "Stellenbosch", tier: "town", vibe: "Wine farms & a posh uni" },
      { name: "Khayelitsha", tier: "township", vibe: "Biggest township in the Cape" },
      { name: "George", tier: "town", vibe: "Garden Route gateway" },
      { name: "Knysna", tier: "town", vibe: "Lagoon and forests" },
    ] },
  { id: "kzn", name: "KwaZulu-Natal", colMultiplier: 1.1, partyBias: { anc: 28, mk: 32, ifp: 14, da: 12, eff: 6, actionsa: 3, ffp: 1, pa: 1 },
    cities: [
      { name: "Durban", tier: "city", vibe: "Warm ocean, bunny chow" },
      { name: "Umhlanga", tier: "luxury", vibe: "Durban's gold coast" },
      { name: "Pietermaritzburg", tier: "city", vibe: "Sleepy capital" },
      { name: "Umlazi", tier: "township", vibe: "Durban's largest kasi" },
      { name: "Richards Bay", tier: "town", vibe: "Harbour town" },
    ] },
  { id: "ec", name: "Eastern Cape", colMultiplier: 0.9, partyBias: { anc: 55, da: 14, eff: 10, mk: 8, ifp: 1, actionsa: 3, ffp: 2, pa: 2 },
    cities: [
      { name: "Gqeberha", tier: "city", vibe: "Windy city" },
      { name: "East London", tier: "city", vibe: "Buffalo City vibes" },
      { name: "Mthatha", tier: "town", vibe: "Home of Madiba" },
      { name: "Mdantsane", tier: "township", vibe: "Boxing capital" },
    ] },
  { id: "fs", name: "Free State", colMultiplier: 0.85, partyBias: { anc: 42, da: 22, eff: 14, mk: 6, ffp: 6, actionsa: 4, ifp: 1, pa: 2 },
    cities: [
      { name: "Bloemfontein", tier: "city", vibe: "City of roses" },
      { name: "Welkom", tier: "town", vibe: "Gold rush town" },
      { name: "Phuthaditjhaba", tier: "township", vibe: "Foot of the Drakensberg" },
    ] },
  { id: "nw", name: "North West", colMultiplier: 0.85, partyBias: { anc: 38, da: 16, eff: 18, mk: 10, ffp: 4, actionsa: 3, ifp: 1, pa: 1 },
    cities: [
      { name: "Rustenburg", tier: "city", vibe: "Platinum belt" },
      { name: "Mahikeng", tier: "town", vibe: "Provincial capital" },
      { name: "Klerksdorp", tier: "town", vibe: "Mining heritage" },
    ] },
  { id: "mp", name: "Mpumalanga", colMultiplier: 0.9, partyBias: { anc: 48, da: 14, eff: 15, mk: 8, ffp: 4, actionsa: 3, ifp: 1, pa: 1 },
    cities: [
      { name: "Mbombela", tier: "city", vibe: "Gateway to Kruger" },
      { name: "eMalahleni", tier: "town", vibe: "Coal country" },
      { name: "Secunda", tier: "town", vibe: "Sasol synthetic-fuel town" },
    ] },
  { id: "lp", name: "Limpopo", colMultiplier: 0.8, partyBias: { anc: 45, da: 8, eff: 28, mk: 6, ifp: 1, actionsa: 2, ffp: 2, pa: 1 },
    cities: [
      { name: "Polokwane", tier: "city", vibe: "Bushveld gateway" },
      { name: "Tzaneen", tier: "town", vibe: "Tropical, mango country" },
      { name: "Thohoyandou", tier: "town", vibe: "Venda capital" },
    ] },
  { id: "nc", name: "Northern Cape", colMultiplier: 0.85, partyBias: { anc: 38, da: 24, eff: 10, mk: 4, pa: 14, ffp: 4, actionsa: 2, ifp: 1 },
    cities: [
      { name: "Kimberley", tier: "city", vibe: "Big Hole, diamond rush" },
      { name: "Upington", tier: "town", vibe: "Kalahari edge" },
      { name: "Springbok", tier: "town", vibe: "Namaqualand flowers" },
    ] },
];

export const ALL_CITIES = PROVINCES.flatMap((p) => p.cities.map((c) => ({ ...c, province: p.name, provinceId: p.id })));

// === COURSE CATALOG ===

export type Course = {
  id: string;
  name: string;
  type: "uni" | "tvet" | "private";
  years: number;
  feePerYear: number;
  minSmarts: number;
  unlocks: string[]; // job titles
  desc: string;
};

export const COURSES: Course[] = [
  // University
  { id: "mbchb",   name: "MBChB (Medicine)",         type: "uni", years: 6, feePerYear: 85000, minSmarts: 80, unlocks: ["Doctor (Public)","Specialist Surgeon"], desc: "Six years to become a doctor." },
  { id: "llb",     name: "LLB (Law)",                type: "uni", years: 4, feePerYear: 65000, minSmarts: 70, unlocks: ["Advocate","Senior Advocate (SC)","Magistrate"], desc: "Open the door to the bar and bench." },
  { id: "bcom",    name: "BCom Accounting",          type: "uni", years: 3, feePerYear: 55000, minSmarts: 60, unlocks: ["Auditor","Chartered Accountant (CA)SA","Reserve Bank economist"], desc: "Path to CA(SA)." },
  { id: "bsc_cs",  name: "BSc Computer Science",     type: "uni", years: 3, feePerYear: 60000, minSmarts: 65, unlocks: ["Software developer","Data scientist","Tech founder"], desc: "Code your way out." },
  { id: "beng_civ",name: "BEng Civil Engineering",   type: "uni", years: 4, feePerYear: 75000, minSmarts: 70, unlocks: ["Civil engineer","Construction PM"], desc: "Build the country's roads." },
  { id: "beng_min",name: "BEng Mining Engineering",  type: "uni", years: 4, feePerYear: 80000, minSmarts: 72, unlocks: ["Mining engineer","Mine manager"], desc: "For the gold and platinum belts." },
  { id: "beng_ele",name: "BEng Electrical",          type: "uni", years: 4, feePerYear: 78000, minSmarts: 70, unlocks: ["Electrical engineer","Power station engineer"], desc: "Keep the lights on (mostly)." },
  { id: "ba_med",  name: "BA Media & Journalism",    type: "uni", years: 3, feePerYear: 50000, minSmarts: 55, unlocks: ["TV news anchor","Investigative journalist"], desc: "Write the first draft of history." },
  { id: "ba_dra",  name: "BA Dramatic Arts",         type: "uni", years: 3, feePerYear: 50000, minSmarts: 50, unlocks: ["Soapie lead actor","Theatre director"], desc: "Take it to Soweto Theatre." },
  { id: "ba_pol",  name: "BA Political Studies",     type: "uni", years: 3, feePerYear: 50000, minSmarts: 60, unlocks: ["Political analyst","Diplomat"], desc: "Talk policy with conviction." },
  { id: "bed",     name: "BEd (Education)",          type: "uni", years: 4, feePerYear: 45000, minSmarts: 50, unlocks: ["High school teacher","School principal"], desc: "Shape the next generation." },
  { id: "bpharm",  name: "BPharm",                   type: "uni", years: 4, feePerYear: 70000, minSmarts: 68, unlocks: ["Pharmacist","Hospital pharmacist"], desc: "White coat & dispensary." },
  { id: "barch",   name: "BArch (Architecture)",     type: "uni", years: 5, feePerYear: 80000, minSmarts: 68, unlocks: ["Architect","Senior architect"], desc: "Design Mzansi's skylines." },
  { id: "bsocsci", name: "BSocSci (Social Work)",    type: "uni", years: 4, feePerYear: 45000, minSmarts: 50, unlocks: ["Social worker","NGO director"], desc: "For the communities." },
  { id: "bvsc",    name: "BVSc (Vet Science)",       type: "uni", years: 6, feePerYear: 90000, minSmarts: 75, unlocks: ["Veterinarian","Wildlife vet"], desc: "Healing rhinos & house cats." },
  // TVET
  { id: "tvet_elec", name: "TVET — Electrical",     type: "tvet", years: 3, feePerYear: 18000, minSmarts: 35, unlocks: ["Electrician (Red Seal)","Power station electrician"], desc: "Red Seal artisan path." },
  { id: "tvet_boil", name: "TVET — Boilermaking",   type: "tvet", years: 3, feePerYear: 18000, minSmarts: 35, unlocks: ["Boilermaker","Boilermaker (Synfuels)"], desc: "Heavy steel trade." },
  { id: "tvet_plumb",name: "TVET — Plumbing",       type: "tvet", years: 2, feePerYear: 16000, minSmarts: 30, unlocks: ["Plumber (Red Seal)"], desc: "Always in demand." },
  { id: "tvet_dies", name: "TVET — Diesel Mechanic",type: "tvet", years: 3, feePerYear: 18000, minSmarts: 35, unlocks: ["Diesel mechanic","Heavy truck mechanic"], desc: "Keep the fleet rolling." },
  { id: "tvet_hosp", name: "TVET — Hospitality",    type: "tvet", years: 2, feePerYear: 18000, minSmarts: 30, unlocks: ["Chef","Hotel manager"], desc: "Kitchens to lodges." },
  { id: "tvet_tour", name: "TVET — Tourism",        type: "tvet", years: 2, feePerYear: 18000, minSmarts: 35, unlocks: ["Tour guide","Lodge manager"], desc: "Show people the Big 5." },
  { id: "tvet_ecd",  name: "TVET — ECD Teaching",   type: "tvet", years: 2, feePerYear: 16000, minSmarts: 30, unlocks: ["Crèche teacher","Pre-primary teacher"], desc: "Early childhood educator." },
  { id: "tvet_off",  name: "TVET — Office Admin",   type: "tvet", years: 2, feePerYear: 16000, minSmarts: 35, unlocks: ["Office administrator","Executive PA"], desc: "Run the front desk." },
  { id: "tvet_it",   name: "TVET — IT Support",     type: "tvet", years: 2, feePerYear: 20000, minSmarts: 45, unlocks: ["IT helpdesk","Network technician"], desc: "Tech without a degree." },
  // Private colleges (fictional names)
  { id: "pc_film",  name: "Mzansi Film Academy",   type: "private", years: 3, feePerYear: 95000, minSmarts: 40, unlocks: ["Film editor","Film director","Cinematographer"], desc: "Film production school." },
  { id: "pc_acting",name: "Mzansi Acting School",  type: "private", years: 2, feePerYear: 75000, minSmarts: 35, unlocks: ["Soapie actor","Theatre actor","Voice actor"], desc: "Build a screen career." },
  { id: "pc_journ", name: "Bayside Media College", type: "private", years: 3, feePerYear: 80000, minSmarts: 45, unlocks: ["Reporter","Radio presenter"], desc: "Radio & print journalism." },
  { id: "pc_mark",  name: "Kasi Marketing College",type: "private", years: 2, feePerYear: 65000, minSmarts: 40, unlocks: ["Marketing manager","Brand strategist"], desc: "Marketing & PR." },
  { id: "pc_bcom",  name: "Varsity College — BCom",type: "private", years: 3, feePerYear: 90000, minSmarts: 50, unlocks: ["Junior accountant","Marketing manager"], desc: "Easier-entry BCom." },
];

// === JOBS with age-gating and qualification paths ===

export type Job = {
  title: string;
  minAge: number;
  salary: number;
  category: "hustle" | "trade" | "corporate" | "civil" | "fame" | "crime";
  qualification?: string; // course id required
  minSmarts?: number;     // skill path
  minFame?: number;
  minNotoriety?: number;
  corruptionCost?: number; // bribe to bypass requirements
  fameGain?: number;
};

export const JOBS: Job[] = [
  // Kid pocket money (not real jobs, but listed)
  { title: "Pocket money chores",     minAge: 7, salary: 1200, category: "hustle" },
  // Teen hustles
  { title: "Car guard",               minAge: 14, salary: 24000, category: "hustle" },
  { title: "Spaza shop assistant",    minAge: 14, salary: 36000, category: "hustle" },
  { title: "Hawker (Bree St)",        minAge: 14, salary: 36000, category: "hustle" },
  { title: "Petrol attendant",        minAge: 16, salary: 60000, category: "hustle" },
  { title: "Cashier (Pick n Pay)",    minAge: 16, salary: 72000, category: "hustle" },
  // 18+ hustles
  { title: "Uber/Bolt driver",        minAge: 18, salary: 90000, category: "hustle" },
  { title: "Taxi driver (minibus)",   minAge: 20, salary: 120000, category: "hustle" },
  { title: "Domestic worker",         minAge: 18, salary: 48000, category: "hustle" },
  { title: "Call centre agent",       minAge: 18, salary: 96000, category: "corporate", minSmarts: 40 },
  // Civil
  { title: "SAPS Constable",          minAge: 20, salary: 180000, category: "civil", corruptionCost: 15000 },
  { title: "Soldier (SANDF)",         minAge: 18, salary: 168000, category: "civil" },
  { title: "Traffic officer",         minAge: 20, salary: 210000, category: "civil", corruptionCost: 12000 },
  // Trade — TVET / learnership
  { title: "Electrician (Red Seal)",        minAge: 20, salary: 360000, category: "trade", qualification: "tvet_elec" },
  { title: "Power station electrician",     minAge: 22, salary: 540000, category: "trade", qualification: "tvet_elec" },
  { title: "Plumber (Red Seal)",            minAge: 20, salary: 330000, category: "trade", qualification: "tvet_plumb" },
  { title: "Boilermaker",                   minAge: 21, salary: 420000, category: "trade", qualification: "tvet_boil" },
  { title: "Boilermaker (Synfuels)",        minAge: 23, salary: 620000, category: "trade", qualification: "tvet_boil" },
  { title: "Diesel mechanic",               minAge: 21, salary: 300000, category: "trade", qualification: "tvet_dies" },
  { title: "Heavy truck mechanic",          minAge: 22, salary: 380000, category: "trade", qualification: "tvet_dies" },
  { title: "Chef",                          minAge: 20, salary: 240000, category: "trade", qualification: "tvet_hosp" },
  { title: "Hotel manager",                 minAge: 24, salary: 480000, category: "trade", qualification: "tvet_hosp" },
  { title: "Tour guide",                    minAge: 20, salary: 180000, category: "trade", qualification: "tvet_tour" },
  { title: "Lodge manager",                 minAge: 24, salary: 420000, category: "trade", qualification: "tvet_tour" },
  { title: "Crèche teacher",                minAge: 19, salary: 96000,  category: "civil", qualification: "tvet_ecd" },
  { title: "Pre-primary teacher",           minAge: 21, salary: 180000, category: "civil", qualification: "tvet_ecd" },
  { title: "Office administrator",          minAge: 19, salary: 120000, category: "corporate", qualification: "tvet_off" },
  { title: "Executive PA",                  minAge: 24, salary: 320000, category: "corporate", qualification: "tvet_off" },
  { title: "IT helpdesk",                   minAge: 19, salary: 180000, category: "corporate", qualification: "tvet_it" },
  { title: "Network technician",            minAge: 21, salary: 320000, category: "corporate", qualification: "tvet_it" },
  // Private college jobs
  { title: "Film editor",                   minAge: 21, salary: 320000, category: "fame", qualification: "pc_film", fameGain: 3 },
  { title: "Film director",                 minAge: 24, salary: 900000, category: "fame", qualification: "pc_film", fameGain: 10 },
  { title: "Cinematographer",               minAge: 22, salary: 420000, category: "fame", qualification: "pc_film", fameGain: 4 },
  { title: "Reporter",                      minAge: 21, salary: 240000, category: "fame", qualification: "pc_journ", fameGain: 4 },
  { title: "Radio presenter",               minAge: 21, salary: 360000, category: "fame", qualification: "pc_journ", fameGain: 7 },
  { title: "Marketing manager",             minAge: 22, salary: 480000, category: "corporate", qualification: "pc_mark" },
  { title: "Brand strategist",              minAge: 25, salary: 720000, category: "corporate", qualification: "pc_mark" },
  { title: "Junior accountant",             minAge: 22, salary: 320000, category: "corporate", qualification: "pc_bcom" },
  { title: "Voice actor",                   minAge: 19, salary: 180000, category: "fame", qualification: "pc_acting", fameGain: 3 },
  { title: "Theatre actor",                 minAge: 20, salary: 240000, category: "fame", qualification: "pc_acting", fameGain: 5 },
  // Uni careers
  { title: "Doctor (Public)",               minAge: 25, salary: 600000, category: "civil", qualification: "mbchb" },
  { title: "Specialist Surgeon",            minAge: 32, salary: 2400000, category: "civil", qualification: "mbchb" },
  { title: "Advocate",                      minAge: 24, salary: 900000, category: "corporate", qualification: "llb" },
  { title: "Senior Advocate (SC)",          minAge: 35, salary: 3500000, category: "corporate", qualification: "llb" },
  { title: "Magistrate",                    minAge: 32, salary: 1800000, category: "civil", qualification: "llb" },
  { title: "Auditor",                       minAge: 23, salary: 540000, category: "corporate", qualification: "bcom" },
  { title: "Chartered Accountant (CA)SA",   minAge: 25, salary: 1100000, category: "corporate", qualification: "bcom" },
  { title: "Reserve Bank economist",        minAge: 28, salary: 1400000, category: "corporate", qualification: "bcom" },
  { title: "Software developer",            minAge: 21, salary: 540000, category: "corporate", qualification: "bsc_cs" },
  { title: "Data scientist",                minAge: 24, salary: 780000, category: "corporate", qualification: "bsc_cs" },
  { title: "Tech founder",                  minAge: 25, salary: 1800000, category: "corporate", qualification: "bsc_cs", minSmarts: 75 },
  { title: "Civil engineer",                minAge: 23, salary: 540000, category: "corporate", qualification: "beng_civ" },
  { title: "Construction PM",               minAge: 28, salary: 850000, category: "corporate", qualification: "beng_civ" },
  { title: "Mining engineer",               minAge: 23, salary: 720000, category: "corporate", qualification: "beng_min" },
  { title: "Mine manager",                  minAge: 32, salary: 1600000, category: "corporate", qualification: "beng_min" },
  { title: "Electrical engineer",           minAge: 23, salary: 620000, category: "corporate", qualification: "beng_ele" },
  { title: "Power station engineer",        minAge: 26, salary: 920000, category: "corporate", qualification: "beng_ele" },
  { title: "TV news anchor",                minAge: 24, salary: 850000, category: "fame", qualification: "ba_med", fameGain: 10 },
  { title: "Investigative journalist",      minAge: 25, salary: 480000, category: "fame", qualification: "ba_med", fameGain: 6 },
  { title: "Soapie lead actor",             minAge: 21, salary: 850000, category: "fame", qualification: "ba_dra", fameGain: 12 },
  { title: "Theatre director",              minAge: 26, salary: 380000, category: "fame", qualification: "ba_dra", fameGain: 5 },
  { title: "Political analyst",             minAge: 24, salary: 540000, category: "corporate", qualification: "ba_pol", minSmarts: 60 },
  { title: "Diplomat",                      minAge: 28, salary: 980000, category: "civil", qualification: "ba_pol" },
  { title: "High school teacher",           minAge: 23, salary: 280000, category: "civil", qualification: "bed" },
  { title: "School principal",              minAge: 32, salary: 580000, category: "civil", qualification: "bed" },
  { title: "Pharmacist",                    minAge: 24, salary: 580000, category: "civil", qualification: "bpharm" },
  { title: "Hospital pharmacist",           minAge: 26, salary: 760000, category: "civil", qualification: "bpharm" },
  { title: "Architect",                     minAge: 25, salary: 620000, category: "corporate", qualification: "barch" },
  { title: "Senior architect",              minAge: 32, salary: 1100000, category: "corporate", qualification: "barch" },
  { title: "Social worker",                 minAge: 23, salary: 240000, category: "civil", qualification: "bsocsci" },
  { title: "NGO director",                  minAge: 30, salary: 540000, category: "civil", qualification: "bsocsci" },
  { title: "Veterinarian",                  minAge: 25, salary: 580000, category: "civil", qualification: "bvsc" },
  { title: "Wildlife vet",                  minAge: 27, salary: 720000, category: "civil", qualification: "bvsc" },
  // Fame careers (skill-based or auditions)
  { title: "Local radio DJ (kasi FM)",      minAge: 18, salary: 180000, category: "fame", fameGain: 5 },
  { title: "YouTuber / TikTok creator",     minAge: 14, salary: 60000,  category: "fame", fameGain: 4 },
  { title: "Amapiano DJ",                   minAge: 16, salary: 1200000, category: "fame", fameGain: 18, minFame: 5 },
  { title: "Hip-hop rapper",                minAge: 16, salary: 700000,  category: "fame", fameGain: 14 },
  { title: "Kwaito artist",                 minAge: 18, salary: 800000,  category: "fame", fameGain: 12 },
  { title: "Gospel star",                   minAge: 20, salary: 1500000, category: "fame", fameGain: 16, minFame: 10 },
  { title: "Afrikaans music star",          minAge: 20, salary: 1000000, category: "fame", fameGain: 12, minFame: 10 },
  { title: "Soapie supporting actor",       minAge: 16, salary: 240000,  category: "fame", fameGain: 6 },
  { title: "Streaming series lead",         minAge: 20, salary: 2500000, category: "fame", fameGain: 25, minFame: 40 },
  { title: "Rugby Springbok",               minAge: 19, salary: 3500000, category: "fame", fameGain: 30, minFame: 20 },
  { title: "Bafana Bafana player",          minAge: 18, salary: 2500000, category: "fame", fameGain: 25, minFame: 15 },
  { title: "Miss Mzansi contestant",        minAge: 18, salary: 900000,  category: "fame", fameGain: 20, minFame: 5 },
  { title: "Stand-up comedian",             minAge: 18, salary: 420000,  category: "fame", fameGain: 8 },
  { title: "Investment banker (Sandton)",   minAge: 24, salary: 1800000, category: "corporate", qualification: "bcom", minSmarts: 70 },
  { title: "Cabinet Minister",              minAge: 35, salary: 2800000, category: "civil", minFame: 50 },
  { title: "Property mogul",                minAge: 30, salary: 4500000, category: "corporate", minSmarts: 60 },
];

// === ACTIVITIES ===

export type Activity = {
  id: string; label: string; category: "lifestyle" | "fame" | "self";
  happy?: number; health?: number; smarts?: number; looks?: number; money?: number;
  fameGain?: number; minAge?: number;
};

export const ACTIVITIES: Activity[] = [
  { id: "gym", label: "Hit the gym", category: "self", happy: 5, health: 8, looks: 2, money: -300, minAge: 14 },
  { id: "library", label: "Study at library", category: "self", smarts: 8, happy: -2, minAge: 8 },
  { id: "park", label: "Walk in the park", category: "lifestyle", happy: 6, health: 3 },
  { id: "movie", label: "Watch a movie", category: "lifestyle", happy: 8, money: -120, minAge: 6 },
  { id: "church", label: "Go to church", category: "lifestyle", happy: 7 },
  { id: "stokvel", label: "Contribute to stokvel", category: "lifestyle", money: -1000, happy: 3, minAge: 18 },
  { id: "meditate", label: "Meditate", category: "self", happy: 6, health: 2, minAge: 10 },
  { id: "doctor", label: "Visit doctor", category: "self", health: 15, money: -800, minAge: 6 },
  { id: "shebeen", label: "Chill at the shebeen", category: "lifestyle", happy: 12, health: -8, money: -400, minAge: 18 },
  { id: "konka", label: "Party at the club", category: "lifestyle", happy: 18, health: -5, money: -3500, minAge: 18 },
  { id: "soundcloud", label: "Drop a SoundCloud single", category: "fame", happy: 4, money: -500, fameGain: 2, minAge: 14 },
  { id: "tiktok", label: "Post TikTok dance", category: "fame", happy: 3, fameGain: 3, minAge: 12 },
  { id: "youtube", label: "Upload YouTube vlog", category: "fame", happy: 3, fameGain: 2, minAge: 12 },
  { id: "podcast", label: "Record a podcast", category: "fame", happy: 4, fameGain: 3, smarts: 2, minAge: 16 },
  { id: "audition", label: "Audition for a soapie", category: "fame", happy: -2, fameGain: 4, minAge: 16 },
  { id: "publicist", label: "Hire a publicist", category: "fame", money: -25000, fameGain: 8, minAge: 18 },
  { id: "plastic", label: "Cosmetic surgery", category: "self", looks: 15, money: -60000, health: -5, minAge: 18 },
];

// === CRIMES (solo) ===

export type Crime = {
  id: string; label: string; minAge: number; payout: [number,number];
  successBase: number; jailRisk: number; deathRisk: number; notoriety: number;
  happy?: number; health?: number; minNotoriety?: number;
};

export const CRIMES: Crime[] = [
  { id: "shoplift", label: "Shoplift at Shoprite",       minAge: 12, payout: [200,1500],     successBase: 0.7, jailRisk: 0.10, deathRisk: 0,    notoriety: 2 },
  { id: "pickpocket", label: "Pickpocket in town",       minAge: 14, payout: [100,2500],     successBase: 0.6, jailRisk: 0.15, deathRisk: 0.01, notoriety: 3 },
  { id: "spaza_rob", label: "Rob a spaza shop",          minAge: 15, payout: [1000,8000],    successBase: 0.55,jailRisk: 0.20, deathRisk: 0.05, notoriety: 6 },
  { id: "weed", label: "Sell weed",                      minAge: 14, payout: [500,5000],     successBase: 0.75,jailRisk: 0.10, deathRisk: 0.02, notoriety: 4 },
  { id: "tik", label: "Deal tik / nyaope",               minAge: 16, payout: [3000,25000],   successBase: 0.6, jailRisk: 0.25, deathRisk: 0.08, notoriety: 12, health: -3 },
  { id: "cocaine", label: "Move cocaine in Camps Bay",   minAge: 18, payout: [20000,200000], successBase: 0.5, jailRisk: 0.30, deathRisk: 0.10, notoriety: 20, minNotoriety: 30 },
  { id: "hijack", label: "Hijack a car at a robot",      minAge: 16, payout: [15000,120000], successBase: 0.45,jailRisk: 0.35, deathRisk: 0.15, notoriety: 18 },
  { id: "atm", label: "ATM bombing",                     minAge: 18, payout: [80000,600000], successBase: 0.35,jailRisk: 0.45, deathRisk: 0.25, notoriety: 35, minNotoriety: 20 },
  { id: "tender", label: "Tenderpreneur fraud",          minAge: 25, payout: [500000,8000000],successBase: 0.55,jailRisk: 0.20,deathRisk: 0.02, notoriety: 25, minNotoriety: 15 },
  { id: "scam", label: "WhatsApp 419 scam",              minAge: 16, payout: [500,30000],    successBase: 0.65,jailRisk: 0.08, deathRisk: 0,    notoriety: 5 },
];

// === GANGS with ranks & unique missions ===

export type GangMission = {
  id: string; label: string; minRank: number;
  payout: [number,number]; jailRisk: number; deathRisk: number;
  fameGain?: number; notoriety: number; loyaltyGain: number;
};

export type Gang = {
  id: string;
  name: string;
  province: string;       // primary turf
  city: string;
  joinAge: number;
  desc: string;
  ranks: string[];        // 5 entries
  missions: GangMission[];
};

export const GANGS: Gang[] = [
  { id: "numbers26", name: "Numbers 26s", province: "Western Cape", city: "Cape Town", joinAge: 16, desc: "Money gang. Pollsmoor roots.",
    ranks: ["Recruit (Frans)","Soldier","Sergeant","Lieutenant","General"],
    missions: [
      { id: "26_m1", label: "Stickup at a shopping centre",  minRank: 0, payout: [8000,40000], jailRisk: 0.18, deathRisk: 0.05, notoriety: 10, loyaltyGain: 5 },
      { id: "26_m2", label: "Cash-van smash & grab",         minRank: 1, payout: [60000,250000], jailRisk: 0.30, deathRisk: 0.15, notoriety: 25, loyaltyGain: 10 },
      { id: "26_m3", label: "Move stolen goods across border",minRank: 2, payout: [120000,500000], jailRisk: 0.25, deathRisk: 0.08, notoriety: 18, loyaltyGain: 12 },
      { id: "26_m4", label: "Organise a heist crew",         minRank: 3, payout: [400000,1500000], jailRisk: 0.32, deathRisk: 0.18, notoriety: 35, loyaltyGain: 18 },
      { id: "26_m5", label: "Set up offshore laundering",    minRank: 4, payout: [1500000,6000000], jailRisk: 0.20, deathRisk: 0.05, notoriety: 30, loyaltyGain: 25, fameGain: 4 },
    ] },
  { id: "numbers28", name: "Numbers 28s", province: "Western Cape", city: "Cape Town", joinAge: 16, desc: "Prison kings. Blood gang of the night.",
    ranks: ["Manskap","Soldaat","Korporaal","Kaptein","Generaal"],
    missions: [
      { id: "28_m1", label: "Stab a rival member",           minRank: 0, payout: [2000,10000], jailRisk: 0.25, deathRisk: 0.10, notoriety: 18, loyaltyGain: 8 },
      { id: "28_m2", label: "Run an extortion route",        minRank: 1, payout: [30000,150000], jailRisk: 0.20, deathRisk: 0.06, notoriety: 14, loyaltyGain: 10 },
      { id: "28_m3", label: "Hit on an informant",           minRank: 2, payout: [80000,300000], jailRisk: 0.35, deathRisk: 0.20, notoriety: 30, loyaltyGain: 15 },
      { id: "28_m4", label: "Take over prison wing",         minRank: 3, payout: [50000,250000], jailRisk: 0.10, deathRisk: 0.12, notoriety: 25, loyaltyGain: 18 },
      { id: "28_m5", label: "Coordinate gang-wide vendetta", minRank: 4, payout: [500000,2500000], jailRisk: 0.30, deathRisk: 0.20, notoriety: 45, loyaltyGain: 22, fameGain: 3 },
    ] },
  { id: "cape_flats", name: "Cape Flats Hard Livings", province: "Western Cape", city: "Cape Town", joinAge: 15, desc: "Manenberg founders, narcotics.",
    ranks: ["Lighty","Soldier","Lieutenant","Captain","Don"],
    missions: [
      { id: "hl_m1", label: "Sell tik on the corner",        minRank: 0, payout: [4000,20000], jailRisk: 0.15, deathRisk: 0.05, notoriety: 8,  loyaltyGain: 5 },
      { id: "hl_m2", label: "Run a stash house",             minRank: 1, payout: [40000,180000], jailRisk: 0.20, deathRisk: 0.08, notoriety: 16, loyaltyGain: 10 },
      { id: "hl_m3", label: "Drive-by on rival corner",      minRank: 2, payout: [10000,40000], jailRisk: 0.25, deathRisk: 0.20, notoriety: 25, loyaltyGain: 14 },
      { id: "hl_m4", label: "Negotiate cocaine shipment",    minRank: 3, payout: [600000,2500000], jailRisk: 0.30, deathRisk: 0.10, notoriety: 30, loyaltyGain: 18 },
      { id: "hl_m5", label: "Open a 'tavern' as front",      minRank: 4, payout: [800000,3000000], jailRisk: 0.10, deathRisk: 0.04, notoriety: 18, loyaltyGain: 20, fameGain: 2 },
    ] },
  { id: "cit_crew", name: "JHB CIT Crew", province: "Gauteng", city: "Johannesburg", joinAge: 18, desc: "Cash-in-transit professionals.",
    ranks: ["Trainee","Driver","Bomber","Crew Boss","Mastermind"],
    missions: [
      { id: "cit_m1", label: "Scout a CIT route",            minRank: 0, payout: [5000,20000], jailRisk: 0.10, deathRisk: 0.02, notoriety: 5,  loyaltyGain: 4 },
      { id: "cit_m2", label: "Acquire & strip a getaway car",minRank: 1, payout: [20000,80000], jailRisk: 0.18, deathRisk: 0.04, notoriety: 12, loyaltyGain: 8 },
      { id: "cit_m3", label: "Blow a CIT van on the N3",     minRank: 2, payout: [400000,2500000], jailRisk: 0.45, deathRisk: 0.30, notoriety: 45, loyaltyGain: 18 },
      { id: "cit_m4", label: "Lead a 12-man heist",          minRank: 3, payout: [1500000,8000000], jailRisk: 0.50, deathRisk: 0.35, notoriety: 60, loyaltyGain: 25, fameGain: 4 },
      { id: "cit_m5", label: "Bribe SAPS commander",         minRank: 4, payout: [800000,3000000], jailRisk: 0.15, deathRisk: 0.05, notoriety: 25, loyaltyGain: 20 },
    ] },
];

// === SOCIAL ===

export type SocialPost = {
  id: string; label: string; minAge: number; cost: number;
  baseReach: number; fameMultiplier: number; engagementDelta: number;
  happy?: number; fameGain?: number; scandalRisk?: number;
};

export const SOCIAL_POSTS: SocialPost[] = [
  { id: "selfie",       label: "Post a selfie",                minAge: 13, cost: 0,     baseReach: 50,   fameMultiplier: 20,  engagementDelta: 1,  happy: 2 },
  { id: "reel",         label: "Drop an Amapiano dance reel",  minAge: 14, cost: 0,     baseReach: 200,  fameMultiplier: 60,  engagementDelta: 2,  happy: 3, fameGain: 2 },
  { id: "thirst",       label: "Thirst trap for the timeline", minAge: 16, cost: 0,     baseReach: 150,  fameMultiplier: 40,  engagementDelta: -3, happy: 1, scandalRisk: 0.05 },
  { id: "behind",       label: "Behind-the-scenes vlog",       minAge: 14, cost: 500,   baseReach: 80,   fameMultiplier: 35,  engagementDelta: 4,  happy: 4, fameGain: 1 },
  { id: "podcast_clip", label: "Podcast hot-take clip",        minAge: 16, cost: 0,     baseReach: 120,  fameMultiplier: 50,  engagementDelta: 3,  fameGain: 2, scandalRisk: 0.08 },
  { id: "ad",           label: "Boost a post (pay for ads)",   minAge: 16, cost: 5000,  baseReach: 2000, fameMultiplier: 80,  engagementDelta: -2 },
  { id: "collab",       label: "Collab with another celeb",    minAge: 18, cost: 25000, baseReach: 5000, fameMultiplier: 150, engagementDelta: 5,  fameGain: 6, happy: 6 },
  { id: "diss",         label: "Drop a diss tweet",            minAge: 16, cost: 0,     baseReach: 800,  fameMultiplier: 100, engagementDelta: -4, fameGain: 4, scandalRisk: 0.35 },
  { id: "expose",       label: "Expose a rival on Live",       minAge: 18, cost: 0,     baseReach: 1500, fameMultiplier: 120, engagementDelta: -6, fameGain: 5, scandalRisk: 0.45 },
  { id: "charity",      label: "Donate publicly to a charity", minAge: 18, cost: 50000, baseReach: 1000, fameMultiplier: 60,  engagementDelta: 10, happy: 8, fameGain: 3 },
  { id: "apology",      label: "Post a Notes-app apology",     minAge: 16, cost: 0,     baseReach: 100,  fameMultiplier: 20,  engagementDelta: 8,  happy: -3 },
];

export type SocialPack = { id: string; label: string; cost: number; followers?: number; engagement?: number; fame?: number; scandalRisk?: number; verified?: boolean; desc: string };

export const SOCIAL_PACKS: SocialPack[] = [
  { id: "bots",     label: "Bot follower pack (10k)", cost: 5000,   followers: 10000, engagement: -10, scandalRisk: 0.25, desc: "Quick numbers, risky if exposed." },
  { id: "verified", label: "Get the verified tick",   cost: 20000,  fame: 6, engagement: 5, desc: "That little blue tick changes things." },
  { id: "studio",   label: "Home content studio",     cost: 80000,  fame: 4, engagement: 10, desc: "Lights, mics, 4K cam." },
  { id: "manager",  label: "Hire a brand manager",    cost: 200000, fame: 10, engagement: 8, desc: "A pro running your career — one year." },
];

export type Sponsor = { id: string; brand: string; minFollowers: number; minEngagement: number; annual: number; years: number; maxNotoriety?: number };

export const SPONSORS: Sponsor[] = [
  { id: "kasi_lager", brand: "Kasi Lager",        minFollowers: 5_000,    minEngagement: 40, annual: 80_000,     years: 1 },
  { id: "spark_mobile",brand: "Spark Mobile",     minFollowers: 25_000,   minEngagement: 45, annual: 350_000,    years: 2, maxNotoriety: 70 },
  { id: "veld_burger",brand: "Veld Burger",       minFollowers: 100_000,  minEngagement: 55, annual: 900_000,    years: 2, maxNotoriety: 50 },
  { id: "savanna_bank",brand: "Savanna Bank",     minFollowers: 250_000,  minEngagement: 60, annual: 1_500_000,  years: 3, maxNotoriety: 40 },
  { id: "uthingo_data",brand: "Uthingo Data",     minFollowers: 500_000,  minEngagement: 55, annual: 2_500_000,  years: 2, maxNotoriety: 60 },
  { id: "mzansi_sport",brand: "Mzansi Sportswear",minFollowers: 1_000_000,minEngagement: 60, annual: 6_000_000,  years: 3, maxNotoriety: 50 },
  { id: "uhuru_motors",brand: "Uhuru Motors",     minFollowers: 2_000_000,minEngagement: 65, annual: 12_000_000, years: 3, maxNotoriety: 30 },
];

// === Rivals ===

export type Rival = { id: string; name: string; handle: string; archetype: string; baseFame: number; baseFollowers: number };

export const RIVALS: Rival[] = [
  { id: "djkasi",  name: "DJ Kasi Flame",     handle: "@djkasiflame",  archetype: "Amapiano DJ",          baseFame: 78, baseFollowers: 1_800_000 },
  { id: "soapie",  name: "Lerato Mokoena",    handle: "@iamlerato",    archetype: "Soapie lead",          baseFame: 72, baseFollowers: 1_200_000 },
  { id: "rapper",  name: "Big Spitter ZA",    handle: "@bigspitterza", archetype: "Hip-hop rapper",       baseFame: 65, baseFollowers: 950_000 },
  { id: "bok",     name: "Sbu 'Bulldozer' Z", handle: "@bulldozer8",   archetype: "Springbok winger",     baseFame: 85, baseFollowers: 2_400_000 },
  { id: "influ",   name: "Anika van der Walt",handle: "@anika.vdw",    archetype: "IG influencer",        baseFame: 55, baseFollowers: 780_000 },
  { id: "gospel",  name: "Sis Nokuthula",     handle: "@sis.noku",     archetype: "Gospel queen",         baseFame: 60, baseFollowers: 540_000 },
  { id: "afri",    name: "Jaco Pretorius",    handle: "@jacomusic",    archetype: "Afrikaans singer",     baseFame: 50, baseFollowers: 410_000 },
  { id: "actor",   name: "Tumi Khumalo",      handle: "@tumikhumalo",  archetype: "Streaming leading man",baseFame: 70, baseFollowers: 980_000 },
  { id: "missza",  name: "Buhle Ndlovu",      handle: "@buhle.miss",   archetype: "Miss Mzansi finalist", baseFame: 58, baseFollowers: 620_000 },
  { id: "comic",   name: "Skhumba Jr",        handle: "@skhumbajr",    archetype: "Stand-up comedian",    baseFame: 52, baseFollowers: 480_000 },
  { id: "yt",      name: "Lazi Vlogs",        handle: "@lazivlogs",    archetype: "YouTuber",             baseFame: 45, baseFollowers: 360_000 },
  { id: "bafana",  name: "Themba Nkosi",      handle: "@themba10",     archetype: "Bafana striker",       baseFame: 75, baseFollowers: 1_500_000 },
];

// === Parties & Offices ===

export type Party = { id: string; name: string; abbrev: string; ideology: string; basePopularity: number };

export const PARTIES: Party[] = [
  { id: "anc",      name: "African National Congress", abbrev: "ANC",     ideology: "Liberation, social democracy",     basePopularity: 38 },
  { id: "da",       name: "Democratic Alliance",       abbrev: "DA",      ideology: "Liberal, clean governance",        basePopularity: 22 },
  { id: "eff",      name: "Economic Freedom Fighters", abbrev: "EFF",     ideology: "Radical economic transformation",  basePopularity: 12 },
  { id: "mk",       name: "uMkhonto we Sizwe Party",   abbrev: "MK",      ideology: "Populist, KZN-led",                basePopularity: 14 },
  { id: "ifp",      name: "Inkatha Freedom Party",     abbrev: "IFP",     ideology: "Zulu traditionalist, federalist",  basePopularity: 4 },
  { id: "actionsa", name: "ActionSA",                  abbrev: "ActionSA",ideology: "Anti-corruption centrist",         basePopularity: 3 },
  { id: "ffp",      name: "Freedom Front Plus",        abbrev: "FF+",     ideology: "Afrikaner minority interests",     basePopularity: 2 },
  { id: "pa",       name: "Patriotic Alliance",        abbrev: "PA",      ideology: "Law-and-order, Coloured interests",basePopularity: 4 },
];

export const POLITICAL_OFFICES = [
  { id: "ward",      label: "Ward Councillor",      minAge: 18, salary: 480000,  fameGain: 4,  minFame: 0,  minSmarts: 30 },
  { id: "mpl",       label: "MPL (Provincial)",     minAge: 21, salary: 1100000, fameGain: 8,  minFame: 10, minSmarts: 40 },
  { id: "mp",        label: "MP in Parliament",     minAge: 21, salary: 1500000, fameGain: 12, minFame: 20, minSmarts: 45 },
  { id: "mec",       label: "Provincial MEC",       minAge: 28, salary: 2200000, fameGain: 16, minFame: 35, minSmarts: 55 },
  { id: "minister",  label: "Cabinet Minister",     minAge: 30, salary: 2800000, fameGain: 22, minFame: 50, minSmarts: 60 },
  { id: "premier",   label: "Provincial Premier",   minAge: 35, salary: 3200000, fameGain: 28, minFame: 60, minSmarts: 65 },
  { id: "president", label: "President of Mzansi",  minAge: 40, salary: 4500000, fameGain: 50, minFame: 80, minSmarts: 70 },
];

// === ASSETS — Houses, Vehicles, Businesses ===

export type House = { id: string; label: string; price: number; monthly: number; prestige: number; minProvince?: string; desc: string };

export const HOUSES: House[] = [
  { id: "shack",       label: "Backyard shack",            price: 8000,     monthly: 200,    prestige: 1, desc: "A roof over your head." },
  { id: "rdp",         label: "RDP house",                 price: 150000,   monthly: 800,    prestige: 5, desc: "Government-built starter." },
  { id: "kasi_house",  label: "Township family home",      price: 380000,   monthly: 2200,   prestige: 12, desc: "Brick & mortar in the kasi." },
  { id: "flat",        label: "City apartment",            price: 850000,   monthly: 6500,   prestige: 25, desc: "Two-bed in the CBD." },
  { id: "townhouse",   label: "Suburban townhouse",        price: 1800000,  monthly: 12000,  prestige: 40, desc: "Three-bed, secure complex." },
  { id: "sandton_pent",label: "Sandton penthouse",         price: 18000000, monthly: 65000,  prestige: 80, minProvince: "Gauteng", desc: "Skyline views." },
  { id: "campsbay",    label: "Camps Bay mansion",         price: 32000000, monthly: 95000,  prestige: 92, minProvince: "Western Cape", desc: "Atlantic seaboard luxury." },
  { id: "hydepark",    label: "Hyde Park estate",          price: 48000000, monthly: 120000, prestige: 100, minProvince: "Gauteng", desc: "Old-money compound." },
];

export type Vehicle = { id: string; label: string; price: number; prestige: number; desc: string };

export const VEHICLES: Vehicle[] = [
  { id: "polo_vivo",   label: "VW Polo Vivo",         price: 220000,  prestige: 5,  desc: "Mzansi's first-car standard." },
  { id: "etios",       label: "Toyota Etios",         price: 180000,  prestige: 3,  desc: "Reliable & cheap." },
  { id: "quantum",     label: "Toyota Quantum",       price: 580000,  prestige: 8,  desc: "Unlocks taxi/courier hustle." },
  { id: "fortuner",    label: "Toyota Fortuner",      price: 780000,  prestige: 25, desc: "The Mzansi family flex." },
  { id: "amarok",      label: "VW Amarok bakkie",     price: 920000,  prestige: 28, desc: "Bakkie life." },
  { id: "bmw_m3",      label: "BMW M3",               price: 1800000, prestige: 55, desc: "Iconic Sandton statement." },
  { id: "range",       label: "Range Rover",          price: 2800000, prestige: 70, desc: "Posh & loud." },
  { id: "gtr",         label: "Nissan GTR",           price: 2400000, prestige: 65, desc: "Godzilla on the N1." },
  { id: "urus",        label: "Lambo Urus",           price: 7500000, prestige: 95, desc: "Show-pony SUV." },
];

export type Business = { id: string; label: string; price: number; annualIncome: number; risk: number; desc: string };

export const BUSINESSES: Business[] = [
  { id: "spaza",     label: "Spaza shop",                 price: 80000,    annualIncome: 60000,   risk: 0.05, desc: "Snacks & airtime on the corner." },
  { id: "carwash",   label: "Car wash",                   price: 180000,   annualIncome: 130000,  risk: 0.04, desc: "Soap, water, hustle." },
  { id: "tavern",    label: "Tavern",                     price: 400000,   annualIncome: 320000,  risk: 0.12, desc: "Quart & quart, but raids happen." },
  { id: "taxi_route",label: "Taxi rank share",            price: 750000,   annualIncome: 480000,  risk: 0.18, desc: "Route ownership comes with politics." },
  { id: "salon",     label: "Beauty salon",               price: 220000,   annualIncome: 180000,  risk: 0.05, desc: "Braids, lashes, manicures." },
  { id: "guesthouse",label: "Township guesthouse",        price: 1200000,  annualIncome: 700000,  risk: 0.06, desc: "Airbnb cash flow." },
  { id: "construction",label:"Small construction firm",   price: 2800000,  annualIncome: 1800000, risk: 0.10, desc: "Local tenders." },
  { id: "vineyard", label:"Wine farm (Stellenbosch)",     price: 18000000, annualIncome: 6500000, risk: 0.04, desc: "Estate wines & weddings." },
  { id: "mall",     label:"Stake in a regional mall",     price: 35000000, annualIncome: 9500000, risk: 0.03, desc: "Property mogul status." },
];

// === Schooling tiers ===

export const SCHOOLS = {
  public:     { label: "Public school",        feesPerYear: 0,     smartsBonus: 0 },
  private:    { label: "Private school",       feesPerYear: 80000, smartsBonus: 3 },
  ecdPublic:  { label: "Public crèche",        feesPerYear: 0,     smartsBonus: 1 },
  ecdPrivate: { label: "Private ECD",          feesPerYear: 14000, smartsBonus: 2 },
};

export const POSTGRAD_STAGES = [
  { id: "honours",  label: "Honours", years: 1, fees: 60000, smartsGain: 8 },
  { id: "masters",  label: "Masters", years: 2, fees: 80000, smartsGain: 14 },
  { id: "phd",      label: "PhD",     years: 4, fees: 50000, smartsGain: 22 },
] as const;

// === Parent occupations by background ===

export const PARENT_OCCUPATIONS_BY_BACKGROUND: Record<Background, string[]> = {
  township: ["Domestic worker","Taxi driver","Petrol attendant","Construction worker","Hawker","Unemployed","Security guard","Spaza shop owner"],
  rural:    ["Subsistence farmer","Village teacher","Domestic worker","Pastor","Unemployed","Tribal councillor"],
  suburb:   ["Teacher","Accountant","Nurse","SAPS officer","Bank teller","Small business owner","Engineer"],
  luxury:   ["CEO","Surgeon","Advocate (SC)","Investment banker","Mining executive","Cabinet Minister","Property mogul"],
};

// === Pop-up Events (80+) ===

export type EventChoice = {
  label: string;
  effects?: { happy?: number; health?: number; smarts?: number; looks?: number; money?: number; fame?: number; notoriety?: number; scandals?: number; followers?: number };
  outcome: string;
};

export type GameEvent = {
  id: string;
  text: string;
  minAge?: number;
  maxAge?: number;
  choices: EventChoice[];
};

export const POPUP_EVENTS: GameEvent[] = [
  // Childhood
  { id: "first_words", text: "You just said your first words.", maxAge: 3, choices: [
    { label: "Say 'Mama'", outcome: "Tears of joy!", effects: { happy: 5 } },
    { label: "Say 'Dada'", outcome: "Dad lifts you up.", effects: { happy: 5 } },
  ]},
  { id: "bully", text: "A bully is taking your lunch at school.", minAge: 6, maxAge: 12, choices: [
    { label: "Fight back",  outcome: "You stood your ground.", effects: { happy: 4, health: -4, notoriety: 2 } },
    { label: "Tell teacher",outcome: "The bully is suspended.", effects: { happy: 2, smarts: 2 } },
    { label: "Give in",     outcome: "You go hungry.", effects: { happy: -6 } },
  ]},
  { id: "spelling_bee", text: "Your school is hosting a spelling bee.", minAge: 7, maxAge: 13, choices: [
    { label: "Compete", outcome: "You made the finals!", effects: { smarts: 5, happy: 4 } },
    { label: "Skip",    outcome: "Whatever.", effects: { happy: 1 } },
  ]},
  { id: "soccer_trials", text: "PSL academy is holding open trials.", minAge: 10, maxAge: 17, choices: [
    { label: "Try out", outcome: "You shone on the pitch.", effects: { fame: 4, health: 3 } },
    { label: "Skip",    outcome: "Maybe next time.", effects: {} },
  ]},
  { id: "viral_kid", text: "A video of you dancing went viral on TikTok.", minAge: 7, maxAge: 14, choices: [
    { label: "Lean in",      outcome: "+followers, but kids tease you at school.", effects: { fame: 6, followers: 8000, happy: -2 } },
    { label: "Ask parents to delete", outcome: "Privacy restored.", effects: { happy: 2 } },
  ]},
  // Teen
  { id: "smartphone", text: "You got your first smartphone.", minAge: 12, maxAge: 15, choices: [
    { label: "Become an influencer", outcome: "You start posting daily.", effects: { fame: 3, smarts: -2 } },
    { label: "Use for schoolwork",   outcome: "Grades improve.", effects: { smarts: 5 } },
  ]},
  { id: "lobola_demand", text: "Family demands black tax — R3000/month.", minAge: 22, choices: [
    { label: "Pay up",  outcome: "Family proud.", effects: { money: -36000, happy: 5 } },
    { label: "Refuse",  outcome: "Family disowns you for a while.", effects: { happy: -10 } },
    { label: "Negotiate down", outcome: "R1500/mo compromise.", effects: { money: -18000, happy: 2, smarts: 2 } },
  ]},
  { id: "blesser_dm", text: "A 'blesser' DM'd you offering an allowance.", minAge: 18, choices: [
    { label: "Accept",  outcome: "Easy money, dodgy vibes.", effects: { money: 80000, happy: -3, scandals: 1, notoriety: 4 } },
    { label: "Decline", outcome: "Self-respect intact.", effects: { happy: 4 } },
  ]},
  { id: "church_scam", text: "A flashy pastor wants R50k as a 'seed'.", minAge: 18, choices: [
    { label: "Seed it",     outcome: "The miracle never came.", effects: { money: -50000, happy: -8 } },
    { label: "Walk out",    outcome: "You smelled the scam.", effects: { smarts: 4, happy: 3 } },
  ]},
  { id: "loadshedding", text: "Eskom announced Stage 8 load-shedding.", choices: [
    { label: "Buy an inverter", outcome: "Power restored.", effects: { money: -35000, happy: 3 } },
    { label: "Suffer in the dark", outcome: "Cold dinners.", effects: { happy: -8 } },
  ]},
  { id: "raf_claim", text: "You're rear-ended by a taxi. RAF claim possible.", minAge: 18, choices: [
    { label: "File a claim with attorney", outcome: "Payout in 3 years.", effects: { money: 120000, health: -10 } },
    { label: "Walk away", outcome: "Whiplash but no paperwork.", effects: { health: -5 } },
  ]},
  { id: "lottery", text: "You bought a Lotto ticket on a whim.", minAge: 18, choices: [
    { label: "Check the numbers", outcome: Math.random() < 0.02 ? "JACKPOT! Whoa." : "Three numbers right.", effects: { money: Math.random() < 0.02 ? 12000000 : 200 } },
  ]},
  { id: "xenophobia", text: "Xenophobic riots broke out near your area.", minAge: 14, choices: [
    { label: "Stay home", outcome: "You stayed safe.", effects: { happy: -5 } },
    { label: "Help foreign neighbours", outcome: "You protected them. Brave.", effects: { happy: 4, smarts: 3, notoriety: 1, health: -3 } },
  ]},
  { id: "viral_tweet", text: "Your tweet went viral overnight.", minAge: 14, choices: [
    { label: "Cash in with sponsors", outcome: "Brands sliding in.", effects: { fame: 8, followers: 25000 } },
    { label: "Stay anonymous", outcome: "Wisdom over clout.", effects: { happy: 3 } },
  ]},
  { id: "stokvel_payout", text: "Your stokvel payout came!", minAge: 22, choices: [
    { label: "Reinvest", outcome: "Smart money.", effects: { money: 30000, smarts: 2 } },
    { label: "Buy clothes", outcome: "Hair done, nails done.", effects: { money: 18000, happy: 5, looks: 2 } },
  ]},
  { id: "drought", text: "A severe drought hit your province.", choices: [
    { label: "Donate water", outcome: "Community salute.", effects: { money: -5000, happy: 4, fame: 1 } },
    { label: "Hoard your share", outcome: "Neighbours notice.", effects: { happy: -3 } },
  ]},
  { id: "police_bribe", text: "Traffic cop pulled you over for nothing.", minAge: 18, choices: [
    { label: "Pay R500 bribe", outcome: "Cleared.", effects: { money: -500, notoriety: 1 } },
    { label: "Demand a ticket", outcome: "Stood your ground.", effects: { money: -1500, smarts: 2, happy: 2 } },
  ]},
  { id: "taxi_violence", text: "Taxi violence is breaking out near your rank.", choices: [
    { label: "Avoid the area", outcome: "Stayed safe.", effects: { happy: -2 } },
    { label: "Walk through anyway", outcome: "Lucky to be alive.", effects: { health: -15, happy: -10 } },
  ]},
  { id: "sgubhu_invite", text: "A producer wants you on a Sgubhu single.", minAge: 16, choices: [
    { label: "Lay the verse", outcome: "Song shot up the charts.", effects: { fame: 8, money: 60000 } },
    { label: "Refuse — bad vibes", outcome: "You declined.", effects: { happy: -1 } },
  ]},
  { id: "matric_dance", text: "Matric dance is here.", minAge: 17, maxAge: 18, choices: [
    { label: "Go all out (R20k)", outcome: "Iconic photos.", effects: { money: -20000, happy: 15, looks: 2 } },
    { label: "Modest outfit", outcome: "Still fun.", effects: { money: -3000, happy: 6 } },
  ]},
  { id: "rural_funeral", text: "A funeral back home — R8k travel.", minAge: 18, choices: [
    { label: "Attend", outcome: "Family bonded.", effects: { money: -8000, happy: 5 } },
    { label: "Skip", outcome: "Family disappointed.", effects: { happy: -8 } },
  ]},
  { id: "hijack", text: "Hijacker pointed a gun at your window.", minAge: 18, choices: [
    { label: "Comply", outcome: "Lost the car, kept your life.", effects: { health: -3, happy: -15, money: -180000 } },
    { label: "Resist", outcome: "Yoh, that was reckless.", effects: { health: -40, happy: -20 } },
  ]},
  { id: "viral_dance", text: "Your dance challenge is trending.", minAge: 12, choices: [
    { label: "Drop a follow-up", outcome: "Brand wants you.", effects: { fame: 6, followers: 30000 } },
    { label: "Leave it", outcome: "Fame faded.", effects: { fame: 2 } },
  ]},
  { id: "saps_raid", text: "SAPS knocked at your door for a 'routine check'.", minAge: 18, choices: [
    { label: "Let them in", outcome: "All clean.", effects: { happy: -3 } },
    { label: "Refuse without warrant", outcome: "Stood your ground.", effects: { smarts: 3, happy: 2 } },
  ]},
];

// Backwards-compat random events list (used by ageUp fallback)
export const RANDOM_EVENTS = [
  { text: "Loadshedding hit Stage 6 for a week.", happy: -8, health: -2 },
  { text: "You found R200 in your old jeans.", happy: 5, money: 200 },
  { text: "You braaied with friends on Heritage Day.", happy: 15, health: 2 },
  { text: "A baboon stole your lunch on Table Mountain.", happy: -5 },
  { text: "Your geyser burst.", happy: -10, money: -6000 },
  { text: "You scored Springboks tickets!", happy: 20, money: -1500 },
  { text: "Petrol price went up R1.20/litre.", happy: -7, money: -800 },
  { text: "You spotted the Big 5 on a Kruger trip.", happy: 25, money: -2500 },
];

export const CITIES = ALL_CITIES.map((c) => ({ name: c.name, province: c.province, vibe: c.vibe, tier: c.tier }));
export const UNIVERSITIES = ["UCT","Wits","Stellenbosch","UJ","UKZN","UP","Rhodes","NMU","TUT","UNISA"];

// Re-exports used by legacy code paths
export type EduTrack = "university" | "tvet" | "private_college" | "learnership";
export const COLLEGES: { id: EduTrack; label: string; feesPerYear: number; years: number; smartsGain: number; stipend?: number; desc: string }[] = [
  { id: "university",      label: "University",            feesPerYear: 70000, years: 3, smartsGain: 22, desc: "Bachelor pass + pick a course." },
  { id: "tvet",            label: "TVET College",          feesPerYear: 18000, years: 3, smartsGain: 12, desc: "Diploma + trade." },
  { id: "private_college", label: "Private College",       feesPerYear: 95000, years: 3, smartsGain: 15, desc: "Easier entry, media/film." },
  { id: "learnership",     label: "Learnership",           feesPerYear: 0,     years: 2, smartsGain: 8, stipend: 42000, desc: "Paid apprenticeship." },
];

// VACATION DESTINATIONS
export type Vacation = { id: string; label: string; province: string; weeklyCost: number; happy: number; fame: number; desc: string };
export const VACATIONS: Vacation[] = [
  { id: "kruger",   label: "Kruger Park safari",       province: "Mpumalanga",   weeklyCost: 15000, happy: 18, fame: 1, desc: "Big 5 in the wild." },
  { id: "drakens",  label: "Drakensberg hike",         province: "KwaZulu-Natal",weeklyCost: 8000,  happy: 14, fame: 0, desc: "Mountains and rivers." },
  { id: "garden",   label: "Garden Route road trip",   province: "Western Cape", weeklyCost: 12000, happy: 16, fame: 0, desc: "George → Knysna → Plett." },
  { id: "sun_city", label: "Sun City weekend",         province: "North West",   weeklyCost: 18000, happy: 20, fame: 2, desc: "Casino & water park." },
  { id: "sandton",  label: "Sandton shopping spree",   province: "Gauteng",      weeklyCost: 25000, happy: 15, fame: 3, desc: "Be seen in the right places." },
  { id: "umhlanga", label: "Umhlanga beach week",      province: "KwaZulu-Natal",weeklyCost: 14000, happy: 16, fame: 1, desc: "Ocean and curry." },
  { id: "wine",     label: "Stellenbosch wine tour",   province: "Western Cape", weeklyCost: 22000, happy: 17, fame: 2, desc: "Cab Sav and cheese." },
  { id: "namaqua",  label: "Namaqualand flowers",      province: "Northern Cape",weeklyCost: 10000, happy: 14, fame: 0, desc: "Spring blooms." },
  { id: "dubai",    label: "Dubai flex (intl.)",       province: "Gauteng",      weeklyCost: 80000, happy: 25, fame: 8, desc: "Burj selfies for the gram." },
];

