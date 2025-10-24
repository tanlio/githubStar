import { createSlice } from "@reduxjs/toolkit";

/**
 * @param {value} false-停止加载 true-加载中
 */

const initialState = {
  value: 0,
};

const slice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    startLoading(state) {
      state.value = true;
    },
    stopLoading(state) {
      state.value = false;
    },
  },
});

export const { startLoading, stopLoading } = slice.actions;

export default slice.reducer;
