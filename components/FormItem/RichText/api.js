import request from "@request";

export const ossSign = (data) =>
  request.get({
    url: "/admin/oss-manage/oss-sign-new",
    data,
  });

export const uploadFile = (url, data) =>
  request.post({
    url,
    data,
    type: "upload",
  });
