"use strict";

import axios from "axios";
import { message } from "antd";
// import store from '@/reducers'
import qs from "qs";

import { clearUserInfo, getUserInfoSync } from "@slice/userInfo";
import { redirect } from "react-router-dom";

const controller = new AbortController();

// let Token = store.getState().authToken
// Full config:  https://github.com/axios/axios#request-config
// axios.defaults.baseURL = process.env.NODE_API_URL || "";
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "";

let config = {
  timeout: 60 * 1000, // Timeout
  // withCredentials: true, // Check cross-site Access-Control
};

// axios.defaults.headers.common["Authorization"] = getStorage("authToken") || "";
axios.defaults.headers.common["Authorization"] = getUserInfoSync().token;

const _axios = axios.create(config);

_axios.interceptors.request.use(
  function (config) {
    // config.params['Token'] = store.getState().authToken
    // config.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    // Do something before request is sent
    // config.data = qs.stringify(config.data); // 转为formdata数据格式
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
_axios.interceptors.response.use(
  function (response) {
    // axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
    // Do something with response data
    if (response.data && response.data.code !== 200) {
      message.error(response.data.msg);
      if (response.data.code === 50401) {
        controller.abort();
        // store.dispatch(logout());
        clearUserInfo();
        redirect("/login");
      }
    }
    return response.data;
  },
  function (error) {
    // Do something with response error
    return Promise.reject(error);
  }
);

class request {
  async ajax({ type, ...options }) {
    return new Promise((resolve, reject) => {
      _axios(options)
        .then((res) => {
          if (type !== "upload") {
            res.code === 200 ? resolve(res) : reject(res);
          } else {
            resolve(res);

            message.success({
              content: "上传成功!",
              key: "upload",
              duration: 1,
            });
          }
        })
        .catch((err) => {
          console.log(err);
          reject(err);
        });
    });
  }

  get({ url, data }) {
    return this.ajax({
      method: "get",
      url,
      params: data,
      signal: controller.signal,
    });
  }

  post({ type, url, data }) {
    if (type === "upload") {
      message.loading({
        content: "正在上传...",
        key: "upload",
        duration: 0,
      });
    }

    return this.ajax({
      type,
      method: "post",
      url,
      data: type !== "upload" ? qs.stringify(data) : data,
      signal: controller.signal,
    });
  }
}

export const setToken = (token) => {
  _axios.defaults.headers.common["Authorization"] = token;
};

export default new request();
