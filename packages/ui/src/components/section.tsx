import { cn } from "@portfolio/ui/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

const sectionVariants = cva("relative isolate overflow-hidden py-16 md:py-24", {
  variants: {
    tone: {
      default: "bg-background text-foreground",
      muted: "bg-muted text-foreground",
      brand: "bg-brand-gradient text-brand-foreground [--heading:var(--brand-foreground)]",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

type SectionProps = ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & {
    /** Decorative circles in the background (best on the brand tone) */
    shapes?: boolean;
    /** Skewed edge at the bottom that blends into the next section */
    separator?: boolean;
    /** Colour of the skewed edge; match it to the next section, e.g. `text-muted` */
    separatorClassName?: string;
  };

function Section({
  className,
  tone,
  shapes = false,
  separator = false,
  separatorClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ tone }), separator && "pb-24 md:pb-36", className)}
      {...props}
    >
      {shapes && <BrandShapes />}
      <div className="page-container relative">{children}</div>
      {separator && <SectionSeparator className={separatorClassName} />}
    </section>
  );
}

type SectionHeadingProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
};

function SectionHeading({ title, description, icon, className, ...props }: SectionHeadingProps) {
  return (
    <div data-slot="section-heading" className={cn("mb-10 flex items-center gap-4", className)} {...props}>
      {icon && (
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-brand-from shadow-md [&_svg]:size-6">
          {icon}
        </div>
      )}
      <div>
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        {description && <p className="mt-1 text-base opacity-80">{description}</p>}
      </div>
    </div>
  );
}

/** The skewed bottom edge. Its colour comes from `text-*` and should match the next section's background. */
function SectionSeparator({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      data-slot="section-separator"
      aria-hidden="true"
      viewBox="0 0 2560 100"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full fill-current text-background md:h-24",
        className
      )}
      {...props}
    >
      <polygon points="2560 0 2560 100 0 100" />
    </svg>
  );
}

const shapes = [
  { className: "left-[-4%] top-[44%] size-20 md:size-36 bg-white/10" },
  { className: "left-[5%] top-[10%] size-14 md:size-24 bg-white/15" },
  { className: "left-[16%] top-[80%] size-28 md:size-48 bg-white/5" },
  { className: "left-[40%] top-[60%] size-10 md:size-16 bg-white/10" },
  { className: "left-[56%] top-[2%] size-16 md:size-28 bg-white/5" },
  { className: "right-[30%] top-[78%] size-12 md:size-20 bg-white/15" },
  { className: "right-[5%] top-[10%] size-28 md:size-52 bg-white/10" },
  { className: "right-[12%] top-[62%] size-14 md:size-24 bg-white/5" },
  { className: "right-[-3%] top-[84%] size-20 md:size-32 bg-white/10" },
];

/** Decorative circles for brand sections. Hidden from screen readers. */
function BrandShapes({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="brand-shapes"
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      {...props}
    >
      {shapes.map(shape => (
        <span key={shape.className} className={cn("absolute rounded-full", shape.className)} />
      ))}
    </div>
  );
}

export { BrandShapes, Section, SectionHeading, SectionSeparator, sectionVariants };
