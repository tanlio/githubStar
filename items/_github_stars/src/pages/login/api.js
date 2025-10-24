import request from "@request";

export const sysLogin = (data) =>
  request.post({
    url: "/user/login",
    data,
  });
