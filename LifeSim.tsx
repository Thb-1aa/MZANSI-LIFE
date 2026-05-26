import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatBar } from "./StatBar";
import {
  ageUp, applyJob, availableJobs, doActivity, findPartner, haveChild, marry, newCharacter,
  availableCrimes, commitCrime, availableGangs, joinGang, leaveGang, quitJob,
  availableSocialPosts, makePost, formatCount, type Character,
  enrollPrivateSchool, enrollCourse, enrollPostgrad,
  joinParty, leaveParty, availableOffices, runForOffice, resignOffice,
  interactRival, type RivalAction,
  engageNpc, resolveEvent,
  postBail, standTrial, prisonAction, type PrisonAction,
  gangMission, buyHouse, sellHouse, buyVehicle, sellVehicle, buyBusiness, sellBusiness,
  travelTo, moveTo, hirePR, publicApology, rehab, buySocialPack, continueAsHeir, netWorth, networkScore,
  jobsRequiringBribe,
} from "@/lib/game/engine";
import {
  ACTIVITIES, CITIES, BACKGROUNDS, GANGS, RIVALS, PARTIES, COLLEGES, POSTGRAD_STAGES, POLITICAL_OFFICES,
  COURSES, PROVINCES, HOUSES, VEHICLES, BUSINESSES, VACATIONS, SOCIAL_PACKS,
  type Background,
} from "@/lib/game/data";

const STORAGE_KEY = "mzansi-life-save-v2";

