import { Section } from "@portfolio/ui/components/section";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <Section tone="brand" shapes separator className="min-h-[60vh]">
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">Portfolio</h1>
        <p className="mt-4 max-w-xl text-lg opacity-90">Under construction.</p>
      </Section>
    </main>
  );
}
