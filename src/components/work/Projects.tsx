import { getPosts } from "@/app/utils/utils";
import { Column } from "@/once-ui/components/Column";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectsProps {
  range?: [number, number?];
  priorityCount?: number;
}

export function Projects({ range, priorityCount = 1 }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < priorityCount}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
          tags={post.metadata.tag || []}
          category={post.metadata.category}
          role={post.metadata.role}
          evidence={post.metadata.evidence}
        />
      ))}
    </Column>
  );
}
