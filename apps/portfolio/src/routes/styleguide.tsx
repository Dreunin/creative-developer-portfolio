import { Section, SectionHeading } from "@portfolio/ui/components/section";
import { Badge } from "@portfolio/ui/components/ui/badge";
import { Button } from "@portfolio/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@portfolio/ui/components/ui/card";
import { Separator } from "@portfolio/ui/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@portfolio/ui/components/ui/tooltip";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Gamepad2, Laptop } from "lucide-react";
import type { ReactNode } from "react";

// Development-only overview of the design system. Not built into the production site.
export const Route = createFileRoute("/styleguide")({
  beforeLoad: () => {
    if (import.meta.env.PROD) throw notFound();
  },
  head: () => ({ meta: [{ title: "Style guide" }, { name: "robots", content: "noindex" }] }),
  component: StyleGuide,
});

const colorTokens = [
  "brand-from",
  "brand-to",
  "heading",
  "foreground",
  "muted-foreground",
  "background",
  "primary",
  "info",
  "success",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "border",
];

function StyleGuide() {
  return (
    <main>
      <Section tone="brand" shapes separator>
        <p className="text-sm font-medium tracking-wide uppercase opacity-80">Design system</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">Style guide</h1>
        <p className="mt-4 max-w-xl text-lg opacity-90">
          Every token and component used on the site. Edit <code>theme.css</code> in your content folder to restyle it.
        </p>
      </Section>

      <Section>
        <Block title="Colours">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colorTokens.map(token => (
              <div key={token}>
                <div className="h-16 rounded-lg ring-1 ring-foreground/10" style={{ background: `var(--${token})` }} />
                <p className="mt-2 font-mono text-xs">--{token}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 h-16 rounded-lg bg-brand-gradient" />
          <p className="mt-2 font-mono text-xs">bg-brand-gradient</p>
        </Block>

        <Block title="Typography">
          <div className="space-y-3">
            <p className="font-signature text-5xl text-heading">Your Name</p>
            <p className="font-display text-5xl font-semibold tracking-tight text-heading">Display heading</p>
            <h2 className="text-3xl font-semibold tracking-tight">Section heading</h2>
            <h3 className="text-xl font-semibold">Card heading</h3>
            <p className="max-w-prose text-base">
              Body text. The quick brown fox jumps over the lazy dog, then builds a portfolio site and ships it to
              production.
            </p>
            <p className="text-sm text-muted-foreground">Muted supporting text.</p>
            <p className="text-3xl font-semibold text-brand-gradient">Gradient text</p>
          </div>
        </Block>

        <Block title="Buttons">
          <Row>
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
          </Row>
          <Row>
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Games">
              <Gamepad2 />
            </Button>
            <Button disabled>Disabled</Button>
          </Row>
        </Block>

        <Block title="Badges">
          <Row>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </Row>
        </Block>

        <Block title="Cards">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Project title</CardTitle>
                <CardDescription>Short description of the project and what it does.</CardDescription>
              </CardHeader>
              <CardContent>
                <Row>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </Row>
              </CardContent>
              <CardFooter className="gap-2">
                <Button size="sm">View project</Button>
                <Button size="sm" variant="outline">
                  Source
                </Button>
              </CardFooter>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle>Small card</CardTitle>
                <CardDescription>The compact size, for dense lists.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tooltip>
                  <TooltipTrigger render={<Button variant="outline" size="sm" />}>Hover for a tooltip</TooltipTrigger>
                  <TooltipContent>Tooltip content</TooltipContent>
                </Tooltip>
              </CardContent>
            </Card>
          </div>
        </Block>
      </Section>

      <Section tone="brand" separator separatorClassName="text-muted">
        <SectionHeading icon={<Laptop />} title="Brand section" description="With an icon heading and skewed edge" />
        <p className="max-w-prose opacity-90">Used for highlighted sections such as the hero and project lists.</p>
      </Section>

      <Section tone="muted">
        <SectionHeading icon={<Gamepad2 />} title="Muted section" description="For alternating backgrounds" />
        <Separator className="my-6" />
        <p className="max-w-prose text-muted-foreground">End of the style guide.</p>
      </Section>
    </main>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-14">
      <h2 className="mb-5 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </div>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex flex-wrap items-center gap-3">{children}</div>;
}
