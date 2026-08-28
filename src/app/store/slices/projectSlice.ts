import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "../../../features/project/types/project.types";

interface ProjectState {
  projects: Project[];
  selectedProject: Project | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProjectState = {
  projects: [],
  selectedProject: null,
  isLoading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    setProjects: (state, action: PayloadAction<Project[]>) => {
      state.projects = action.payload;
    },
    setCurrentProject: (state, action: PayloadAction<Project>) => {
      state.selectedProject = action.payload;
    },
    clearCurrentProject: (state) => {
      state.selectedProject = null;
    },
  },
});

export const { setProjects, setCurrentProject, clearCurrentProject } =
  projectSlice.actions;
export default projectSlice.reducer;