export function LifeSim() {
  const [character, setCharacter] = useState<Character | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({
    firstName: "", surname: "",
    gender: "male" as "male" | "female",
    city: "Soweto",
    background: "township" as Background,
  });
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setCharacter(JSON.parse(saved) as Character); } catch { /* ignore */ }
    }
  }, []);
  useEffect(() => { if (character) localStorage.setItem(STORAGE_KEY, JSON.stringify(character)); }, [character]);
  useEffect(() => { logEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [character?.log.length]);

  const start = () => { setCharacter(newCharacter(form)); setShowNew(false); };
  const recentLog = useMemo(() => character?.log.slice(-80).reverse() ?? [], [character]);

  if (!character) return <Welcome onNew={() => setShowNew(true)} form={form} setForm={setForm} showNew={showNew} setShowNew={setShowNew} start={start} />;

  const update = (c: Character) => setCharacter(c);
  const myGang = character.gang ? GANGS.find(g => g.id === character.gang!.id) : undefined;
  const myParty = character.party ? PARTIES.find(p => p.id === character.party) : undefined;
  const myOffice = character.politicalOffice ? POLITICAL_OFFICES.find(o => o.id === character.politicalOffice) : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10 pb-24">
      <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-bold">🇿🇦 Mzansi Life Simulator</h1>
            <p className="text-xs text-muted-foreground">Township to skyscraper · Gen {character.generation}{character.parentName ? ` · heir of ${character.parentName}` : ""}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                const msg = encodeURIComponent("Hi, I want to support Mzansi Life Simulator. Please send me the payment details.");
                window.open(`https://wa.me/27657446569?text=${msg}`, "_blank", "noopener,noreferrer");
              }}
              title="Support the game via WhatsApp (optional)"
            >
              💚 Support
            </Button>
            <Button variant="outline" size="sm" onClick={() => { localStorage.removeItem(STORAGE_KEY); setCharacter(null); setShowNew(true); }}>New Life</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-4 px-4 pt-4 lg:grid-cols-[1fr_420px]">
        <section className="space-y-4">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="truncate text-2xl font-bold">{character.firstName} {character.surname}</h2>
                <p className="text-sm text-muted-foreground">{character.age} yrs · {character.city}, {character.province}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge variant="secondary">{character.gender}</Badge>
                  <Badge variant="outline">{character.background}</Badge>
                  <Badge variant="outline">{character.edu}</Badge>
                  {character.job && <Badge>{character.job.title}</Badge>}
                  {character.married && <Badge variant="secondary">Married</Badge>}
                  {myGang && <Badge variant="destructive">{myGang.name} · {myGang.ranks[character.gang!.rank]}</Badge>}
                  {character.inJail && <Badge variant="destructive">Prison ({character.jailYears}y)</Badge>}
                  {character.awaitingTrial && <Badge variant="destructive">Awaiting trial</Badge>}
                  {character.followers > 0 && <Badge variant="outline">📱 {formatCount(character.followers)}</Badge>}
                  {character.scandals > 0 && <Badge variant="destructive">🚨 {character.scandals} scandals</Badge>}
                  {myParty && <Badge variant="outline">🗳 {myParty.abbrev}</Badge>}
                  {myOffice && <Badge>{myOffice.label}</Badge>}
                  {character.runningFor && <Badge variant="secondary">Campaigning…</Badge>}
                  {!character.alive && <Badge variant="destructive">Deceased</Badge>}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Cash</div>
                <div className="text-xl font-bold text-secondary">R{character.money.toLocaleString()}</div>
                <div className="mt-1 text-xs text-muted-foreground">Net Worth</div>
                <div className="text-sm font-semibold">R{netWorth(character).toLocaleString()}</div>
                <div className="text-[10px] text-muted-foreground">Network: {networkScore(character)}</div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold">Life Log</h3>
            <ScrollArea className="h-[400px] pr-3">
              <div className="space-y-2">
                {recentLog.map((l, i) => (
                  <div key={i} className={`rounded-md border-l-4 bg-muted/40 p-2 text-sm ${
                    l.tone === "good" ? "border-secondary"
                    : l.tone === "bad" ? "border-destructive"
                    : l.tone === "fame" ? "border-accent"
                    : l.tone === "crime" ? "border-primary"
                    : "border-border"
                  }`}>
                    <span className="mr-2 text-xs font-mono text-muted-foreground">Age {l.age}</span>
                    {l.text}
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>
            </ScrollArea>
          </Card>
        </section>

        <aside className="space-y-4">
          <Card className="space-y-3 p-4">
            <StatBar label="Happiness" value={character.happy} color="oklch(0.75 0.18 75)" />
            <StatBar label="Health" value={character.health} color="oklch(0.55 0.15 145)" />
            <StatBar label="Smarts" value={character.smarts} color="oklch(0.55 0.18 240)" />
            <StatBar label="Looks" value={character.looks} color="oklch(0.55 0.18 35)" />
            <StatBar label="Fame" value={character.fame} color="oklch(0.7 0.2 320)" />
            <StatBar label="Notoriety" value={character.notoriety} color="oklch(0.5 0.22 25)" />
            <StatBar label="Engagement" value={character.engagement} color="oklch(0.65 0.18 200)" />
            <StatBar label="Scandal Heat" value={character.scandalHeat} color="oklch(0.6 0.25 15)" />
          </Card>

          <Card className="p-2">
            {!character.alive ? (
              <LegacyPanel character={character} onPick={(id) => update(continueAsHeir(character, id))} />
            ) : character.awaitingTrial ? (
              <TrialPanel character={character} update={update} />
            ) : (
              <TopTabs character={character} update={update} />
            )}
          </Card>
        </aside>
      </main>

      <NewLifeDialog open={showNew} setOpen={setShowNew} form={form} setForm={setForm} start={start} />
      <EventDialog character={character} update={update} />
    </div>
  );
}

// ============== EVENT POPUP ==============

function EventDialog({ character, update }: { character: Character; update: (c: Character) => void }) {
  const ev = character.pendingEvent;
  return (
    <Dialog open={!!ev} onOpenChange={() => { /* must pick a choice */ }}>
      <DialogContent>
        <DialogHeader><DialogTitle>📢 Life Event</DialogTitle></DialogHeader>
        <p className="text-sm">{ev?.text}</p>
        <div className="space-y-2 pt-2">
          {ev?.choices.map((ch, i) => (
            <Button key={i} variant="outline" className="w-full justify-start text-left" onClick={() => update(resolveEvent(character, ch))}>
              {ch.label}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ============== LEGACY / HEIRS ==============

function LegacyPanel({ character, onPick }: { character: Character; onPick: (id: string) => void }) {
  const heirs = character.relationships.filter(r => r.type === "child" && r.alive);
  return (
    <div className="space-y-2 p-2">
      <div className="text-sm font-semibold">RIP — your legacy lives on</div>
      <p className="text-xs text-muted-foreground">You died at {character.age}. Pick an heir to continue the family line (Gen {character.generation + 1}).</p>
      {heirs.length === 0 && <p className="text-xs text-destructive">No children to inherit. Start a new life from the header.</p>}
      {heirs.map(h => (
        <Button key={h.id} variant="outline" className="w-full justify-between" onClick={() => onPick(h.id)}>
          <span>{h.name}</span><span className="text-xs text-muted-foreground">age {h.age}</span>
        </Button>
      ))}
    </div>
  );
}

// ============== TRIAL PANEL ==============

function TrialPanel({ character, update }: { character: Character; update: (c: Character) => void }) {
  const t = character.awaitingTrial!;
  return (
    <div className="space-y-2 p-3">
      <div className="text-sm font-semibold">⚖️ Awaiting trial</div>
      <p className="text-xs text-muted-foreground">Crime: {t.crimeId} · Bail R{t.bailAmount.toLocaleString()}</p>
      <Button size="sm" variant="outline" className="w-full" onClick={() => update(postBail(character))}>Post bail</Button>
      <div className="text-xs font-semibold mt-3">Stand trial</div>
      <Button size="sm" className="w-full" onClick={() => update(standTrial(character, false, false))}>No defence (cheap)</Button>
      <Button size="sm" variant="outline" className="w-full" onClick={() => update(standTrial(character, true, false))}>Hire advocate (R80k)</Button>
      <Button size="sm" variant="destructive" className="w-full" onClick={() => update(standTrial(character, true, true))}>Advocate + bribe (R230k)</Button>
    </div>
  );
}

// ============== TOP TABS ==============

function TopTabs({ character, update }: { character: Character; update: (c: Character) => void }) {
  return (
    <Tabs defaultValue="age">
      <TabsList className="grid h-auto w-full grid-cols-5 gap-1 p-1">
        <TabsTrigger className="text-[11px]" value="age">Age</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="me">Me</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="family">Family</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="edu">Edu</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="work">Work</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="money">Money</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="social">Social</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="crime">Crime</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="politics">Politics</TabsTrigger>
        <TabsTrigger className="text-[11px]" value="travel">Travel</TabsTrigger>
      </TabsList>

      <TabsContent value="age" className="space-y-2 pt-3">
        <Button className="w-full" size="lg" disabled={!character.alive || !!character.pendingEvent} onClick={() => update(ageUp(character))}>
          {character.pendingEvent ? "Resolve event first…" : `Age +1 Year (currently ${character.age})`}
        </Button>
        <div className="rounded-md bg-muted/40 p-2 text-xs">
          <div>Stage: <b>{character.edu}</b></div>
          {character.matricResult && <div>Matric: <b>{character.matricResult.replace("_", " ")}</b></div>}
          {character.qualifications.length > 0 && <div>Qualifications: {character.qualifications.length}</div>}
          {character.achievements.length > 0 && <div className="text-[10px] text-muted-foreground mt-1">🏆 {character.achievements.slice(-3).join(" · ")}</div>}
        </div>
      </TabsContent>

      <TabsContent value="me" className="pt-3"><MeTab character={character} update={update} /></TabsContent>
      <TabsContent value="family" className="pt-3"><FamilyTab character={character} update={update} /></TabsContent>
      <TabsContent value="edu" className="pt-3"><EduTab character={character} update={update} /></TabsContent>
      <TabsContent value="work" className="pt-3"><WorkTab character={character} update={update} /></TabsContent>
      <TabsContent value="money" className="pt-3"><MoneyTab character={character} update={update} /></TabsContent>
      <TabsContent value="social" className="pt-3"><SocialTab character={character} update={update} /></TabsContent>
      <TabsContent value="crime" className="pt-3"><CrimeTab character={character} update={update} /></TabsContent>
      <TabsContent value="politics" className="pt-3"><PoliticsTab character={character} update={update} /></TabsContent>
      <TabsContent value="travel" className="pt-3"><TravelTab character={character} update={update} /></TabsContent>
    </Tabs>
  );
}

// === Tab: Me ===
function MeTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  return (
    <Tabs defaultValue="do">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="do">Activities</TabsTrigger>
        <TabsTrigger value="scandal">Scandal</TabsTrigger>
        <TabsTrigger value="ach">Achievements</TabsTrigger>
      </TabsList>
      <TabsContent value="do" className="pt-2">
        <ScrollArea className="h-72"><div className="space-y-2 pr-2">
          {ACTIVITIES.map(a => {
            const blocked = (a.minAge && character.age < a.minAge) || character.inJail;
            return (
              <button key={a.id} disabled={!!blocked} onClick={() => update(doActivity(character, a.id))}
                className="w-full rounded-md border border-border bg-card p-2 text-left text-sm transition hover:border-primary disabled:opacity-40">
                <div className="flex justify-between"><span>{a.label}</span><Badge variant="outline" className="text-[10px]">{a.category}</Badge></div>
                {a.minAge && <div className="text-[10px] text-muted-foreground">age {a.minAge}+</div>}
              </button>
            );
          })}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="scandal" className="space-y-2 pt-2">
        <div className="rounded-md bg-muted/40 p-2 text-xs">Scandal heat: <b>{character.scandalHeat}</b>. High heat = lost sponsors, party expels you.</div>
        <Button size="sm" variant="outline" className="w-full" onClick={() => update(publicApology(character))}>Public apology (free)</Button>
        <Button size="sm" variant="outline" className="w-full" onClick={() => update(hirePR(character))}>Hire PR firm (R50k)</Button>
        <Button size="sm" className="w-full" onClick={() => update(rehab(character))}>Check into rehab (R120k)</Button>
      </TabsContent>
      <TabsContent value="ach" className="pt-2">
        <div className="space-y-1 text-xs">
          {character.achievements.length === 0 ? <p className="text-muted-foreground">No achievements yet.</p>
            : character.achievements.map((a, i) => <div key={i} className="rounded bg-accent/20 px-2 py-1">🏆 {a}</div>)}
        </div>
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Family ===
function FamilyTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const groups = {
    parents: character.relationships.filter(r => r.type === "parent"),
    siblings: character.relationships.filter(r => r.type === "sibling"),
    partner: character.relationships.filter(r => r.type === "partner" || r.type === "spouse"),
    children: character.relationships.filter(r => r.type === "child"),
  };
  return (
    <Tabs defaultValue="parents">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="parents">Parents</TabsTrigger>
        <TabsTrigger value="siblings">Sibs</TabsTrigger>
        <TabsTrigger value="partner">Love</TabsTrigger>
        <TabsTrigger value="children">Kids</TabsTrigger>
      </TabsList>
      {(["parents","siblings","partner","children"] as const).map(key => (
        <TabsContent key={key} value={key} className="pt-2">
          {key === "partner" && (
            <div className="mb-2 grid grid-cols-3 gap-1">
              <Button size="sm" variant="outline" onClick={() => update(findPartner(character))}>Date</Button>
              <Button size="sm" variant="outline" onClick={() => update(marry(character))}>Marry</Button>
              <Button size="sm" variant="outline" onClick={() => update(haveChild(character))}>Baby</Button>
            </div>
          )}
          <ScrollArea className="h-64"><div className="space-y-2 pr-2">
            {groups[key].length === 0 && <p className="text-xs text-muted-foreground">None.</p>}
            {groups[key].map(r => (
              <div key={r.id} className="rounded border border-border bg-card p-2 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-muted-foreground">{r.alive === false ? "RIP" : `age ${r.age ?? "?"}`}</span>
                </div>
                <div className="text-[10px] text-muted-foreground">rel {r.relation}{r.occupation ? ` · ${r.occupation}` : ""}</div>
                {r.alive !== false && (
                  <div className="mt-1 grid grid-cols-3 gap-1">
                    <Button size="sm" variant="outline" onClick={() => update(engageNpc(character, r.id, "talk"))}>Talk</Button>
                    <Button size="sm" variant="outline" onClick={() => update(engageNpc(character, r.id, "gift"))}>Gift</Button>
                    <Button size="sm" variant="outline" onClick={() => update(engageNpc(character, r.id, "askMoney"))}>Ask R$</Button>
                    <Button size="sm" variant="outline" onClick={() => update(engageNpc(character, r.id, "compliment"))}>♥</Button>
                    <Button size="sm" variant="outline" onClick={() => update(engageNpc(character, r.id, "help"))}>Help</Button>
                    <Button size="sm" variant="destructive" onClick={() => update(engageNpc(character, r.id, "argue"))}>Argue</Button>
                  </div>
                )}
              </div>
            ))}
          </div></ScrollArea>
        </TabsContent>
      ))}
    </Tabs>
  );
}

// === Tab: Edu ===
function EduTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const groups = {
    uni: COURSES.filter(c => c.type === "uni"),
    tvet: COURSES.filter(c => c.type === "tvet"),
    private: COURSES.filter(c => c.type === "private"),
  };
  return (
    <Tabs defaultValue="now">
      <TabsList className="grid w-full grid-cols-5 text-[10px]">
        <TabsTrigger value="now">Now</TabsTrigger>
        <TabsTrigger value="uni">Uni</TabsTrigger>
        <TabsTrigger value="tvet">TVET</TabsTrigger>
        <TabsTrigger value="pc">Private</TabsTrigger>
        <TabsTrigger value="pg">Postgrad</TabsTrigger>
      </TabsList>
      <TabsContent value="now" className="space-y-2 pt-2 text-xs">
        <div className="rounded bg-muted/40 p-2">
          Stage: <b>{character.edu}</b><br/>
          School: <b>{character.schoolType}</b><br/>
          {character.matricResult && <>Matric: <b>{character.matricResult.replace("_"," ")}</b><br/></>}
          {character.course && <>Course: <b>{COURSES.find(c => c.id === character.course!.id)?.name}</b> · year {character.course.year}<br/></>}
          {character.postgrad && <>Postgrad: <b>{character.postgrad}</b> · {character.postgradYearsLeft}y left</>}
        </div>
        {character.age < 13 && character.schoolType === "public" && (
          <Button size="sm" variant="outline" className="w-full" onClick={() => update(enrollPrivateSchool(character))}>Switch to private school (R80k/yr)</Button>
        )}
        <div className="text-[10px] text-muted-foreground">Qualifications: {character.qualifications.length ? character.qualifications.join(", ") : "none"}</div>
      </TabsContent>
      {(["uni","tvet","pc"] as const).map(k => (
        <TabsContent key={k} value={k === "pc" ? "pc" : k} className="pt-2">
          <ScrollArea className="h-72"><div className="space-y-1 pr-2">
            {(k === "pc" ? groups.private : groups[k]).map(co => (
              <button key={co.id} onClick={() => update(enrollCourse(character, co.id))}
                className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
                <div className="flex justify-between"><span className="font-medium">{co.name}</span><span className="text-[10px]">{co.years}y</span></div>
                <div className="text-[10px] text-muted-foreground">R{co.feePerYear.toLocaleString()}/yr · smarts {co.minSmarts}+</div>
                <div className="text-[10px] text-muted-foreground">{co.desc}</div>
              </button>
            ))}
          </div></ScrollArea>
        </TabsContent>
      ))}
      <TabsContent value="pg" className="space-y-1 pt-2">
        {character.edu !== "graduated" ? <p className="text-xs text-muted-foreground">Graduate first.</p> :
          POSTGRAD_STAGES.map(p => (
            <button key={p.id} onClick={() => update(enrollPostgrad(character, p.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="font-medium">{p.label}</div>
              <div className="text-[10px] text-muted-foreground">{p.years}y · R{p.fees.toLocaleString()}</div>
            </button>
          ))
        }
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Work ===
function WorkTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const jobs = availableJobs(character);
  const bribeable = jobsRequiringBribe(character).filter(j => !jobs.find(jj => jj.title === j.title));
  return (
    <Tabs defaultValue="jobs">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="jobs">Apply</TabsTrigger>
        <TabsTrigger value="corrupt">Bribe</TabsTrigger>
      </TabsList>
      <TabsContent value="jobs" className="pt-2">
        {character.job && <Button variant="outline" size="sm" className="mb-2 w-full" onClick={() => update(quitJob(character))}>Quit current ({character.job.title})</Button>}
        <ScrollArea className="h-72"><div className="space-y-1 pr-2">
          {jobs.length === 0 && <p className="text-xs text-muted-foreground">No jobs unlocked yet. Try lower-age hustles, finish a course, or wait.</p>}
          {jobs.map(j => (
            <button key={j.title} onClick={() => update(applyJob(character, j.title))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="flex justify-between"><span className="font-medium">{j.title}</span><Badge variant="outline" className="text-[10px]">{j.category}</Badge></div>
              <div className="text-[10px] text-muted-foreground">R{j.salary.toLocaleString()}/yr · age {j.minAge}+{j.qualification ? ` · ${j.qualification}` : ""}{j.minFame ? ` · fame ${j.minFame}+` : ""}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="corrupt" className="pt-2">
        <div className="mb-2 rounded bg-destructive/10 p-2 text-[11px] text-destructive">⚠ Bribing HR risks scandal + criminal charges. Use wisely.</div>
        <ScrollArea className="h-72"><div className="space-y-1 pr-2">
          {bribeable.length === 0 && <p className="text-xs text-muted-foreground">No corruptable openings right now.</p>}
          {bribeable.map(j => (
            <button key={j.title} onClick={() => update(applyJob(character, j.title, "bribe"))}
              className="w-full rounded border border-destructive/40 bg-card p-2 text-left text-xs hover:border-destructive">
              <div className="font-medium">{j.title}</div>
              <div className="text-[10px] text-muted-foreground">Bribe: R{j.corruptionCost!.toLocaleString()} · salary R{j.salary.toLocaleString()}/yr</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Money ===
function MoneyTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  return (
    <Tabs defaultValue="houses">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="houses">Houses</TabsTrigger>
        <TabsTrigger value="vehicles">Cars</TabsTrigger>
        <TabsTrigger value="biz">Business</TabsTrigger>
      </TabsList>
      <TabsContent value="houses" className="pt-2">
        {character.houses.length > 0 && (
          <div className="mb-2 space-y-1">
            <div className="text-[11px] font-semibold">Owned</div>
            {character.houses.map((h, i) => (
              <div key={i} className="flex justify-between rounded bg-muted/40 p-1.5 text-xs">
                <span>{h.label}</span>
                <Button size="sm" variant="ghost" className="h-6 text-[10px]" onClick={() => update(sellHouse(character, i))}>Sell</Button>
              </div>
            ))}
          </div>
        )}
        <ScrollArea className="h-60"><div className="space-y-1 pr-2">
          {HOUSES.map(h => (
            <button key={h.id} onClick={() => update(buyHouse(character, h.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="flex justify-between"><span className="font-medium">{h.label}</span><span>R{h.price.toLocaleString()}</span></div>
              <div className="text-[10px] text-muted-foreground">R{h.monthly}/mo{h.minProvince ? ` · ${h.minProvince} only` : ""} · {h.desc}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="vehicles" className="pt-2">
        {character.vehicles.length > 0 && (
          <div className="mb-2 space-y-1">
            {character.vehicles.map((v, i) => (
              <div key={i} className="flex justify-between rounded bg-muted/40 p-1.5 text-xs">
                <span>{v.label}</span>
                <Button size="sm" variant="ghost" className="h-6 text-[10px]" onClick={() => update(sellVehicle(character, i))}>Sell</Button>
              </div>
            ))}
          </div>
        )}
        <ScrollArea className="h-60"><div className="space-y-1 pr-2">
          {VEHICLES.map(v => (
            <button key={v.id} onClick={() => update(buyVehicle(character, v.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="flex justify-between"><span className="font-medium">{v.label}</span><span>R{v.price.toLocaleString()}</span></div>
              <div className="text-[10px] text-muted-foreground">{v.desc}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="biz" className="pt-2">
        {character.businesses.length > 0 && (
          <div className="mb-2 space-y-1">
            {character.businesses.map((b, i) => (
              <div key={i} className="flex justify-between rounded bg-muted/40 p-1.5 text-xs">
                <span>{b.label} <span className="text-secondary">+R{b.annualIncome.toLocaleString()}/yr</span></span>
                <Button size="sm" variant="ghost" className="h-6 text-[10px]" onClick={() => update(sellBusiness(character, i))}>Sell</Button>
              </div>
            ))}
          </div>
        )}
        <ScrollArea className="h-60"><div className="space-y-1 pr-2">
          {BUSINESSES.map(b => (
            <button key={b.id} onClick={() => update(buyBusiness(character, b.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="flex justify-between"><span className="font-medium">{b.label}</span><span>R{b.price.toLocaleString()}</span></div>
              <div className="text-[10px] text-muted-foreground">+R{b.annualIncome.toLocaleString()}/yr · risk {Math.round(b.risk * 100)}% · {b.desc}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Social ===
function SocialTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const posts = availableSocialPosts(character);
  return (
    <Tabs defaultValue="post">
      <TabsList className="grid w-full grid-cols-4 text-[10px]">
        <TabsTrigger value="post">Post</TabsTrigger>
        <TabsTrigger value="packs">Packs</TabsTrigger>
        <TabsTrigger value="sponsors">Sponsors</TabsTrigger>
        <TabsTrigger value="rivals">Rivals</TabsTrigger>
      </TabsList>
      <TabsContent value="post" className="pt-2">
        <div className="mb-2 rounded bg-muted/40 p-2 text-[11px]">
          <div className="flex justify-between"><span>Followers</span><b>{formatCount(character.followers)}</b></div>
          <div className="flex justify-between"><span>Engagement</span><b>{character.engagement}%</b></div>
        </div>
        <ScrollArea className="h-60"><div className="space-y-1 pr-2">
          {posts.map(p => (
            <button key={p.id} disabled={character.money < p.cost} onClick={() => update(makePost(character, p.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-accent disabled:opacity-40">
              <div className="flex justify-between"><span>{p.label}</span>{p.scandalRisk ? <Badge variant="destructive" className="text-[9px]">risk {Math.round(p.scandalRisk * 100)}%</Badge> : null}</div>
              <div className="text-[10px] text-muted-foreground">{p.cost > 0 ? `R${p.cost.toLocaleString()} · ` : ""}reach ~{formatCount(p.baseReach + p.fameMultiplier * character.fame)}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="packs" className="pt-2 space-y-1">
        {SOCIAL_PACKS.map(p => (
          <button key={p.id} onClick={() => update(buySocialPack(character, p.id))}
            className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
            <div className="flex justify-between"><span className="font-medium">{p.label}</span><span>R{p.cost.toLocaleString()}</span></div>
            <div className="text-[10px] text-muted-foreground">{p.desc}{p.scandalRisk ? ` · scandal risk ${Math.round(p.scandalRisk * 100)}%` : ""}</div>
          </button>
        ))}
      </TabsContent>
      <TabsContent value="sponsors" className="pt-2">
        {character.sponsorships.length === 0 ? <p className="text-xs text-muted-foreground">No active sponsors. Grow your following.</p>
          : character.sponsorships.map(s => (
            <div key={s.id} className="flex justify-between rounded bg-accent/20 p-1.5 text-xs">
              <span>{s.brand}</span><span>R{s.annual.toLocaleString()}/yr · {s.yearsLeft}y</span>
            </div>
          ))}
      </TabsContent>
      <TabsContent value="rivals" className="pt-2">
        <ScrollArea className="h-72"><div className="space-y-2 pr-2">
          {character.rivals.map(rv => {
            const def = RIVALS.find(r => r.id === rv.id)!;
            const act = (a: RivalAction) => update(interactRival(character, rv.id, a));
            return (
              <div key={rv.id} className="rounded border border-border bg-card p-2 text-xs">
                <div className="font-semibold">{def.name}</div>
                <div className="text-[10px] text-muted-foreground">{def.handle} · {def.archetype}</div>
                <div className="text-[10px] text-muted-foreground">fame {Math.round(rv.fame)} · {formatCount(rv.followers)} · rel {rv.relation} · beef {rv.beef}</div>
                <div className="mt-1 grid grid-cols-5 gap-1">
                  <Button size="sm" variant="outline" onClick={() => act("mention")}>Mention</Button>
                  <Button size="sm" variant="outline" onClick={() => act("collab")}>Collab</Button>
                  <Button size="sm" variant="destructive" onClick={() => act("diss")}>Diss</Button>
                  <Button size="sm" variant="secondary" onClick={() => act("apology")}>Sorry</Button>
                  <Button size="sm" onClick={() => act("feature")}>Feat</Button>
                </div>
              </div>
            );
          })}
        </div></ScrollArea>
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Crime ===
function CrimeTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const crimes = availableCrimes(character);
  const gangs = availableGangs(character);
  const myGang = character.gang ? GANGS.find(g => g.id === character.gang!.id) : undefined;
  return (
    <Tabs defaultValue="solo">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="solo">Solo</TabsTrigger>
        <TabsTrigger value="gang">Gang</TabsTrigger>
        <TabsTrigger value="prison">Prison</TabsTrigger>
      </TabsList>
      <TabsContent value="solo" className="pt-2">
        <ScrollArea className="h-72"><div className="space-y-1 pr-2">
          {crimes.map(cr => (
            <button key={cr.id} onClick={() => update(commitCrime(character, cr.id))}
              className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-destructive">
              <div className="font-medium">{cr.label}</div>
              <div className="text-[10px] text-muted-foreground">R{cr.payout[0].toLocaleString()}–R{cr.payout[1].toLocaleString()} · jail {Math.round(cr.jailRisk * 100)}%{cr.deathRisk > 0 ? ` · death ${Math.round(cr.deathRisk * 100)}%` : ""}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="gang" className="pt-2">
        {!myGang ? (
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Join a gang to unlock crew missions & ranks.</p>
            {gangs.map(g => (
              <button key={g.id} onClick={() => update(joinGang(character, g.id))}
                className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-destructive">
                <div className="font-medium">{g.name}</div>
                <div className="text-[10px] text-muted-foreground">{g.city} · {g.desc}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="rounded bg-muted/40 p-2 text-xs">
              <div className="font-semibold">{myGang.name}</div>
              <div className="text-[10px] text-muted-foreground">Rank: <b>{myGang.ranks[character.gang!.rank]}</b> · Loyalty {character.gang!.loyalty}</div>
            </div>
            <Button size="sm" variant="destructive" className="w-full" onClick={() => update(leaveGang(character))}>Leave gang (risky)</Button>
            <div className="text-xs font-semibold">Missions</div>
            <ScrollArea className="h-56"><div className="space-y-1 pr-2">
              {myGang.missions.map(m => {
                const locked = character.gang!.rank < m.minRank;
                return (
                  <button key={m.id} disabled={locked} onClick={() => update(gangMission(character, m.id))}
                    className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-destructive disabled:opacity-40">
                    <div className="font-medium">{m.label}</div>
                    <div className="text-[10px] text-muted-foreground">{locked ? `Rank ${myGang.ranks[m.minRank]}+ needed · ` : ""}R{m.payout[0].toLocaleString()}–R{m.payout[1].toLocaleString()} · jail {Math.round(m.jailRisk * 100)}%</div>
                  </button>
                );
              })}
            </div></ScrollArea>
          </div>
        )}
      </TabsContent>
      <TabsContent value="prison" className="pt-2 space-y-1">
        {!character.inJail ? <p className="text-xs text-muted-foreground">Not in prison. Stay out, neh.</p> : (
          <>
            <div className="rounded bg-destructive/10 p-2 text-xs">Sentence: <b>{character.jailYears}y</b> left. Reputation: {character.prison?.reputation ?? 0}</div>
            {(["fight","gym","study","smuggle","escape","parole"] as PrisonAction[]).map(a => (
              <Button key={a} size="sm" variant="outline" className="w-full justify-start" onClick={() => update(prisonAction(character, a))}>
                {({fight:"Pick a fight",gym:"Hit the prison gym",study:"Study (UNISA)",smuggle:"Smuggle goods",escape:"Attempt escape (risky)",parole:"Request parole",join_gang:"Join a prison gang"}[a])}
              </Button>
            ))}
            <div className="mt-2 text-[11px] font-semibold">Join prison gang</div>
            {GANGS.map(g => (
              <Button key={g.id} size="sm" variant="ghost" className="w-full justify-start" onClick={() => update(prisonAction(character, "join_gang", g.id))}>{g.name}</Button>
            ))}
          </>
        )}
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Politics ===
function PoliticsTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const myParty = character.party ? PARTIES.find(p => p.id === character.party) : undefined;
  const offices = availableOffices(character);
  return (
    <Tabs defaultValue="party">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="party">Party</TabsTrigger>
        <TabsTrigger value="office">Office</TabsTrigger>
        <TabsTrigger value="polls">Polls</TabsTrigger>
      </TabsList>
      <TabsContent value="party" className="pt-2 space-y-1">
        {!myParty ? PARTIES.map(p => (
          <button key={p.id} onClick={() => update(joinParty(character, p.id))} className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
            <div className="flex justify-between"><b>{p.name} ({p.abbrev})</b><span className="text-[10px]">{p.basePopularity}%</span></div>
            <div className="text-[10px] text-muted-foreground">{p.ideology}</div>
          </button>
        )) : (
          <div className="space-y-2">
            <div className="rounded bg-muted/40 p-2 text-xs">{myParty.name} ({myParty.abbrev}) · {myParty.ideology}</div>
            <Button size="sm" variant="destructive" className="w-full" onClick={() => update(leaveParty(character))}>Leave party</Button>
          </div>
        )}
      </TabsContent>
      <TabsContent value="office" className="pt-2 space-y-1">
        {!myParty ? <p className="text-xs text-muted-foreground">Join a party first.</p> :
         character.politicalOffice ? <Button size="sm" variant="outline" className="w-full" onClick={() => update(resignOffice(character))}>Resign current office</Button> :
         character.runningFor ? <p className="text-xs">Campaigning…</p> :
         offices.length === 0 ? <p className="text-xs text-muted-foreground">No office unlocked. Build fame & smarts.</p> :
         offices.map(o => (
           <button key={o.id} onClick={() => update(runForOffice(character, o.id))} className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
             <div className="flex justify-between"><b>{o.label}</b><span>R{o.salary.toLocaleString()}</span></div>
             <div className="text-[10px] text-muted-foreground">age {o.minAge}+ · fame {o.minFame}+ · smarts {o.minSmarts}+</div>
           </button>
         ))}
      </TabsContent>
      <TabsContent value="polls" className="pt-2">
        <div className="text-[10px] text-muted-foreground mb-1">Province popularity ({character.province})</div>
        <div className="space-y-1">
          {PARTIES.map(p => {
            const pct = Math.round(character.provincePopularity[p.id]?.[character.province] ?? p.basePopularity);
            return (
              <div key={p.id} className="rounded bg-muted/40 p-1.5">
                <div className="flex justify-between text-[11px]"><b>{p.abbrev}</b><span>{pct}%</span></div>
                <div className="h-1 rounded bg-border"><div className="h-1 rounded bg-primary" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>
      </TabsContent>
    </Tabs>
  );
}

// === Tab: Travel ===
function TravelTab({ character, update }: { character: Character; update: (c: Character) => void }) {
  const [prov, setProv] = useState(character.province);
  const cities = PROVINCES.find(p => p.name === prov)?.cities ?? [];
  return (
    <Tabs defaultValue="vacation">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="vacation">Vacation</TabsTrigger>
        <TabsTrigger value="move">Move</TabsTrigger>
      </TabsList>
      <TabsContent value="vacation" className="pt-2">
        <ScrollArea className="h-72"><div className="space-y-1 pr-2">
          {VACATIONS.map(v => (
            <button key={v.id} onClick={() => update(travelTo(character, v.id))} className="w-full rounded border border-border bg-card p-2 text-left text-xs hover:border-primary">
              <div className="flex justify-between"><b>{v.label}</b><span>R{v.weeklyCost.toLocaleString()}</span></div>
              <div className="text-[10px] text-muted-foreground">{v.province} · happy +{v.happy}{v.fame ? ` · fame +${v.fame}` : ""} · {v.desc}</div>
            </button>
          ))}
        </div></ScrollArea>
      </TabsContent>
      <TabsContent value="move" className="pt-2 space-y-2">
        <p className="text-[11px] text-muted-foreground">Moving costs R25k. New province changes COL, jobs, political environment.</p>
        <Select value={prov} onValueChange={setProv}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>{PROVINCES.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
        </Select>
        <div className="space-y-1">
          {cities.map(c => (
            <Button key={c.name} size="sm" variant="outline" className="w-full justify-between" onClick={() => update(moveTo(character, prov, c.name))}>
              <span>{c.name}</span><span className="text-[10px] text-muted-foreground">{c.tier}</span>
            </Button>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}

// ============== START SCREEN ==============

function NewLifeDialog({ open, setOpen, form, setForm, start }: {
  open: boolean; setOpen: (v: boolean) => void;
  form: { firstName: string; surname: string; gender: "male" | "female"; city: string; background: Background };
  setForm: (f: typeof form) => void;
  start: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Start a new life in Mzansi</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div><Label>First name (optional)</Label><Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="Random Mzansi name" /></div>
          <div><Label>Surname (optional)</Label><Input value={form.surname} onChange={(e) => setForm({ ...form, surname: e.target.value })} /></div>
          <div>
            <Label>Gender</Label>
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v as "male" | "female" })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent>
            </Select>
          </div>
          <div>
            <Label>Background</Label>
            <Select value={form.background} onValueChange={(v) => setForm({ ...form, background: v as Background })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {BACKGROUNDS.map((b) => <SelectItem key={b.id} value={b.id}>{b.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <p className="mt-1 text-xs text-muted-foreground">{BACKGROUNDS.find((b) => b.id === form.background)?.desc}</p>
          </div>
          <div>
            <Label>City</Label>
            <Select value={form.city} onValueChange={(v) => setForm({ ...form, city: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CITIES.map((c) => <SelectItem key={c.name} value={c.name}>{c.name} ({c.tier}) · {c.province}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full" onClick={start}>Begin Life</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Welcome({ onNew, form, setForm, showNew, setShowNew, start }: {
  onNew: () => void;
  form: { firstName: string; surname: string; gender: "male" | "female"; city: string; background: Background };
  setForm: (f: typeof form) => void;
  showNew: boolean; setShowNew: (v: boolean) => void; start: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 px-4">
      <Card className="max-w-lg p-8 text-center">
        <div className="mb-3 text-5xl">🇿🇦</div>
        <h1 className="text-3xl font-bold">Mzansi Life Simulator</h1>
        <p className="mt-2 text-muted-foreground">From a shack in Soweto to a penthouse in Sandton. Become a doctor, an Amapiano superstar, an MP — or run with the Numbers gang. Every choice matters. Legacy continues through your heirs.</p>
        <Button size="lg" className="mt-6 w-full" onClick={onNew}>Start Your Life</Button>
        <p className="mt-4 text-xs text-muted-foreground">Inspired by BitLife — fully Mzansi-flavoured · all characters & brands fictional</p>
      </Card>
      <NewLifeDialog open={showNew} setOpen={setShowNew} form={form} setForm={setForm} start={start} />
    </div>
  );
}
