import { createFileRoute } from "@tanstack/react-router";
import { LifeSim } from "@/components/game/LifeSim";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Mzansi Life Simulator — Township to Sandton" },
      { name: "description", content: "A BitLife & Music Wars-inspired life simulator set in South Africa. Hustle from the township, chase fame as an Amapiano DJ or actor, or run with the Numbers gang." },
    ],
  }),
});

function Index() {
  return <LifeSim />;
}
