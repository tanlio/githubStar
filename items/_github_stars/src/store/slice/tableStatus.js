import { createSlice } from "@reduxjs/toolkit";

/**
 * @param {status} 0-停止加载 1-开始加载 2-继续加载
 */

const initialState = {
  value: 0,
};

const slice = createSlice({
  name: "tableStatus",
  initialState,
  reducers: {
    startLoadingTable(state) {
      state.value = 1;
    },
    continueLoadingTable(state) {
      state.value = 2;
    },
    stopLoadingTable(state) {
      state.value = 0;
    },
  },
});

export const { startLoadingTable, continueLoadingTable, stopLoadingTable } =
  slice.actions;

export default slice.reducer;
