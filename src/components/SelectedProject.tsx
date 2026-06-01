import type { Project } from '../App';
import Tasks from './Tasks';

interface SelectedProjectProps {
  project: Project;
  onDelete: (id: string) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (text: string) => void;
}

export default function SelectedProject({
  onAddTask,
  onDeleteTask,
  project,
  onDelete,
}: SelectedProjectProps) {
  const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mt-16 w-140">
      <header className="mb-4 border-b-2 border-stone-300 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="mb-2 text-3xl font-bold text-stone-600">
            {project.title}
          </h1>
          <button
            onClick={() => onDelete(project.id)}
            className="cursor-pointer text-stone-600 hover:text-stone-950"
          >
            Delete
          </button>
        </div>
        <p className="mb-4 text-stone-400">{formattedDate}</p>
        <p className="whitespace-pre-wrap text-stone-600">
          {project.description}
        </p>
      </header>
      <Tasks
        tasks={project.tasks}
        onDeleteTask={onDeleteTask}
        onAddTask={onAddTask}
      />
    </div>
  );
}
