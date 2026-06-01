import './App.css';
import NewProject from './components/NewProject';
import NoProjectSelected from './components/NoProjectSelected';
import ProjectsSidebar from './components/ProjectsSidebar';
import { useState, useEffect } from 'react';
import SelectedProject from './components/SelectedProject';

type AppState =
  | { mode: 'idle' }
  | { mode: 'creating' }
  | { mode: 'selected'; projectId: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  tasks: Task[];
};

export type Task = {
  id: string;
  text: string;
  projectId: string;
};

export type ProjectData = {
  title: string;
  description: string;
  dueDate: string;
};

type ProjectState = {
  state: AppState;
  projects: Project[];
};

function App() {
  // const [projectsState, setProjectsState] = useState<ProjectState>({
  //   state: { mode: 'idle' },
  //   projects: [],
  // });

  const [projectsState, setProjectsState] = useState<ProjectState>(() => {
    const savedData = localStorage.getItem('project_manager_data');

    if (savedData) {
      const parsed = JSON.parse(savedData);

      return {
        projects: parsed.projects || [],
        state: { mode: 'idle' },
      };
    }

    return {
      state: { mode: 'idle' },
      projects: [],
    };
  });

  useEffect(() => {
    localStorage.setItem(
      'project_manager_data',
      JSON.stringify({
        projects: projectsState.projects,
      }),
    );
  }, [projectsState.projects]);

  //! TASKS HANDLER
  function handleAddTask(text: string) {
    if (text.trim() === '') {
      return;
    }
    setProjectsState((prev) => {
      if (prev.state.mode !== 'selected') {
        return prev;
      }
      const currentProjectId = prev.state.projectId;
      const taskId = crypto.randomUUID();
      const newTask = {
        id: taskId,
        projectId: currentProjectId,
        text: text,
      };

      const updatedProjects = prev.projects.map((project) => {
        if (project.id === currentProjectId) {
          return {
            ...project,
            tasks: [...(project.tasks || []), newTask],
          };
        }

        return project;
      });

      return {
        ...prev,
        projects: updatedProjects,
      };
    });
  }

  function handleDeleteTask(taskId: string) {
    setProjectsState((prevState) => {
      if (prevState.state.mode !== 'selected') {
        return prevState;
      }
      const currentProjectId = prevState.state.projectId;

      const updatedProjects = prevState.projects.map((project) => {
        if (project.id === currentProjectId) {
          return {
            ...project,
            tasks: project.tasks.filter((task) => task.id !== taskId),
          };
        }
        return project;
      });
      return {
        ...prevState,
        projects: updatedProjects,
      };
    });
  }

  //! PROJECTS HANDLERS
  function handleAddStartProject() {
    setProjectsState((prev) => ({
      ...prev,
      state: { mode: 'creating' },
    }));
  }

  function handleAddProject(projectData: ProjectData) {
    setProjectsState((prevState) => {
      const newProject: Project = {
        ...projectData,
        id: crypto.randomUUID(),
        tasks: [],
      };

      return {
        ...prevState,
        projects: [...prevState.projects, newProject],
        //! Automatic selection of a new project
        //! state: { mode: 'selected', projectId: newProject.id },
        state: { mode: 'idle' },
      };
    });
  }

  function handleCancelAddProject() {
    setProjectsState((prev) => ({
      ...prev,
      state: { mode: 'idle' },
    }));
  }

  function handleProjectSelection(id: string) {
    setProjectsState((prev) => ({
      ...prev,
      state: { mode: 'selected', projectId: id },
    }));
  }

  function handleProjectDelition(id: string) {
    setProjectsState((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== id),
      state: { mode: 'idle' },
    }));
  }

  let content;
  if (projectsState.state.mode === 'creating') {
    content = (
      <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject} />
    );
  } else if (projectsState.state.mode === 'idle') {
    content = <NoProjectSelected onStartAddProject={handleAddStartProject} />;
  } else if (projectsState.state.mode === 'selected') {
    const currentState = projectsState.state;

    const selectedProject = projectsState.projects.find(
      (project) => project.id === currentState.projectId,
    );

    if (!selectedProject) {
      content = <p>Project not found or deleted!</p>;
    } else {
      content = (
        <SelectedProject
          onDelete={handleProjectDelition}
          project={selectedProject}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        ></SelectedProject>
      );
    }
  }

  return (
    <main className="my-8 flex h-screen gap-8">
      <ProjectsSidebar
        selectedProjectId={
          projectsState.state.mode === 'selected'
            ? projectsState.state.projectId
            : undefined
        }
        setSelectedProject={handleProjectSelection}
        onStartAddProject={handleAddStartProject}
        projects={projectsState.projects}
      />
      {content}
    </main>
  );
}

export default App;
