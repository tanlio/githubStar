import request from "@request";

export const pictureCode = (data) =>
  request.get({
    url: "/admin/picture-code",
    data,
  });
