import request from "@request";

export const searchApi = (data) =>
  request.get({
    url: "/project/label-list",
    data,
  });

export const addApi = (data) =>
  request.post({
    url: "/project/add-label",
    data,
  });

export const editApi = (data) =>
    request.post({
        url: "/project/change-label",
        data,
    });

export const delApi = (data) =>
  request.post({
    url: "/project/del-label",
    data,
  });
