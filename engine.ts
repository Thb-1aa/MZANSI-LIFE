import {
  CITIES, FIRST_NAMES_F, FIRST_NAMES_M, SURNAMES, JOBS, RANDOM_EVENTS, ACTIVITIES,
  CRIMES, GANGS, BACKGROUNDS, SOCIAL_POSTS, SPONSORS, RIVALS, PARTIES, POLITICAL_OFFICES,
  COLLEGES, POSTGRAD_STAGES, SCHOOLS, PARENT_OCCUPATIONS_BY_BACKGROUND, COURSES,
  PROVINCES, HOUSES, VEHICLES, BUSINESSES, VACATIONS, SOCIAL_PACKS, POPUP_EVENTS,
  type Background, type Gang, type SocialPost, type EduTrack, type GameEvent, type EventChoice,
} from "./data";

export type Gender = "male" | "female";

export type EduStage =
  | "none" | "creche" | "primary" | "high"
  | "matriculated" | "tvet" | "private_college" | "university"
  | "learnership" | "graduated" | "postgrad" | "dropped";

export type MatricResult = "bachelor" | "diploma" | "higher_cert" | "fail";
export type PostgradStage = "honours" | "masters" | "phd";

export type Relationship = {
  id: string; name: string;
  type: "parent" | "sibling" | "friend" | "partner" | "spouse" | "child";
  relation: number;
  age?: number;
  occupation?: string;
  alive?: boolean;
  wealth?: number;
};

export type LogEntry = { age: number; text: string; tone?: "good" | "bad" | "neutral" | "fame" | "crime" };
export type ActiveSponsor = { id: string; brand: string; annual: number; yearsLeft: number };
export type RivalState = { id: string; relation: number; beef: number; fame: number; followers: number };

export type AssetHouse = { id: string; label: string; value: number };
export type AssetVehicle = { id: string; label: string; value: number };
export type AssetBusiness = { id: string; label: string; value: number; annualIncome: number };

export type GangState = { id: string; rank: number; loyalty: number };
export type PrisonState = { gang?: string; reputation: number; sentence: number };

export type Character = {
  // Identity
  id: string;
  firstName: string;
  surname: string;
  gender: Gender;
  age: number;
  generation: number;
  parentName?: string; // legacy heir reference

  // Location
  city: string;
  province: string;
  background: Background;

  // Stats
  happy: number; health: number; smarts: number; looks: number;
  fame: number; notoriety: number;
  followers: number; engagement: number;
  scandals: number; scandalHeat: number;
  sponsorships: ActiveSponsor[];
  socialPacks: string[];
  money: number;

  // Career & Edu
  job?: { title: string; salary: number };
  edu: EduStage;
  schoolType: "public" | "private";
  matricResult?: MatricResult;
  eduTrack?: EduTrack;
  eduYearsLeft: number;
  course?: { id: string; year: number };
  qualifications: string[]; // completed course ids
  postgrad?: PostgradStage;
  postgradYearsLeft: number;
  achievements: string[];

  // Life state
  alive: boolean;
  inJail: boolean;
  jailYears: number;
  prison?: PrisonState;
  awaitingTrial?: { crimeId: string; bailAmount: number };
  gang?: GangState;
  party?: string;
  politicalOffice?: string;
  runningFor?: string;
  yearsToElection: number;

  // Province politics (per-province popularity for player's party)
  provincePopularity: Record<string, Record<string, number>>; // partyId -> provinceName -> popularity

  // Rivals & relationships
  rivals: RivalState[];
  relationships: Relationship[];

  // Assets
  houses: AssetHouse[];
  vehicles: AssetVehicle[];
  businesses: AssetBusiness[];

  // Family/legacy
  heirs: { id: string; name: string; age: number }[]; // computed from relationships at death
  married: boolean;

  // UI events
  pendingEvent?: GameEvent;
  log: LogEntry[];
};

const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
const rng = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const clamp = (n: number, min = 0, max = 100) => Math.max(min, Math.min(max, n));
const uid = () => Math.random().toString(36).slice(2, 9);

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
}

function defaultProvincePopularity(): Record<string, Record<string, number>> {
  const map: Record<string, Record<string, number>> = {};
  for (const party of PARTIES) {
    map[party.id] = {};
    for (const prov of PROVINCES) {
      map[party.id][prov.name] = prov.partyBias[party.id] ?? party.basePopularity;
    }
  }
  return map;
}

export function netWorth(c: Character): number {
  const houses = c.houses.reduce((s, h) => s + h.value, 0);
  const vehicles = c.vehicles.reduce((s, v) => s + v.value, 0);
  const businesses = c.businesses.reduce((s, b) => s + b.value, 0);
  const network = (c.followers / 1000) + (c.sponsorships.length * 500) + (c.relationships.filter(r => r.alive !== false).length * 50);
  return Math.round(c.money + houses + vehicles + businesses + network * 1000);
}

export function networkScore(c: Character): number {
  return Math.round((c.followers / 1000) + (c.sponsorships.length * 500) + (c.relationships.filter(r => r.alive !== false).length * 50) + c.rivals.filter(r => r.relation > 50).length * 200);
}

export function newCharacter(opts?: Partial<Pick<Character, "firstName" | "surname" | "gender" | "city" | "background">>): Character {
  const gender: Gender = opts?.gender ?? (Math.random() < 0.5 ? "male" : "female");
  const firstName = opts?.firstName || rand(gender === "male" ? FIRST_NAMES_M : FIRST_NAMES_F);
  const surname = opts?.surname || rand(SURNAMES);
  const background: Background = opts?.background ?? "township";
  const bg = BACKGROUNDS.find((b) => b.id === background)!;
  const cityObj = opts?.city ? CITIES.find((c) => c.name === opts.city)! : rand(CITIES);

  const occList = PARENT_OCCUPATIONS_BY_BACKGROUND[background];
  const wealthByBg = { township: 1, rural: 1, suburb: 3, luxury: 8 }[background];
  const mom: Relationship = {
    id: uid(), name: `${rand(FIRST_NAMES_F)} ${surname}`, type: "parent", relation: 90,
    age: 22 + Math.floor(Math.random() * 18), occupation: rand(occList), alive: true, wealth: wealthByBg,
  };
  const dad: Relationship = {
    id: uid(), name: `${rand(FIRST_NAMES_M)} ${surname}`, type: "parent", relation: 85,
    age: 24 + Math.floor(Math.random() * 20), occupation: rand(occList), alive: true, wealth: wealthByBg,
  };
  // siblings
  const siblings: Relationship[] = [];
  const sibCount = Math.floor(Math.random() * 3); // 0..2
  for (let i = 0; i < sibCount; i++) {
    const g: Gender = Math.random() < 0.5 ? "male" : "female";
    siblings.push({
      id: uid(),
      name: `${rand(g === "male" ? FIRST_NAMES_M : FIRST_NAMES_F)} ${surname}`,
      type: "sibling", relation: 60 + Math.floor(Math.random() * 30),
      age: Math.max(0, Math.floor(Math.random() * 12) - 6), alive: true,
    });
  }

  const rivals: RivalState[] = RIVALS.map((r) => ({
    id: r.id, relation: 30 + Math.floor(Math.random() * 20),
    beef: 0, fame: r.baseFame, followers: r.baseFollowers,
  }));

  return {
    id: uid(),
    firstName, surname, gender, age: 0, generation: 1,
    city: cityObj.name, province: cityObj.province, background,
    happy: bg.startHappy, health: 95,
    smarts: bg.startSmarts + Math.floor(Math.random() * 20),
    looks: 30 + Math.floor(Math.random() * 50),
    fame: 0, notoriety: 0,
    followers: 0, engagement: 50, scandals: 0, scandalHeat: 0,
    sponsorships: [], socialPacks: [],
    money: bg.startMoney,
    edu: "none",
    schoolType: background === "luxury" ? "private" : "public",
    eduYearsLeft: 0, postgradYearsLeft: 0,
    qualifications: [], achievements: [],
    yearsToElection: 0,
    provincePopularity: defaultProvincePopularity(),
    rivals,
    alive: true, inJail: false, jailYears: 0,
    houses: [], vehicles: [], businesses: [], heirs: [],
    relationships: [mom, dad, ...siblings],
    married: false,
    log: [
      { age: 0, text: `You were born ${gender === "male" ? "a boy" : "a girl"} in ${cityObj.name}, ${cityObj.province}. (${cityObj.vibe})`, tone: "good" },
      { age: 0, text: `Background: ${bg.label}. ${bg.desc}`, tone: "neutral" },
      { age: 0, text: `Mom: ${mom.name} (${mom.occupation}). Dad: ${dad.name} (${dad.occupation}).`, tone: "neutral" },
    ],
  };
}

