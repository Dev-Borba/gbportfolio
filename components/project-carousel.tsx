import { Boxes, Github, MessageSquare } from "lucide-react"

interface Project {
  title: string
  description: string
  image?: string
  cover?: "discord" | "estoque"
  tags: string[]
  githubUrl: string
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.title}
          className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-emerald-500/70 focus-within:border-emerald-500/70"
        >
          <div className="aspect-video overflow-hidden border-b border-zinc-800">
            {project.image ? (
              <img
                src={project.image}
                alt={`Tela do sistema ${project.title}`}
                loading="lazy"
                className="block h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            ) : project.cover === "discord" ? (
              <div aria-hidden="true" className="flex h-full items-center justify-center gap-3 bg-indigo-950 text-indigo-200">
                <MessageSquare className="h-8 w-8" />
                <span className="font-mono text-xl">/shugo painel</span>
              </div>
            ) : (
              <div aria-hidden="true" className="flex h-full items-center justify-center gap-3 bg-emerald-950 text-emerald-200">
                <Boxes className="h-8 w-8" />
                <span className="font-mono text-xl">Estoque</span>
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.description}
            </p>

            <div className="mt-auto pt-5">
              <ul aria-label="Tecnologias" className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver código de ${project.title} no GitHub`}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-white hover:border-emerald-500 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                Ver código
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}