const workercode = () => {
  const config = {
    token: "",
    url: "",
  };

  self.onmessage = function (event) {
    const { start, params, token, url } = event.data;

    let paramsStr = "";

    for (let key in params) {
      if (params[key] !== undefined) {
        paramsStr += `${paramsStr !== "" ? "&" : ""}${key}=${params[key]}`;
      }
    }

    Object.assign(config, { token, url: `${url}?${paramsStr}` });
    if (start) {
      // 初始化
      defaultReply();
    }
  };

  // 当主页面直接调用 QueryWorker 的 postMessage 方法时，该方法被调用。
  async function defaultReply() {
    // 创建请求头和请求参数
    const headers = new Headers();
    headers.append("Content-Type", "application/json");
    headers.append("Authorization", config.token);

    const response = await fetch(config.url, {
      method: "GET",
      headers: headers, // 设置请求头
    });

    const reader = response.body.getReader();

    let arr = new Uint8Array([]);

    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        const decoder = new TextDecoder("utf-8");
        const res = JSON.parse(decoder.decode(arr));
        self.postMessage({ status: "end", value: res.data.list });
        break;
      }

      const newArr = new Uint8Array(arr.length + value.length);
      newArr.set(arr);
      newArr.set(value, arr.length);
      arr = newArr;

      console.log(value.buffer);

      // 处理每个数据块
      // console.log(value); // value 是一个Uint8Array，包含当前数据块的内容
    }
  }
};

let code = workercode.toString();
code = code.substring(code.indexOf("{") + 1, code.lastIndexOf("}"));

const blob = new Blob([code], { type: "application/javascript" });

const workerScript = URL.createObjectURL(blob);

export default workerScript;
