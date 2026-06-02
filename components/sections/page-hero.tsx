import { ReactNode } from "react";

export function PageHero({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <section className="bg-brand-gradient py-20 text-white sm:py-24">
      <div className="container-page text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">{description}</p>
        {action ? <div className="mt-8">{action}</div> : null}
      </div>
    </section>
  );
}