// === Pop-up event picker ===
function pickEvent(c: Character): GameEvent | undefined {
  const pool = POPUP_EVENTS.filter(e => (!e.minAge || c.age >= e.minAge) && (!e.maxAge || c.age <= e.maxAge));
  if (!pool.length) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function resolveEvent(c: Character, choice: EventChoice): Character {
  const nc = { ...c, log: [...c.log], pendingEvent: undefined };
  const e = choice.effects || {};
  nc.happy = clamp(nc.happy + (e.happy ?? 0));
  nc.health = clamp(nc.health + (e.health ?? 0));
  nc.smarts = clamp(nc.smarts + (e.smarts ?? 0));
  nc.looks = clamp(nc.looks + (e.looks ?? 0));
  nc.money += e.money ?? 0;
  nc.fame = clamp(nc.fame + (e.fame ?? 0));
  nc.notoriety = clamp(nc.notoriety + (e.notoriety ?? 0));
  nc.scandals += e.scandals ?? 0;
  nc.followers = Math.max(0, nc.followers + (e.followers ?? 0));
  nc.log.push({ age: nc.age, text: `${choice.label} → ${choice.outcome}`, tone: (e.happy ?? 0) >= 0 ? "good" : "bad" });
  return nc;
}

export function ageUp(c: Character): Character {
  if (!c.alive) return c;
  if (c.pendingEvent) return c; // resolve event first
  const nc: Character = {
    ...c,
    log: [...c.log],
    relationships: c.relationships.map((r) => ({ ...r })),
    rivals: c.rivals.map((r) => ({ ...r })),
    sponsorships: c.sponsorships.map((s) => ({ ...s })),
    houses: [...c.houses], vehicles: [...c.vehicles], businesses: [...c.businesses],
    provincePopularity: { ...c.provincePopularity },
  };
  nc.age += 1;

  // Prison flow
  if (nc.inJail) {
    return prisonTick(nc);
  }

  // Education milestones
  if (nc.age === 3) {
    nc.edu = "creche";
    const ecd = nc.schoolType === "private" ? SCHOOLS.ecdPrivate : SCHOOLS.ecdPublic;
    nc.money -= ecd.feesPerYear;
    nc.smarts = clamp(nc.smarts + ecd.smartsBonus);
    nc.log.push({ age: nc.age, text: `Started ${ecd.label}.`, tone: "neutral" });
  }
  if (nc.age === 6) {
    nc.edu = "primary";
    nc.log.push({ age: nc.age, text: `Started Grade 1 at a ${nc.schoolType} school.`, tone: "neutral" });
  }
  if (nc.age >= 6 && nc.age <= 17 && (nc.edu === "primary" || nc.edu === "high")) {
    const school = nc.schoolType === "private" ? SCHOOLS.private : SCHOOLS.public;
    if (school.feesPerYear) nc.money -= school.feesPerYear;
    if (Math.random() < 0.5) nc.smarts = clamp(nc.smarts + 1 + school.smartsBonus);
  }
  if (nc.age === 13) {
    nc.edu = "high";
    nc.log.push({ age: nc.age, text: "Started high school. Matric is coming.", tone: "neutral" });
  }
  if (nc.age === 18 && nc.edu === "high") {
    const s = nc.smarts + (nc.schoolType === "private" ? 10 : 0);
    let result: MatricResult;
    if (s >= 75) result = "bachelor";
    else if (s >= 55) result = "diploma";
    else if (s >= 35) result = "higher_cert";
    else result = "fail";
    nc.matricResult = result;
    nc.edu = "matriculated";
    const msg = {
      bachelor: "Passed matric with a Bachelor pass! Universities are open.",
      diploma: "Passed matric with a Diploma pass. TVET & private college open.",
      higher_cert: "Got a Higher Certificate pass. Private college / learnership available.",
      fail: "Failed matric. Eish. Hustle, or try a learnership.",
    }[result];
    nc.log.push({ age: nc.age, text: msg, tone: result === "fail" ? "bad" : "good" });
    if (result === "fail") nc.happy = clamp(nc.happy - 15);
  }

  // Course progression (new system)
  if (nc.course) {
    const course = COURSES.find(co => co.id === nc.course!.id)!;
    nc.money -= course.feePerYear;
    nc.smarts = clamp(nc.smarts + Math.floor(20 / course.years));
    nc.course = { id: nc.course.id, year: nc.course.year + 1 };
    if (nc.course.year > course.years) {
      nc.qualifications = [...nc.qualifications, course.id];
      nc.achievements = [...nc.achievements, `Graduated ${course.name}`];
      nc.edu = "graduated";
      nc.course = undefined;
      nc.log.push({ age: nc.age, text: `🎓 Graduated from ${course.name}!`, tone: "good" });
      nc.happy = clamp(nc.happy + 12);
    }
  } else if (nc.eduTrack && nc.eduYearsLeft > 0) {
    // Legacy track support
    const col = COLLEGES.find((c) => c.id === nc.eduTrack)!;
    nc.money -= col.feesPerYear;
    if (col.stipend) nc.money += col.stipend;
    nc.smarts = clamp(nc.smarts + Math.floor(col.smartsGain / col.years));
    nc.eduYearsLeft -= 1;
    if (nc.eduYearsLeft <= 0) {
      nc.edu = "graduated";
      nc.log.push({ age: nc.age, text: `Graduated from ${col.label}!`, tone: "good" });
      nc.happy = clamp(nc.happy + 10);
    }
  }

  // Postgrad progression
  if (nc.postgrad && nc.postgradYearsLeft > 0) {
    nc.postgradYearsLeft -= 1;
    if (nc.postgradYearsLeft <= 0) {
      const pg = POSTGRAD_STAGES.find((p) => p.id === nc.postgrad)!;
      nc.smarts = clamp(nc.smarts + pg.smartsGain);
      nc.achievements = [...nc.achievements, `Completed ${pg.label}`];
      nc.log.push({ age: nc.age, text: `Completed ${pg.label}!`, tone: "good" });
      nc.postgrad = undefined;
    }
  }

  // Political office income & fame
  if (nc.politicalOffice) {
    const off = POLITICAL_OFFICES.find((o) => o.id === nc.politicalOffice);
    if (off) {
      nc.money += off.salary;
      nc.fame = clamp(nc.fame + off.fameGain);
    }
  }

  // Election
  if (nc.runningFor) {
    nc.yearsToElection -= 1;
    if (nc.yearsToElection <= 0) {
      const off = POLITICAL_OFFICES.find((o) => o.id === nc.runningFor)!;
      const party = PARTIES.find((p) => p.id === nc.party);
      const provincePop = party && nc.provincePopularity[party.id]?.[nc.province] || (party?.basePopularity ?? 0);
      const winScore = nc.fame * 0.55 + nc.smarts * 0.25 + provincePop * 0.6 - nc.notoriety * 0.4 + (Math.random() * 40 - 20);
      const threshold = 25 + off.minFame * 0.4;
      if (winScore >= threshold) {
        nc.politicalOffice = off.id;
        nc.achievements = [...nc.achievements, `Elected ${off.label}`];
        nc.log.push({ age: nc.age, text: `🗳 Won the election! Now ${off.label} (${party?.abbrev ?? "Ind."}).`, tone: "fame" });
        nc.happy = clamp(nc.happy + 20);
      } else {
        nc.log.push({ age: nc.age, text: `Lost the election for ${off.label}.`, tone: "bad" });
        nc.happy = clamp(nc.happy - 10);
      }
      nc.runningFor = undefined;
    }
  }

  // Province popularity drift
  for (const pid of Object.keys(nc.provincePopularity)) {
    const row = { ...nc.provincePopularity[pid] };
    for (const prov of Object.keys(row)) row[prov] = clamp(row[prov] + (Math.random() * 4 - 2), 0, 95);
    nc.provincePopularity[pid] = row;
  }

  // Parents age
  nc.relationships = nc.relationships.map((r) => {
    if ((r.type === "parent" || r.type === "sibling") && r.alive) {
      const newAge = (r.age ?? 50) + 1;
      const dRisk = r.type === "parent" ? Math.max(0, (newAge - 65) * 0.012) : Math.max(0, (newAge - 70) * 0.008);
      if (Math.random() < dRisk) {
        const inheritance = r.type === "parent" ? (r.wealth ?? 1) * 25000 : 0;
        nc.money += inheritance;
        nc.happy = clamp(nc.happy - (r.type === "parent" ? 25 : 12));
        nc.log.push({ age: nc.age, text: `${r.name} passed away at ${newAge}.${inheritance ? ` Inheritance R${inheritance.toLocaleString()}.` : ""}`, tone: "bad" });
        return { ...r, alive: false, age: newAge };
      }
      return { ...r, age: newAge };
    }
    if (r.type === "child" && r.alive) {
      return { ...r, age: (r.age ?? 0) + 1 };
    }
    return r;
  });

  // Rivals tick
  nc.rivals = nc.rivals.map((rv) => {
    let { fame, followers, beef, relation } = rv;
    fame = clamp(fame + (Math.random() * 4 - 2));
    followers = Math.max(0, Math.floor(followers * (0.98 + Math.random() * 0.05)));
    if (nc.followers > 1000) {
      if (beef > 40 && Math.random() < 0.25) {
        const def = RIVALS.find(r => r.id === rv.id);
        const loss = Math.floor(nc.followers * (0.02 + beef / 500));
        nc.followers = Math.max(0, nc.followers - loss);
        nc.engagement = clamp(nc.engagement - 2);
        nc.log.push({ age: nc.age, text: `🗣 ${def?.name ?? "Rival"} subtweeted you. -${formatCount(loss)} followers.`, tone: "bad" });
      } else if (relation > 60 && Math.random() < 0.2) {
        const def = RIVALS.find(r => r.id === rv.id);
        const gain = Math.floor(followers * 0.005);
        nc.followers += gain;
        nc.log.push({ age: nc.age, text: `🤝 ${def?.name ?? "Rival"} shouted you out! +${formatCount(gain)} followers.`, tone: "fame" });
      }
    }
    beef = Math.max(0, beef - 2);
    return { ...rv, fame, followers, beef, relation };
  });

  // Job income (with rent based on COL)
  if (nc.job) {
    nc.money += nc.job.salary;
    if (nc.age >= 18) {
      const prov = PROVINCES.find(p => p.name === nc.province);
      const col = prov?.colMultiplier ?? 1;
      nc.money -= Math.floor(nc.job.salary * 0.33 * col);
    }
    const jobDef = JOBS.find(j => j.title === nc.job!.title);
    if (jobDef?.fameGain) nc.fame = clamp(nc.fame + jobDef.fameGain + Math.floor(Math.random() * 5));
  }

  // Business passive income
  for (const b of nc.businesses) {
    nc.money += b.annualIncome;
  }
  // House upkeep
  for (const h of nc.houses) {
    const def = HOUSES.find(x => x.id === h.id);
    nc.money -= (def?.monthly ?? 0) * 12;
  }

  // Sponsors
  if (nc.sponsorships.length) {
    let earned = 0;
    nc.sponsorships = nc.sponsorships
      .map(s => { earned += s.annual; return { ...s, yearsLeft: s.yearsLeft - 1 }; })
      .filter(s => {
        if (s.yearsLeft <= 0) { nc.log.push({ age: nc.age, text: `${s.brand} sponsorship ended.`, tone: "neutral" }); return false; }
        const def = SPONSORS.find(d => d.id === s.id);
        if (def?.maxNotoriety && nc.notoriety > def.maxNotoriety) {
          nc.log.push({ age: nc.age, text: `${s.brand} cut ties — too much heat.`, tone: "bad" });
          nc.happy = clamp(nc.happy - 5);
          return false;
        }
        return true;
      });
    if (earned > 0) {
      nc.money += earned;
      nc.log.push({ age: nc.age, text: `Sponsorship cheques: R${earned.toLocaleString()}.`, tone: "fame" });
    }
  }

  // Organic follower growth & decay
  if (nc.fame > 0) {
    const organic = Math.floor(nc.fame * nc.fame * 0.8 + nc.followers * 0.02);
    nc.followers += organic;
  } else if (nc.followers > 0) {
    nc.followers = Math.max(0, Math.floor(nc.followers * 0.92));
    nc.engagement = clamp(nc.engagement - 1);
  }

  // Auto sponsor offer (only if not in scandal)
  if (nc.scandalHeat < 30) {
    const eligible = SPONSORS.filter((s) =>
      nc.followers >= s.minFollowers && nc.engagement >= s.minEngagement &&
      (!s.maxNotoriety || nc.notoriety <= s.maxNotoriety) &&
      !nc.sponsorships.some((a) => a.id === s.id)
    );
    if (eligible.length && Math.random() < 0.7) {
      const s = eligible[eligible.length - 1];
      nc.sponsorships.push({ id: s.id, brand: s.brand, annual: s.annual, yearsLeft: s.years });
      nc.log.push({ age: nc.age, text: `📣 ${s.brand} signed you for R${s.annual.toLocaleString()}/yr.`, tone: "fame" });
      nc.happy = clamp(nc.happy + 8);
    }
  }

  // Scandal heat cool-down
  nc.scandalHeat = Math.max(0, nc.scandalHeat - 4);

  // Fame decay if not feeding
  if (nc.fame > 0 && (!nc.job || !JOBS.find((j) => j.title === nc.job!.title)?.fameGain)) {
    nc.fame = clamp(nc.fame - 2);
  }

  // Health decay
  if (nc.age > 40) nc.health = clamp(nc.health - Math.floor(Math.random() * 3));
  if (nc.age > 65) nc.health = clamp(nc.health - Math.floor(Math.random() * 5));

  // SAPS heat
  if (nc.notoriety > 40 && Math.random() < nc.notoriety / 200) {
    nc.log.push({ age: nc.age, text: "SAPS raided your spot. Nothing found... yet.", tone: "bad" });
    nc.happy = clamp(nc.happy - 8);
  }

  // Pop-up event (interactive)
  if (Math.random() < 0.4) {
    const ev = pickEvent(nc);
    if (ev) nc.pendingEvent = ev;
  } else if (Math.random() < 0.4) {
    // Or fallback flavour event
    const ev = rand(RANDOM_EVENTS);
    nc.happy = clamp(nc.happy + (ev.happy ?? 0));
    nc.health = clamp(nc.health + (ev.health ?? 0));
    nc.money += (ev as { money?: number }).money ?? 0;
    nc.log.push({ age: nc.age, text: ev.text, tone: (ev.happy ?? 0) >= 0 ? "good" : "bad" });
  }

  // Death
  const deathChance = Math.max(0, (nc.age - 60) * 0.01) + (100 - nc.health) * 0.001;
  if (Math.random() < deathChance || nc.health <= 0) {
    nc.alive = false;
    nc.heirs = nc.relationships.filter(r => r.type === "child" && r.alive).map(r => ({ id: r.id, name: r.name, age: r.age ?? 0 }));
    nc.log.push({ age: nc.age, text: `You died at age ${nc.age}. Robala ka khotso.`, tone: "bad" });
  }

  return nc;
}

// === Jobs ===

export function availableJobs(c: Character) {
  return JOBS.filter((j) => {
    if (c.age < j.minAge) return false;
    if (j.qualification && !c.qualifications.includes(j.qualification)) return false;
    if (j.minSmarts && c.smarts < j.minSmarts) return false;
    if (j.minFame && c.fame < j.minFame) return false;
    if (j.minNotoriety && c.notoriety < j.minNotoriety) return false;
    return true;
  });
}

export function jobsRequiringBribe(c: Character) {
  // jobs that the player doesn't qualify for but can corrupt their way in
  return JOBS.filter(j => j.corruptionCost && c.age >= j.minAge && c.money >= j.corruptionCost);
}

export function applyJob(c: Character, jobTitle: string, method: "normal" | "bribe" = "normal"): Character {
  if (c.inJail) return c;
  const job = JOBS.find((j) => j.title === jobTitle);
  if (!job) return c;
  const nc = { ...c, log: [...c.log] };

  if (method === "bribe") {
    if (!job.corruptionCost || nc.money < job.corruptionCost) {
      nc.log.push({ age: nc.age, text: `Can't bribe your way into ${job.title}.`, tone: "bad" });
      return nc;
    }
    nc.money -= job.corruptionCost;
    nc.scandalHeat = clamp(nc.scandalHeat + 20);
    nc.notoriety = clamp(nc.notoriety + 5);
    if (Math.random() < 0.25) {
      nc.log.push({ age: nc.age, text: `Bribe to HR for ${job.title} EXPOSED! Scandal.`, tone: "bad" });
      nc.scandals += 1;
      return nc;
    }
    nc.job = { title: job.title, salary: job.salary };
    nc.log.push({ age: nc.age, text: `Bribed your way into ${job.title}. Salary R${job.salary.toLocaleString()}.`, tone: "crime" });
    return nc;
  }

  const fameBoost = job.category === "fame" ? c.fame / 100 : 0;
  const followerBoost = job.category === "fame" ? Math.min(0.3, c.followers / 2_000_000) : 0;
  const success = Math.random() < 0.35 + c.smarts / 250 + c.looks / 400 + fameBoost * 0.5 + followerBoost;
  if (success) {
    nc.job = { title: job.title, salary: job.salary };
    nc.log.push({ age: nc.age, text: `Hired as ${job.title}! Salary R${job.salary.toLocaleString()}/yr.`, tone: "good" });
  } else {
    nc.log.push({ age: nc.age, text: `Application for ${job.title} rejected.`, tone: "bad" });
    nc.happy = clamp(nc.happy - 5);
  }
  return nc;
}

export function quitJob(c: Character): Character {
  if (!c.job) return c;
  return { ...c, job: undefined, log: [...c.log, { age: c.age, text: `Quit job as ${c.job.title}.`, tone: "neutral" }] };
}

// === Activities & crimes ===

export function doActivity(c: Character, id: string): Character {
  if (c.inJail) return c;
  const a = ACTIVITIES.find(x => x.id === id);
  if (!a) return c;
  if (a.minAge && c.age < a.minAge) return c;
  const nc = { ...c, log: [...c.log] };
  nc.happy = clamp(nc.happy + (a.happy ?? 0));
  nc.health = clamp(nc.health + (a.health ?? 0));
  nc.smarts = clamp(nc.smarts + (a.smarts ?? 0));
  nc.looks = clamp(nc.looks + (a.looks ?? 0));
  nc.money += a.money ?? 0;
  if (a.fameGain) nc.fame = clamp(nc.fame + a.fameGain + Math.floor(Math.random() * 3));
  nc.log.push({ age: nc.age, text: `${a.label}.`, tone: a.fameGain ? "fame" : (a.happy ?? 0) >= 0 ? "good" : "neutral" });
  return nc;
}

export function availableCrimes(c: Character) {
  return CRIMES.filter((cr) => c.age >= cr.minAge && (!cr.minNotoriety || c.notoriety >= cr.minNotoriety));
}

export function commitCrime(c: Character, crimeId: string): Character {
  if (c.inJail || !c.alive) return c;
  const crime = CRIMES.find((x) => x.id === crimeId);
  if (!crime) return c;
  const nc = { ...c, log: [...c.log] };
  const triggerScandal = () => {
    if (nc.followers < 5000) return;
    nc.scandals += 1; nc.scandalHeat = clamp(nc.scandalHeat + 40);
    nc.engagement = clamp(nc.engagement - 15);
    if (nc.sponsorships.length) {
      nc.sponsorships.forEach(s => nc.log.push({ age: nc.age, text: `${s.brand} cut ties — scandal.`, tone: "bad" }));
      nc.sponsorships = [];
    }
    const buzz = Math.floor(nc.followers * 0.15);
    nc.followers += buzz;
    nc.log.push({ age: nc.age, text: `🚨 Scandal! +${buzz.toLocaleString()} hate-followers.`, tone: "bad" });
  };
  const success = Math.random() < crime.successBase + c.smarts / 400;
  if (success) {
    const cash = rng(crime.payout[0], crime.payout[1]);
    nc.money += cash;
    nc.notoriety = clamp(nc.notoriety + crime.notoriety);
    nc.happy = clamp(nc.happy + 5);
    nc.log.push({ age: nc.age, text: `${crime.label}: success. R${cash.toLocaleString()}.`, tone: "crime" });
    if (Math.random() < crime.jailRisk * 0.3) {
      arrestForCrime(nc, crime.id, rng(1, 5));
      triggerScandal();
    }
  } else {
    const dieRoll = Math.random();
    if (dieRoll < crime.deathRisk) {
      nc.alive = false;
      nc.log.push({ age: nc.age, text: `${crime.label}: died in the shootout. RIP.`, tone: "bad" });
      return nc;
    }
    if (dieRoll < crime.deathRisk + crime.jailRisk) {
      arrestForCrime(nc, crime.id, rng(2, 12));
      triggerScandal();
    } else {
      nc.health = clamp(nc.health + (crime.health ?? -5));
      nc.happy = clamp(nc.happy - 5);
      nc.log.push({ age: nc.age, text: `${crime.label}: failed but escaped.`, tone: "bad" });
    }
  }
  return nc;
}

// === Arrest / Bail / Trial / Prison ===

function arrestForCrime(c: Character, crimeId: string, years: number) {
  const crime = CRIMES.find(x => x.id === crimeId);
  const bail = (crime?.payout[1] ?? 50000) * 2;
  c.awaitingTrial = { crimeId, bailAmount: bail };
  c.notoriety = clamp(c.notoriety + Math.floor((crime?.notoriety ?? 5) / 2));
  c.log.push({ age: c.age, text: `Arrested for ${crime?.label ?? "a crime"}. Bail set at R${bail.toLocaleString()}.`, tone: "bad" });
  // pre-set sentence target
  c.jailYears = years;
}

export function postBail(c: Character): Character {
  if (!c.awaitingTrial) return c;
  if (c.money < c.awaitingTrial.bailAmount) {
    return { ...c, log: [...c.log, { age: c.age, text: "Can't afford bail. Stay in remand.", tone: "bad" }] };
  }
  const nc = { ...c, money: c.money - c.awaitingTrial.bailAmount, log: [...c.log] };
  nc.log.push({ age: nc.age, text: `Posted bail R${c.awaitingTrial.bailAmount.toLocaleString()}. Out pending trial.`, tone: "neutral" });
  return nc;
}

export function standTrial(c: Character, useLawyer: boolean, bribe: boolean): Character {
  if (!c.awaitingTrial) return c;
  const nc = { ...c, log: [...c.log] };
  let acquitChance = 0.15 + c.smarts / 500;
  if (useLawyer) {
    const cost = 80000;
    if (nc.money >= cost) {
      nc.money -= cost;
      acquitChance += 0.35;
      nc.log.push({ age: nc.age, text: `Hired a top advocate (R${cost.toLocaleString()}).`, tone: "neutral" });
    }
  }
  if (bribe) {
    const cost = 150000;
    if (nc.money >= cost) {
      nc.money -= cost;
      acquitChance += 0.5;
      nc.scandalHeat = clamp(nc.scandalHeat + 30);
      nc.log.push({ age: nc.age, text: `Bribed someone in the system (risky).`, tone: "crime" });
      if (Math.random() < 0.2) {
        nc.log.push({ age: nc.age, text: `🚨 Bribery EXPOSED! Extra charges.`, tone: "bad" });
        nc.scandals += 1;
        acquitChance = 0;
      }
    }
  }
  if (Math.random() < acquitChance) {
    nc.log.push({ age: nc.age, text: `Acquitted! You walk free.`, tone: "good" });
    nc.awaitingTrial = undefined;
    nc.jailYears = 0;
  } else {
    const sentence = nc.jailYears || 3;
    nc.inJail = true;
    nc.jailYears = sentence;
    nc.prison = { reputation: 0, sentence };
    nc.awaitingTrial = undefined;
    nc.log.push({ age: nc.age, text: `Sentenced to ${sentence} years.`, tone: "bad" });
    if (nc.job) nc.job = undefined;
  }
  return nc;
}

function prisonTick(nc: Character): Character {
  nc.jailYears -= 1;
  nc.happy = clamp(nc.happy - 6);
  nc.health = clamp(nc.health - 2);
  // brutal random event
  const events = [
    { text: "Got into a yard fight.", effect: () => { nc.health = clamp(nc.health - 8); nc.prison && (nc.prison.reputation += 5); } },
    { text: "Joined the gym crew. Got swole.", effect: () => { nc.health = clamp(nc.health + 4); nc.looks = clamp(nc.looks + 2); } },
    { text: "Studied for a correspondence course.", effect: () => { nc.smarts = clamp(nc.smarts + 4); } },
    { text: "Got stabbed in the showers.", effect: () => { nc.health = clamp(nc.health - 25); } },
    { text: "Solitary confinement for a month.", effect: () => { nc.happy = clamp(nc.happy - 15); } },
    { text: "Assaulted by a senior inmate.", effect: () => { nc.health = clamp(nc.health - 15); nc.happy = clamp(nc.happy - 20); } },
    { text: "Sold smuggled cigarettes.", effect: () => { nc.money += 2000; if (nc.prison) nc.prison.reputation += 3; } },
    { text: "Prison riot broke out.", effect: () => { nc.health = clamp(nc.health - 12); nc.happy = clamp(nc.happy - 10); } },
  ];
  const ev = events[Math.floor(Math.random() * events.length)];
  ev.effect();
  nc.log.push({ age: nc.age, text: `[Prison] ${ev.text}`, tone: "bad" });

  if (nc.jailYears <= 0) {
    nc.inJail = false;
    nc.notoriety = clamp(nc.notoriety + 10);
    nc.log.push({ age: nc.age, text: "Released from prison. Society won't forget.", tone: "neutral" });
  }
  if (nc.health <= 0) {
    nc.alive = false;
    nc.log.push({ age: nc.age, text: "Died in prison.", tone: "bad" });
  }
  return nc;
}

export type PrisonAction = "fight" | "gym" | "study" | "smuggle" | "join_gang" | "escape" | "parole";

export function prisonAction(c: Character, action: PrisonAction, gangId?: string): Character {
  if (!c.inJail) return c;
  const nc = { ...c, log: [...c.log] };
  switch (action) {
    case "fight":
      nc.health = clamp(nc.health - rng(5, 20));
      if (nc.prison) nc.prison.reputation += 8;
      nc.log.push({ age: nc.age, text: `[Prison] Picked a fight. Reputation +8.`, tone: "crime" });
      break;
    case "gym":
      nc.health = clamp(nc.health + 6);
      nc.looks = clamp(nc.looks + 3);
      nc.log.push({ age: nc.age, text: `[Prison] Hit the prison gym.`, tone: "neutral" });
      break;
    case "study":
      nc.smarts = clamp(nc.smarts + 6);
      nc.log.push({ age: nc.age, text: `[Prison] Studied through UNISA correspondence.`, tone: "good" });
      break;
    case "smuggle":
      if (Math.random() < 0.6) { nc.money += rng(3000, 12000); nc.log.push({ age: nc.age, text: `[Prison] Smuggling run paid off.`, tone: "crime" }); }
      else { nc.jailYears += 1; nc.log.push({ age: nc.age, text: `[Prison] Caught smuggling. +1 year.`, tone: "bad" }); }
      break;
    case "join_gang":
      if (gangId) { nc.prison = { ...(nc.prison ?? { reputation: 0, sentence: nc.jailYears }), gang: gangId }; nc.log.push({ age: nc.age, text: `[Prison] Initiated into ${GANGS.find(g => g.id === gangId)?.name ?? "a gang"}.`, tone: "crime" }); }
      break;
    case "escape":
      if (Math.random() < 0.05) { nc.inJail = false; nc.jailYears = 0; nc.notoriety = clamp(nc.notoriety + 30); nc.log.push({ age: nc.age, text: `[Prison] ESCAPED! On the run.`, tone: "crime" }); }
      else { nc.jailYears += 5; nc.health = clamp(nc.health - 20); nc.log.push({ age: nc.age, text: `[Prison] Escape failed. +5 years, beaten by guards.`, tone: "bad" }); }
      break;
    case "parole":
      if (nc.prison && nc.prison.reputation < 20 && Math.random() < 0.4 + nc.smarts / 300) {
        nc.inJail = false; nc.jailYears = 0;
        nc.log.push({ age: nc.age, text: `[Prison] Parole granted. Out on good behaviour.`, tone: "good" });
      } else {
        nc.log.push({ age: nc.age, text: `[Prison] Parole denied.`, tone: "bad" });
      }
      break;
  }
  return nc;
}

// === Social media posts ===

export function availableSocialPosts(c: Character): SocialPost[] {
  return SOCIAL_POSTS.filter(p => c.age >= p.minAge);
}

export function makePost(c: Character, postId: string): Character {
  if (c.inJail || !c.alive) return c;
  const post = SOCIAL_POSTS.find(p => p.id === postId);
  if (!post) return c;
  if (c.money < post.cost) return { ...c, log: [...c.log, { age: c.age, text: `Can't afford "${post.label}".`, tone: "bad" }] };
  const nc = { ...c, log: [...c.log], sponsorships: [...c.sponsorships] };
  nc.money -= post.cost;
  const looksFactor = 1 + c.looks / 200;
  const reach = Math.floor((post.baseReach + post.fameMultiplier * c.fame) * looksFactor * (0.7 + Math.random() * 0.6));
  const viral = Math.random() < 0.08 + c.fame / 400;
  const gained = viral ? reach * (3 + Math.floor(Math.random() * 5)) : reach;
  if (post.scandalRisk && Math.random() < post.scandalRisk) {
    nc.scandals += 1; nc.scandalHeat = clamp(nc.scandalHeat + 30);
    nc.engagement = clamp(nc.engagement - 10); nc.notoriety = clamp(nc.notoriety + 5);
    const lost = Math.floor(nc.followers * 0.08);
    nc.followers = Math.max(0, nc.followers - lost);
    if (nc.sponsorships.length) {
      nc.sponsorships.forEach(s => nc.log.push({ age: nc.age, text: `${s.brand} dropped you over the post.`, tone: "bad" }));
      nc.sponsorships = [];
    }
    nc.log.push({ age: nc.age, text: `🚨 "${post.label}" backfired! -${formatCount(lost)} followers.`, tone: "bad" });
    nc.happy = clamp(nc.happy - 8);
    return nc;
  }
  nc.followers += gained;
  nc.engagement = clamp(nc.engagement + post.engagementDelta);
  nc.happy = clamp(nc.happy + (post.happy ?? 0));
  if (post.fameGain) nc.fame = clamp(nc.fame + post.fameGain);
  nc.log.push({ age: nc.age, text: `${post.label}${viral ? " — went VIRAL!" : ""} +${formatCount(gained)} followers.`, tone: "fame" });
  return nc;
}

export function buySocialPack(c: Character, packId: string): Character {
  const p = SOCIAL_PACKS.find(x => x.id === packId);
  if (!p || c.money < p.cost) return c;
  const nc = { ...c, log: [...c.log], socialPacks: [...c.socialPacks, p.id] };
  nc.money -= p.cost;
  if (p.followers) nc.followers += p.followers;
  if (p.engagement) nc.engagement = clamp(nc.engagement + p.engagement);
  if (p.fame) nc.fame = clamp(nc.fame + p.fame);
  if (p.scandalRisk && Math.random() < p.scandalRisk) {
    nc.scandals += 1; nc.scandalHeat = clamp(nc.scandalHeat + 25);
    nc.log.push({ age: nc.age, text: `🚨 Caught buying ${p.label}! Scandal.`, tone: "bad" });
  } else {
    nc.log.push({ age: nc.age, text: `Bought ${p.label}.`, tone: "neutral" });
  }
  return nc;
}

// === Rivals ===

export type RivalAction = "mention" | "collab" | "diss" | "apology" | "feature";

export function interactRival(c: Character, rivalId: string, action: RivalAction): Character {
  if (!c.alive || c.inJail) return c;
  const rv = c.rivals.find(r => r.id === rivalId);
  const def = RIVALS.find(r => r.id === rivalId);
  if (!rv || !def) return c;
  const nc = { ...c, log: [...c.log], rivals: c.rivals.map(r => ({ ...r })) };
  const target = nc.rivals.find(r => r.id === rivalId)!;
  const tweak = (rel: number, beef: number) => { target.relation = clamp(target.relation + rel); target.beef = clamp(target.beef + beef); };
  switch (action) {
    case "mention": { const gain = 500 + Math.floor(target.fame * 30); nc.followers += gain; nc.fame = clamp(nc.fame + 1); tweak(4, -1); nc.log.push({ age: nc.age, text: `Mentioned ${def.name}. +${formatCount(gain)} followers.`, tone: "fame" }); break; }
    case "collab": {
      if (target.relation < 40) { nc.log.push({ age: nc.age, text: `${def.name} turned down your collab.`, tone: "bad" }); break; }
      const gain = Math.floor(target.followers * 0.03); nc.followers += gain; nc.fame = clamp(nc.fame + 6); nc.engagement = clamp(nc.engagement + 4); tweak(6, -2); nc.money -= 20000;
      nc.log.push({ age: nc.age, text: `🎤 Collab with ${def.name}! +${formatCount(gain)}.`, tone: "fame" }); break;
    }
    case "diss": {
      const reach = 2000 + Math.floor(nc.fame * 200 + target.fame * 200); nc.followers += reach; nc.fame = clamp(nc.fame + 4); tweak(-15, 25);
      if (Math.random() < 0.4) { nc.scandals += 1; nc.scandalHeat = clamp(nc.scandalHeat + 25); nc.notoriety = clamp(nc.notoriety + 6); nc.engagement = clamp(nc.engagement - 8);
        if (nc.sponsorships.length) { nc.sponsorships.forEach(s => nc.log.push({ age: nc.age, text: `${s.brand} bounced.`, tone: "bad" })); nc.sponsorships = []; }
        nc.log.push({ age: nc.age, text: `🚨 Diss on ${def.name} backfired!`, tone: "bad" });
      } else { nc.log.push({ age: nc.age, text: `🔥 Diss on ${def.name} blew up. +${formatCount(reach)}.`, tone: "fame" }); }
      break;
    }
    case "apology": { tweak(15, -30); nc.engagement = clamp(nc.engagement + 4); nc.fame = clamp(nc.fame - 1); nc.scandalHeat = Math.max(0, nc.scandalHeat - 15); nc.log.push({ age: nc.age, text: `Apologised to ${def.name}.`, tone: "neutral" }); break; }
    case "feature": {
      if (nc.fame < target.fame - 20) { nc.log.push({ age: nc.age, text: `${def.name} won't feature you yet.`, tone: "bad" }); break; }
      const pay = 50000 + Math.floor(target.fame * 5000); nc.money += pay; nc.fame = clamp(nc.fame + 8); nc.followers += Math.floor(target.followers * 0.04); tweak(8, -3);
      nc.log.push({ age: nc.age, text: `🎬 Featured by ${def.name}. R${pay.toLocaleString()}.`, tone: "fame" }); break;
    }
  }
  return nc;
}

// === Gangs (with ranks & missions) ===

export function availableGangs(c: Character): Gang[] {
  return GANGS.filter(g => c.age >= g.joinAge && !c.gang);
}

export function joinGang(c: Character, gangId: string): Character {
  const g = GANGS.find(x => x.id === gangId);
  if (!g || c.gang) return c;
  return { ...c, gang: { id: g.id, rank: 0, loyalty: 30 }, notoriety: clamp(c.notoriety + 10), log: [...c.log, { age: c.age, text: `Joined ${g.name}. Rank: ${g.ranks[0]}.`, tone: "crime" }] };
}

export function leaveGang(c: Character): Character {
  if (!c.gang) return c;
  const g = GANGS.find(x => x.id === c.gang!.id);
  if (Math.random() < 0.3) return { ...c, alive: false, log: [...c.log, { age: c.age, text: `Tried to leave ${g?.name}. They put a hit on you.`, tone: "bad" }] };
  return { ...c, gang: undefined, log: [...c.log, { age: c.age, text: `Left ${g?.name}. Watch your back.`, tone: "neutral" }] };
}

export function gangMission(c: Character, missionId: string): Character {
  if (!c.gang) return c;
  const g = GANGS.find(x => x.id === c.gang!.id)!;
  const m = g.missions.find(x => x.id === missionId);
  if (!m || c.gang.rank < m.minRank) return c;
  const nc = { ...c, log: [...c.log], gang: { ...c.gang } };
  const dieRoll = Math.random();
  if (dieRoll < m.deathRisk) { nc.alive = false; nc.log.push({ age: nc.age, text: `${m.label}: killed on the job. RIP.`, tone: "bad" }); return nc; }
  if (dieRoll < m.deathRisk + m.jailRisk) {
    arrestForCrime(nc, "hijack", rng(3, 10));
    nc.log.push({ age: nc.age, text: `${m.label}: caught. Arrested.`, tone: "bad" });
    return nc;
  }
  const cash = rng(m.payout[0], m.payout[1]);
  nc.money += cash;
  nc.notoriety = clamp(nc.notoriety + m.notoriety);
  nc.gang.loyalty = clamp(nc.gang.loyalty + m.loyaltyGain);
  if (m.fameGain) nc.fame = clamp(nc.fame + m.fameGain);
  nc.log.push({ age: nc.age, text: `[${g.name}] ${m.label}: R${cash.toLocaleString()}.`, tone: "crime" });
  // promotion check
  if (nc.gang.loyalty >= 50 + nc.gang.rank * 20 && nc.gang.rank < g.ranks.length - 1) {
    nc.gang.rank += 1;
    nc.gang.loyalty = 30;
    nc.log.push({ age: nc.age, text: `[${g.name}] Promoted to ${g.ranks[nc.gang.rank]}!`, tone: "crime" });
  }
  return nc;
}

// === Education actions ===

export function enrollPrivateSchool(c: Character): Character {
  if (c.age >= 13 || c.schoolType === "private") return c;
  if (c.money < 80000) return { ...c, log: [...c.log, { age: c.age, text: "Can't afford private school.", tone: "bad" }] };
  return { ...c, schoolType: "private", log: [...c.log, { age: c.age, text: "Switched to private school.", tone: "good" }] };
}

export function enrollCourse(c: Character, courseId: string): Character {
  if (c.edu !== "matriculated" && c.edu !== "graduated") return c;
  if (c.course) return c;
  const co = COURSES.find(x => x.id === courseId);
  if (!co) return c;
  if (c.matricResult === "fail") return { ...c, log: [...c.log, { age: c.age, text: `${co.name}: matric fail blocks this.`, tone: "bad" }] };
  if (co.type === "uni" && c.matricResult !== "bachelor") return { ...c, log: [...c.log, { age: c.age, text: `${co.name} needs a Bachelor pass.`, tone: "bad" }] };
  if (c.smarts < co.minSmarts) return { ...c, log: [...c.log, { age: c.age, text: `${co.name} needs ${co.minSmarts}+ smarts.`, tone: "bad" }] };
  if (c.money < co.feePerYear) return { ...c, log: [...c.log, { age: c.age, text: `Can't afford first year (R${co.feePerYear.toLocaleString()}).`, tone: "bad" }] };
  const stage: EduStage = co.type === "uni" ? "university" : co.type === "tvet" ? "tvet" : "private_college";
  return {
    ...c, edu: stage, course: { id: co.id, year: 1 }, eduTrack: co.type === "uni" ? "university" : co.type === "tvet" ? "tvet" : "private_college",
    log: [...c.log, { age: c.age, text: `Enrolled in ${co.name}.`, tone: "good" }],
  };
}

export function chooseEduTrack(c: Character, track: EduTrack): Character {
  // legacy single-track enroll (no specific course)
  if (c.edu !== "matriculated") return c;
  const col = COLLEGES.find(x => x.id === track)!;
  const stage: EduStage = track === "tvet" ? "tvet" : track === "private_college" ? "private_college" : track === "learnership" ? "learnership" : "university";
  return { ...c, edu: stage, eduTrack: track, eduYearsLeft: col.years, log: [...c.log, { age: c.age, text: `Enrolled in ${col.label}.`, tone: "good" }] };
}

export function enrollPostgrad(c: Character, stage: PostgradStage): Character {
  if (c.edu !== "graduated") return c;
  if (c.postgrad) return c;
  const pg = POSTGRAD_STAGES.find(p => p.id === stage)!;
  if (c.money < pg.fees) return { ...c, log: [...c.log, { age: c.age, text: `Can't afford ${pg.label}.`, tone: "bad" }] };
  return { ...c, postgrad: stage, postgradYearsLeft: pg.years, edu: "postgrad", money: c.money - pg.fees,
    log: [...c.log, { age: c.age, text: `Enrolled in ${pg.label}.`, tone: "good" }] };
}

// === Family ===

export function engageNpc(c: Character, relId: string, action: "talk" | "compliment" | "gift" | "argue" | "help" | "askMoney"): Character {
  const r = c.relationships.find(x => x.id === relId);
  if (!r || r.alive === false) return c;
  const nc = { ...c, log: [...c.log], relationships: c.relationships.map(x => ({ ...x })) };
  const tgt = nc.relationships.find(x => x.id === relId)!;
  switch (action) {
    case "talk": tgt.relation = clamp(tgt.relation + 4); nc.happy = clamp(nc.happy + 3); nc.log.push({ age: nc.age, text: `Talked with ${r.name}.`, tone: "good" }); break;
    case "compliment": tgt.relation = clamp(tgt.relation + 6); nc.log.push({ age: nc.age, text: `Complimented ${r.name}.`, tone: "good" }); break;
    case "gift":
      if (nc.money < 2000) { nc.log.push({ age: nc.age, text: `Can't afford a gift.`, tone: "bad" }); break; }
      nc.money -= 2000; tgt.relation = clamp(tgt.relation + 10); nc.log.push({ age: nc.age, text: `Gifted ${r.name} (R2000).`, tone: "good" }); break;
    case "argue": tgt.relation = clamp(tgt.relation - 12); nc.happy = clamp(nc.happy - 4); nc.log.push({ age: nc.age, text: `Argued with ${r.name}.`, tone: "bad" }); break;
    case "help": tgt.relation = clamp(tgt.relation + 8); nc.happy = clamp(nc.happy + 4); nc.log.push({ age: nc.age, text: `Helped ${r.name} out.`, tone: "good" }); break;
    case "askMoney":
      if (tgt.relation < 50 || (r.wealth ?? 0) < 1) { nc.log.push({ age: nc.age, text: `${r.name} said no.`, tone: "bad" }); break; }
      { const amt = (r.wealth ?? 1) * (1000 + Math.floor(Math.random() * 4000));
        nc.money += amt; tgt.relation = clamp(tgt.relation - 5);
        nc.log.push({ age: nc.age, text: `${r.name} gave you R${amt.toLocaleString()}.`, tone: "good" }); }
      break;
  }
  return nc;
}

// Legacy helpers kept for back-compat
export const talkParent = (c: Character, id: string) => engageNpc(c, id, "talk");
export const askParentMoney = (c: Character, id: string) => engageNpc(c, id, "askMoney");
export const argueParent = (c: Character, id: string) => engageNpc(c, id, "argue");

// === Relationships / family expansion ===

export function findPartner(c: Character): Character {
  if (c.age < 16) return c;
  const nc = { ...c, log: [...c.log], relationships: [...c.relationships] };
  const pGender: Gender = Math.random() < 0.5 ? "male" : "female";
  const name = `${rand(pGender === "male" ? FIRST_NAMES_M : FIRST_NAMES_F)} ${rand(SURNAMES)}`;
  if (Math.random() < 0.3 + c.looks / 200 + c.fame / 300) {
    nc.relationships.push({ id: uid(), name, type: "partner", relation: 70, alive: true });
    nc.happy = clamp(nc.happy + 10);
    nc.log.push({ age: nc.age, text: `Started dating ${name}.`, tone: "good" });
  } else { nc.happy = clamp(nc.happy - 5); nc.log.push({ age: nc.age, text: `${name} rejected you.`, tone: "bad" }); }
  return nc;
}

export function marry(c: Character): Character {
  const p = c.relationships.find(r => r.type === "partner");
  if (!p || c.married) return c;
  if (c.money < 80000) return { ...c, log: [...c.log, { age: c.age, text: "Lobola/wedding too expensive — need R80k+.", tone: "bad" }] };
  const nc = { ...c, log: [...c.log], money: c.money - 80000, married: true,
    relationships: c.relationships.map(r => r.id === p.id ? { ...r, type: "spouse" as const, relation: 90 } : r) };
  nc.happy = clamp(nc.happy + 25);
  nc.log.push({ age: nc.age, text: `Married ${p.name}! Lobola paid.`, tone: "good" });
  return nc;
}

export function haveChild(c: Character): Character {
  if (!c.married || c.age < 18) return c;
  const nc = { ...c, log: [...c.log], relationships: [...c.relationships] };
  const g: Gender = Math.random() < 0.5 ? "male" : "female";
  const name = `${rand(g === "male" ? FIRST_NAMES_M : FIRST_NAMES_F)} ${c.surname}`;
  nc.relationships.push({ id: uid(), name, type: "child", relation: 95, age: 0, alive: true });
  nc.happy = clamp(nc.happy + 15); nc.money -= 20000;
  nc.log.push({ age: nc.age, text: `${name} was born!`, tone: "good" });
  return nc;
}

// === Politics ===

export function joinParty(c: Character, partyId: string): Character {
  if (c.age < 16) return c;
  const p = PARTIES.find(x => x.id === partyId); if (!p) return c;
  return { ...c, party: partyId, log: [...c.log, { age: c.age, text: `Joined ${p.name} (${p.abbrev}).`, tone: "neutral" }] };
}
export function leaveParty(c: Character): Character {
  if (!c.party) return c;
  return { ...c, party: undefined, politicalOffice: undefined, runningFor: undefined, log: [...c.log, { age: c.age, text: `Left your party.`, tone: "neutral" }] };
}
export function availableOffices(c: Character) {
  if (!c.party || c.runningFor) return [];
  return POLITICAL_OFFICES.filter(o => c.age >= o.minAge && c.fame >= o.minFame && c.smarts >= o.minSmarts);
}
export function runForOffice(c: Character, officeId: string): Character {
  if (!c.party || c.runningFor) return c;
  const o = POLITICAL_OFFICES.find(x => x.id === officeId); if (!o) return c;
  const cost = 20000 + o.salary * 0.1;
  if (c.money < cost) return { ...c, log: [...c.log, { age: c.age, text: `Campaign costs R${Math.round(cost).toLocaleString()}.`, tone: "bad" }] };
  return { ...c, money: c.money - cost, runningFor: officeId, yearsToElection: 1, log: [...c.log, { age: c.age, text: `Campaigning for ${o.label}.`, tone: "neutral" }] };
}
export function resignOffice(c: Character): Character {
  if (!c.politicalOffice) return c;
  return { ...c, politicalOffice: undefined, log: [...c.log, { age: c.age, text: `Resigned from office.`, tone: "neutral" }] };
}

// === Assets ===

export function buyHouse(c: Character, houseId: string): Character {
  const h = HOUSES.find(x => x.id === houseId);
  if (!h) return c;
  if (h.minProvince && c.province !== h.minProvince) return { ...c, log: [...c.log, { age: c.age, text: `${h.label} is in ${h.minProvince}. Move first.`, tone: "bad" }] };
  if (c.money < h.price) return { ...c, log: [...c.log, { age: c.age, text: `Can't afford ${h.label}.`, tone: "bad" }] };
  return { ...c, money: c.money - h.price, houses: [...c.houses, { id: h.id, label: h.label, value: h.price }],
    log: [...c.log, { age: c.age, text: `🏠 Bought ${h.label} for R${h.price.toLocaleString()}.`, tone: "good" }] };
}
export function sellHouse(c: Character, idx: number): Character {
  const h = c.houses[idx]; if (!h) return c;
  return { ...c, money: c.money + Math.floor(h.value * 0.9), houses: c.houses.filter((_, i) => i !== idx),
    log: [...c.log, { age: c.age, text: `Sold ${h.label} for R${Math.floor(h.value * 0.9).toLocaleString()}.`, tone: "neutral" }] };
}
export function buyVehicle(c: Character, vehId: string): Character {
  const v = VEHICLES.find(x => x.id === vehId); if (!v || c.money < v.price) return c;
  return { ...c, money: c.money - v.price, vehicles: [...c.vehicles, { id: v.id, label: v.label, value: v.price }],
    log: [...c.log, { age: c.age, text: `🚗 Bought a ${v.label}.`, tone: "good" }] };
}
export function sellVehicle(c: Character, idx: number): Character {
  const v = c.vehicles[idx]; if (!v) return c;
  return { ...c, money: c.money + Math.floor(v.value * 0.7), vehicles: c.vehicles.filter((_, i) => i !== idx),
    log: [...c.log, { age: c.age, text: `Sold ${v.label}.`, tone: "neutral" }] };
}
export function buyBusiness(c: Character, bizId: string): Character {
  const b = BUSINESSES.find(x => x.id === bizId); if (!b || c.money < b.price) return c;
  return { ...c, money: c.money - b.price, businesses: [...c.businesses, { id: b.id, label: b.label, value: b.price, annualIncome: b.annualIncome }],
    log: [...c.log, { age: c.age, text: `💼 Bought ${b.label}.`, tone: "good" }] };
}
export function sellBusiness(c: Character, idx: number): Character {
  const b = c.businesses[idx]; if (!b) return c;
  return { ...c, money: c.money + Math.floor(b.value * 0.8), businesses: c.businesses.filter((_, i) => i !== idx),
    log: [...c.log, { age: c.age, text: `Sold ${b.label}.`, tone: "neutral" }] };
}

// === Travel & Move ===

export function travelTo(c: Character, vacationId: string): Character {
  const v = VACATIONS.find(x => x.id === vacationId); if (!v) return c;
  if (c.money < v.weeklyCost) return { ...c, log: [...c.log, { age: c.age, text: `Can't afford ${v.label}.`, tone: "bad" }] };
  const nc = { ...c, log: [...c.log], money: c.money - v.weeklyCost, happy: clamp(c.happy + v.happy), fame: clamp(c.fame + v.fame) };
  nc.log.push({ age: nc.age, text: `🌍 Took a trip: ${v.label}.`, tone: "good" });
  if (Math.random() < 0.15) { nc.log.push({ age: nc.age, text: "Got mugged on holiday. -R5k.", tone: "bad" }); nc.money -= 5000; }
  return nc;
}

export function moveTo(c: Character, province: string, city: string): Character {
  if (c.money < 25000) return { ...c, log: [...c.log, { age: c.age, text: "Moving costs R25k. Save up.", tone: "bad" }] };
  return { ...c, money: c.money - 25000, province, city, log: [...c.log, { age: c.age, text: `🚚 Moved to ${city}, ${province}.`, tone: "neutral" }] };
}

// === Scandal management ===

export function hirePR(c: Character): Character {
  if (c.money < 50000) return c;
  return { ...c, money: c.money - 50000, scandalHeat: Math.max(0, c.scandalHeat - 35), engagement: clamp(c.engagement + 4),
    log: [...c.log, { age: c.age, text: `Hired a PR firm. Scandal heat cooling.`, tone: "neutral" }] };
}
export function publicApology(c: Character): Character {
  return { ...c, scandalHeat: Math.max(0, c.scandalHeat - 20), fame: clamp(c.fame - 2), engagement: clamp(c.engagement + 6),
    log: [...c.log, { age: c.age, text: `Posted a public apology.`, tone: "neutral" }] };
}
export function rehab(c: Character): Character {
  if (c.money < 120000) return c;
  return { ...c, money: c.money - 120000, scandalHeat: Math.max(0, c.scandalHeat - 50), health: clamp(c.health + 15), happy: clamp(c.happy + 8),
    log: [...c.log, { age: c.age, text: `Checked into rehab. PR win.`, tone: "good" }] };
}

// === Legacy mode ===

export function continueAsHeir(c: Character, heirId: string): Character {
  if (c.alive) return c;
  const heir = c.relationships.find(r => r.id === heirId && r.type === "child");
  if (!heir) return c;
  const inherited = Math.floor((c.money + c.houses.reduce((s, h) => s + h.value, 0)) * 0.7);
  const newChar: Character = {
    ...newCharacter({ firstName: heir.name.split(" ")[0], surname: c.surname, gender: Math.random() < 0.5 ? "male" : "female", city: c.city, background: c.background }),
    age: heir.age ?? 0,
    money: inherited,
    generation: c.generation + 1,
    parentName: `${c.firstName} ${c.surname}`,
    houses: c.houses.map(h => ({ ...h })),
    vehicles: [],
    businesses: c.businesses.map(b => ({ ...b })),
    provincePopularity: c.provincePopularity,
  };
  newChar.log = [
    { age: newChar.age, text: `🕊 Legacy continues. You inherit from ${c.firstName} ${c.surname} (Gen ${c.generation}). R${inherited.toLocaleString()} + assets.`, tone: "good" },
  ];
  return newChar;
}

// Legacy alias for old uni/graduate paths
export function enrollUni(c: Character): Character {
  if (c.age < 18 || c.edu === "graduated") return c;
  if (c.smarts < 40) return { ...c, log: [...c.log, { age: c.age, text: "University rejected your application.", tone: "bad" }] };
  return { ...c, edu: "university", money: c.money - 50000, log: [...c.log, { age: c.age, text: `Enrolled at university. R50k fees.`, tone: "good" }] };
}
export function graduate(c: Character): Character {
  if (c.edu !== "university" || c.age < 21) return c;
  return { ...c, edu: "graduated", smarts: clamp(c.smarts + 20), log: [...c.log, { age: c.age, text: "Graduated!", tone: "good" }] };
}
