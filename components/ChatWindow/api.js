import request from "@request";

export const chatRecord = (data) =>
  request.get({
    url: "/admin/chat-manage/chat-record",
    data,
  });

export const sendChat = (data) =>
  request.post({
    url: "/admin/chat-manage/send-chat",
    data,
  });

export const delChat = (data) =>
  request.post({
    url: "/admin/chat-manage/del-chat",
    data,
  });

export const chatRead = (data) =>
  request.post({
    url: "/admin/chat-manage/chat-read",
    data,
  });