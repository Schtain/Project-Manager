import NewTask from './NewTask';
import type { Task } from '../App';

interface TasksProps {
  onAddTask: (text: string) => void;
  onDeleteTask: (taskId: string) => void;
  tasks: Task[];
}

export default function Tasks({ onAddTask, onDeleteTask, tasks }: TasksProps) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-stone-700">TASKS</h2>
      <NewTask onAddTask={onAddTask} />
      {tasks.length === 0 && (
        <p className="my-4 text-stone-800">
          This project doesn't have any tasks yet
        </p>
      )}
      {tasks.length > 0 && (
        <ul className="mt-8 rounded-md bg-stone-100 p-4">
          {tasks.map((task) => (
            <li key={task.id} className="my-4 flex justify-between">
              <span>{task.text}</span>
              <button
                onClick={() => onDeleteTask(task.id)}
                className="cursor-pointer text-stone-700 hover:text-red-500"
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
