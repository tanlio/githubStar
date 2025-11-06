import { createSlice } from "@reduxjs/toolkit";
import { clearStorage, getStorage, setStorage } from "../storage";
import { setToken } from "@request";

// 同步获取用户信息
export function getUserInfoSync() {
  return getStorage("userInfo") ?? {};
}

// 异步获取本地缓存用户信息
export function getUserInfo() {
  const initialState = { token: "" };
  return new Promise((resolve) => {
    try {
      const userInfo = { ...initialState, ...getUserInfoSync() };
      resolve(userInfo);
    } catch (err) {
      resolve(initialState);
    }
  });
}

// 清除用户数据
export function clearUserInfo() {
  return new Promise((resolve, reject) => {
    try {
      clearStorage();
      resolve();
    } catch (err) {
      reject();
    }
  });
}

/**
 * @param {status} false-停止加载 true-继续加载
 * @param {home} true-表格第一页
 */

const initialState = getUserInfoSync();

const slice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    updateUserInfo(state, action) {
      const data = action.payload;
      setToken(data.token);
      setStorage("userInfo", data);
      state.avatar_url = data.avatar_url;
      state.nickname = data.nickname;
      state.username = data.username;
      state.role = data.role;
      state.token = data.token;
    },
    logOut(state) {
      state.token = "";
      clearUserInfo();
    },
  },
});

export const { updateUserInfo, logOut } = slice.actions;

export default slice.reducer;
