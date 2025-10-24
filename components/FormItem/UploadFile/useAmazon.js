import { useState } from "react";
import { getUserInfoSync } from "@slice/userInfo";

// 通过签名上传到亚马逊
const useAmazon = ({ fileName }) => {
  const url = `${import.meta.env.VITE_API_URL}/admin/oss-manage/aws-oss`;
  const [uploadParams, setUploadParams] = useState({});

  const headers = {
    "Content-Disposition": "inline",
    Authorization: getUserInfoSync().token,
  };

  async function beforeUpload(file) {
    return new Promise(async (resolve, reject) => {
      const suffix = file.type.replace(/^.+\//gi, ".");
      // 自定义上传地址
      new Promise((callback) => {
        setUploadParams({
          file_ext: suffix,
          file_name: fileName ? file.name : "",
        });
        callback();
      }).then(() => {
        resolve();
      });
    });
  }

  return {
    action: url,
    method: "POST",
    headers,
    uploadParams,
    customConfig: {
      beforeUpload
    }
  };
};

export default useAmazon;
