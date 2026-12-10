import { useState } from "react";
import type { Project } from "../data/projects";

interface Props {
  projects: Project[];
}

const CATEGORIES = ["Todos", "IA & Automatización", "Full-Stack & App"] as const;

export default function ProjectFilter({ projects }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((p) => p.categoria === selectedCategory);

  return (
    <div>
      {/* Botones de filtro */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "bg-emerald-500 text-zinc-950 font-semibold"
                  : "border border-zinc-700 bg-zinc-900/60 text-zinc-300 hover:border-zinc-500"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid de tarjetas filtradas */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((proyecto) => (
          <article
            key={proyecto.id}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-emerald-500/50 transition"
          >
            <div>
              <span className="text-xs font-mono font-medium text-emerald-400">
                {proyecto.categoria}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {proyecto.titulo}
              </h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {proyecto.descripcion}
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
                Ver en GitHub →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}