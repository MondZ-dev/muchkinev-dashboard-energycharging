import { createFileRoute } from "@tanstack/react-router";
import { Climate } from "@/components/ev/climate";
import { ClimateProvider } from "@/components/ev/climate-state";

function ClimateRoute() {
  return (
    <ClimateProvider>
      <Climate />
    </ClimateProvider>
  );
}

export const Route = createFileRoute("/climate")({
  head: () => ({
    meta: [
      { title: "Climate Control | SARAWAK EV" },
      {
        name: "description",
        content: "Control cabin temperature, fan speed and climate settings.",
      },
    ],
  }),
  component: ClimateRoute,
});
