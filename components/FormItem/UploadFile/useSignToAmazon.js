import { useState } from "react";
import { getUserInfoSync } from "@slice/userInfo";
import { md5 } from "js-md5";

function request({ method, url, data, headers }, { setProcess }) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open(method, url, true);

    // 监听上传进度
    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable) {
        const percentComplete = Math.floor((event.loaded / event.total) * 100);
        setProcess(percentComplete);
      }
    };

    xhr.onload = function () {
      if (this.status === 200) {
        resolve(this.responseText);
      } else {
        reject(this.statusText);
      }
    };

    xhr.onerror = function () {
      reject(new Error("upload failed"));
    };

    for (let key in headers) {
      xhr.setRequestHeader(key, headers[key]);
    }

    // 发送请求
    xhr.send(data);
  });
}

// 通过签名上传到亚马逊
const useSignToAmazon = ({ fileName }) => {
  const url = `${import.meta.env.VITE_API_URL}/admin/oss-manage/aws-sign`;
  const [action, setAction] = useState("");
  const [uploadParams, setUploadParams] = useState({});
  const [headers, setHeaders] = useState({});

  const signHeaders = {
    Authorization: getUserInfoSync().token,
  };

   // file转为base64
   function readFileToBase64(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = function () {
        resolve(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  // file转为二进制
  function readFileToArrayBuffer(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = function () {
        resolve(reader.result);
      };
      reader.readAsArrayBuffer(file);
    });
  }

  // 解析上传参数
  function fileToUploadParams(file, arrayBuffer) {
    const file_ext = file.type.replace(/^.+\//gi, ".");
    const formData = new FormData();
    formData.append("file_ext", file_ext);
    formData.append("file_md5", md5(arrayBuffer));
    formData.append("file_name", fileName ? file.name : "");
    return formData;
  }

  // 获取aws签名
  async function awsSign(params) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const res = await fetch(`${url}?${queryString}`, {
        method: "GET",
        headers: signHeaders,
      });
      return res.json();
    } catch (err) {
      return err;
    }
  }

  // 自定义上传
  // onProgress: (event: { percent: number }): void
  // onError: (event: Error, body?: Object): void
  // onSuccess: (body: Object): void
  // data: Object
  // filename: String
  // file: File
  // withCredentials: Boolean
  // action: String
  // headers: Object
  async function customRequest({
    file,
    filename,
    onProgress,
    onSuccess,
    onError,
  }) {

    try {
      const arrayBuffer = await readFileToArrayBuffer(file);
      const res = await awsSign(fileToUploadParams(file, arrayBuffer));
      const { upload_url, file_url, header } = res.data ?? {};

      const headers = header.reduce(
        (total, e) => ({ ...total, [e.key]: e.value }),
        {}
      );

      await request(
        {
          method: "PUT",
          url: upload_url,
          headers,
          data: arrayBuffer,
        },
        { setProcess: (v) => onProgress({ percent: v }) }
      );
      onSuccess({
        status: "done",
        url: file_url,
        data: { file_url },
        preview: await readFileToBase64(file)
      });
    } catch (err) {
      new Error(err);
      onError(new Error(err));
    }
  }

  return {
    action,
    method: "PUT",
    headers,
    uploadParams,
    customConfig: {
      customRequest,
    },
  };
};

export default useSignToAmazon;
