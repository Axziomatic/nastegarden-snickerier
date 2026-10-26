import Link from 'next/link'
import { PayloadImage } from '@/components/PayloadImage'
import { populated } from '@/lib/populated'
import { paths } from '@/lib/preview'
import type { Project } from '@/payload-types'

/** "Matsalsbord · Alm, ek" */
export function projectMeta(project: Project) {
  const type = populated(project.furnitureType)?.name
  const woods = (project.woodTypes ?? [])
    .map((wood) => populated(wood)?.name)
    .filter(Boolean)
    .join(', ')
  return [type, woods].filter(Boolean).join(' · ')
}

type ProjectCardProps = {
  project: Project
  headingLevel?: 'h2' | 'h3'
}

export function ProjectCard({ project, headingLevel: Heading = 'h3' }: ProjectCardProps) {
  const [cover] = project.images

  return (
    <Link href={paths.project(project.slug)} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <PayloadImage
          resource={cover}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-eyebrow text-brass-text">
        {projectMeta(project)}
      </p>
      <Heading className="mt-2 text-2xl transition-colors group-hover:text-brass-text">
        {project.title}
      </Heading>
    </Link>
  )
}
