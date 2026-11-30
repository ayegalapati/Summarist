import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Plan = "basic" | "premium" | "premium-plus";

interface UserState {
  uid: string | null;
  email: string | null;
  plan: Plan;
  loading: boolean; // true until Firebase tells us whether someone is logged in
  planLoading: boolean; // true until we've read the user's subscription from Firestore
}

const initialState: UserState = {
  uid: null,
  email: null,
  plan: "basic",
  loading: true,
  planLoading: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ uid: string; email: string | null }>) => {
      state.uid = action.payload.uid;
      state.email = action.payload.email;
      state.loading = false;
      state.planLoading = true; // the subscription listener will call setPlan next
    },
    clearUser: (state) => {
      state.uid = null;
      state.email = null;
      state.plan = "basic";
      state.loading = false;
      state.planLoading = false;
    },
    setPlan: (state, action: PayloadAction<Plan>) => {
      state.plan = action.payload;
      state.planLoading = false;
    },
  },
});

export const { setUser, clearUser, setPlan } = userSlice.actions;
export default userSlice.reducer;