import noProjectImage from '../assets/no-projects.png';
import Button from './Button';

interface NoProjectSelectedProps {
  onStartAddProject: () => void;
}

export default function NoProjectSelected({
  onStartAddProject,
}: NoProjectSelectedProps) {
  return (
    <div className="mt-24 w-2/3 text-center">
      <img
        src={noProjectImage}
        alt="An empty task list"
        className="mx-auto h-16 w-16 object-contain"
      />
      <h2 className="text-500 my-4 text-xl font-bold">No Project Selected</h2>
      <p className="mb-4 text-stone-400">
        Select a project or get started with a new one
      </p>
      <p className="mt-8">
        <Button onClick={onStartAddProject}>Create New Project</Button>
      </p>
    </div>
  );
}
