import request from "@request";

export const awsOss = (data) =>
  request.post({
    url: "/oss-manage/aws-oss",
    data,
  });
