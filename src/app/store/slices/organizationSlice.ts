import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Organization } from "../../../features/organizations/types/organization.types";

interface OrganizationState {
  currentOrganization: Organization | null;
  organizationId: string | null;
  isLoading: boolean;
  error: string | null;
}

interface OrganizationContext {
  id: string;
  name: string;
}

const initialState: OrganizationState = {
  currentOrganization: null,
  organizationId: null,
  isLoading: false,
  error: null,
};

const organizationSlice = createSlice({
  name: "organization",
  initialState,
  reducers: {
    setOrganization: (state, action: PayloadAction<Organization>) => {
      state.currentOrganization = action.payload;
      state.organizationId = action.payload.id;

      localStorage.setItem("organizationId", action.payload.id);
      localStorage.setItem("organizationName", action.payload.name);
      localStorage.setItem("isEmployee", "false");
    },
    setOrganizationContext: (
      state,
      action: PayloadAction<OrganizationContext>,
    ) => {
      state.organizationId = action.payload.id;
      localStorage.setItem("organizationId", action.payload.id);
      localStorage.setItem("organizationName", action.payload.name);
      localStorage.setItem("isEmployee", "false");
    },
    clearOrganization: (state) => {
      state.currentOrganization = null;
      state.organizationId = null;

      localStorage.removeItem("organizationId");
      localStorage.removeItem("organizationName");
      localStorage.removeItem("isEmployee");
    },
  },
});

export const { setOrganization, setOrganizationContext, clearOrganization } =
  organizationSlice.actions;
export default organizationSlice.reducer;
