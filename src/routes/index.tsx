import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hexhold" },
      { name: "description", content: "Hexhold: an online hex-island settlement and trading board game for 2 to 4 players." },
      { property: "og:title", content: "Hexhold" },
      { property: "og:description", content: "Hexhold: an online hex-island settlement and trading board game for 2 to 4 players." },
    ],
  }),
  component: Index,
});

function Index() {
  return null;
}
