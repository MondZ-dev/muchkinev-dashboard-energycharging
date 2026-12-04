import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "SARAWAK EV | Vehicle Cockpit" }, { name: "description", content: "SARAWAK EV smart electric mobility vehicle cockpit." }, { property: "og:title", content: "SARAWAK EV | Vehicle Cockpit" }, { property: "og:description", content: "SARAWAK EV smart electric mobility vehicle cockpit." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  beforeLoad: () => { throw redirect({ to: '/dashboard' }); },
});
