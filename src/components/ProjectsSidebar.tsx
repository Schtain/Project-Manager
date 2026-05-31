import { type Project } from '../App';
import Button from './Button';
interface ProjectSidebarProps {
  onStartAddProject: () => void;
  projects: Project[];
  selectedProjectId: string | undefined;
  setSelectedProject: (projectId: string) => void;
}

export default function ProjectsSidebar({
  onStartAddProject,
  projects,
  setSelectedProject,
  selectedProjectId,
}: ProjectSidebarProps) {
  return (
    <aside className="w-1/3 rounded-r-xl bg-stone-900 px-8 py-16 text-stone-50 md:w-72">
      <h2 className="mb-8 font-bold text-stone-200 uppercase md:text-xl">
        Your Projects
      </h2>
      <div>
        <Button onClick={onStartAddProject}> + Add Project</Button>
      </div>
      <ul className="mt-8">
        {projects.map((project) => {
          let cssClasses =
            'my-1 w-full rounded-sm px-2 py-1 text-left  hover:bg-stone-800 hover:text-stone-200 ';
          if (project.id === selectedProjectId) {
            cssClasses += 'bg-stnone-800 text-stone-200';
          } else {
            cssClasses += 'text-stone-400';
          }

          return (
            <li key={project.id}>
              <button
                className={cssClasses}
                onClick={() => setSelectedProject(project.id)}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
