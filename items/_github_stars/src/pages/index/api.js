import request from "@request";

export const labelList = (data) =>
  request.get({
    url: "/project/label-list",
    data,
  });

export const searchApi = (data) =>
  request.get({
    url: "/project/project-list",
    data,
  });

export const bindProjectLabel = (data) =>
  request.post({
    url: "/project/bind-project-label",
    data,
  });
