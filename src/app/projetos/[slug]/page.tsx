import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProjectBySlug } from "@content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function ProjetoPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <span
        className="font-mono-label text-xs uppercase tracking-wide"
        style={{ color: "var(--accent)" }}
      >
        {project.status}
      </span>
      <h1 className="mt-3 text-3xl font-medium">{project.name}</h1>
      <p className="mt-3 text-lg" style={{ color: "var(--muted)" }}>
        {project.tagline}
      </p>

      <p className="prose-shine mt-8">{project.description}</p>

      <div className="mt-8 flex flex-wrap gap-4">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="tag-underline font-mono-label text-xs"
            style={{ color: "var(--muted)" }}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {project.links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full border px-5 py-2.5 text-sm font-medium"
            style={
              i === 0
                ? { background: "var(--accent)", color: "var(--accent-fg)", borderColor: "var(--accent)" }
                : { borderColor: "var(--border)" }
            }
          >
            {link.label}
          </a>
        ))}
      </div>
    </main>
  );
}
