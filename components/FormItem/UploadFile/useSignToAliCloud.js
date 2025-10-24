import { useState } from "react";
import request from "@request";

// 通过签名上传到阿里云
const useSignToAliCloud = ({ fileName }) => {
  const [action, setAction] = useState("");
  const [uploadParams, setUploadParams] = useState({});
  const [headers, setHeaders] = useState({});

  // 解析上传参数
  function fileToUploadParams(file) {
    // const suffix = file.type.replace(/^.+\//gi, ".");
    const suffix = file.name.match(/\.[0-9a-zA-Z]+$/i)[0];
    if (!suffix) return;
    return {
      suffix,
      file_name: fileName ? file.name : "",
    };
  }

  // 获取oss签名
  async function ossSign(data) {
    try {
      const res = await request.get({
        url: "/admin/oss-manage/oss-sign-new",
        data,
      });
      return res.data ?? {};
    } catch (err) {
      return err;
    }
  }

  function beforeUpload(file) {
    return new Promise(async (resolve, reject) => {
      try {
        const { upload_url, url, ...other } = await ossSign(
          fileToUploadParams(file)
        );

        setUploadParams({
          key: other.key,
          OSSAccessKeyId: other.access_key_id,
          policy: other.policy,
          Signature: other.signature,
        });

        file.url = url;
        file.preview = URL.createObjectURL(file);

        new Promise((callback) => {
          setAction(() => {
            callback(upload_url);
            return upload_url;
          });
        }).then(() => {
          resolve();
        });
      } catch (err) {
        console.log(err)
        reject(err);
      }
    });
  }

  return {
    action,
    method: "POST",
    headers,
    uploadParams,
    customConfig: {
      beforeUpload,
    },
  };
};

export default useSignToAliCloud;
