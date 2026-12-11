import { Construction } from "lucide-react";

export function InDevelopment({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[58vh] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent">
        <Construction size={24} />
      </span>
      <p className="eyebrow mt-6">Mission Realty</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        This page is in development. We’re working on something thoughtful and
        will have it ready soon.
      </p>
    </section>
  );
}
