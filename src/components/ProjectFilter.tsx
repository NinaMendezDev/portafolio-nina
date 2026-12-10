import { useState } from "react";
import type { Project } from "../data/projects";
import type { Lang } from "../data/i18n";

interface Props {
  projects: Project[];
  lang: Lang;
  labels: {
    allLabel: string;
    aiLabel: string;
    devLabel: string;
    viewGithub: string;
  };
}

export default function ProjectFilter({ projects, lang, labels }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "ai" | "dev">("all");

  const categories = [
    { key: "all" as const, label: labels.allLabel },
    { key: "ai" as const, label: labels.aiLabel },
    { key: "dev" as const, label: labels.devLabel },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.categoryKey === selectedCategory);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "bg-emerald-500 text-zinc-950 font-semibold"
                  : "border border-zinc-700 bg-zinc-900/60 text-zinc-300 hover:border-zinc-500"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((proyecto) => (
          <article
            key={proyecto.id}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-emerald-500/50 transition"
          >
            <div>
              <span className="text-xs font-mono font-medium text-emerald-400">
                {proyecto.categoria[lang]}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {proyecto.titulo[lang]}
              </h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {proyecto.descripcion[lang]}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {proyecto.tecnologias.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={proyecto.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-medium text-emerald-400 hover:text-emerald-300"
              >
                {labels.viewGithub}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}