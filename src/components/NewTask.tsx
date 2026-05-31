import { useState } from 'react';

interface NewTaskProps {
  onAddTask: (text: string) => void;
}

export default function NewTask({ onAddTask }: NewTaskProps) {
  const [enteredTask, setEnteredTask] = useState('');

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEnteredTask(event.target.value);
  }

  function handleClick() {
    onAddTask(enteredTask);
    setEnteredTask('');
  }

  return (
    <div className="flex items-center gap-4">
      <input
        type="text"
        className="w-64 rounded-sm bg-stone-200 px-2 py-1"
        onChange={handleChange}
        value={enteredTask}
      />
      <button
        className="cursor-pointer text-stone-700 hover:text-stone-950"
        onClick={handleClick}
      >
        Add Task
      </button>
    </div>
  );
}
