import Input from './Input';
import { useRef } from 'react';
import type { ProjectData } from '../App';
import Modal from './Modal';
import type { ModalHandle } from './Modal';

interface NewProjectProps {
  onAdd: (projectData: ProjectData) => void;
  onCancel: () => void;
}

export default function NewProject({ onAdd, onCancel }: NewProjectProps) {
  const modal = useRef<ModalHandle>(null);

  const title = useRef<HTMLInputElement>(null);
  const description = useRef<HTMLTextAreaElement>(null);
  const dueDate = useRef<HTMLInputElement>(null);

  function handleSave() {
    // Check refs for nulls
    if (!title.current || !description.current || !dueDate.current) {
      return;
    }
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (
      enteredTitle.trim() === '' ||
      enteredDescription.trim() === '' ||
      enteredDueDate.trim() === ''
    ) {
      modal.current?.open();
      return;
    }
    const projectData: ProjectData = {
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    };

    onAdd(projectData);
  }

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay">
        <h2 className="my-4 text-xl font-bold text-stone-700">Invalid Input</h2>
        <p className="mb-4 text-stone-600">You forgot to enter some data</p>
        <p className="mb-4 text-stone-600">Please provide valid data</p>
      </Modal>
      <div className="mt-16 w-140">
        <menu className="my-4 flex items-center justify-end gap-4">
          <li>
            <button
              className="cursor-pointer text-stone-800 hover:text-stone-950"
              onClick={onCancel}
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              className="cursor-pointer rounded-md bg-stone-800 px-6 py-2 text-stone-50 hover:bg-stone-950"
              onClick={handleSave}
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input label="Title" ref={title} />
          <Input label="Description" textarea ref={description} />
          <Input type="date" label="Due Date" ref={dueDate} />
        </div>
      </div>
    </>
  );
}
