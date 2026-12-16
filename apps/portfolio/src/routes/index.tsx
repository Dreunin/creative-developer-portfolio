import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <h1>Portfolio</h1>
      <p>Under construction.</p>
    </main>
  );
}
