import { PictureOutlined, RetweetOutlined } from "@ant-design/icons";
import request from "@request";
import { MessageApiContext } from "../../MessageApi";
import { useContext, useEffect, useState } from "react";
import { Modal, Image, Input, Button } from "antd";
import { ChatContext } from "../context";

// 返回oss上传参数
function fileToUploadParams(file) {
  const suffix = file.name.replace(/.+(?=\.)/g, "");
  if (!suffix) return;
  return {
    suffix,
  };
}

function formatParams(file, data) {
  const formData = new FormData();
  formData.append("key", data.key);
  formData.append("OSSAccessKeyId", data.access_key_id);
  formData.append("policy", data.policy);
  formData.append("Signature", data.signature);
  formData.append("file", file);
  return formData;
}

const fileToBlob = (file) => URL.createObjectURL(file);

export default () => {
  const messageApi = useContext(MessageApiContext);
  const { formatMsg, addMsg, sendMsg } = useContext(ChatContext);
  const maxSize = 2 * 1024 * 1024;

  const [content, setContent] = useState("");

  const [file, setFile] = useState(null);
  const [blobUrl, setBlobUrl] = useState("");

  // 获取oss签名
  const ossSign = async (data) => {
    try {
      const res = await request.get({
        url: "/admin/oss-manage/oss-sign-new",
        data,
      });
      return res.data ?? {};
    } catch (err) {
      console.error(err);
    }
  };

  const addTextMsg = () => {
    const text = content.trim();
    if (!text) return;
    const msg = formatMsg({ content: text });
    addMsg(msg);
    return msg;
  };

  const addImageMsg = async () => {
    const imageMsg = formatMsg({ image_url: fileToBlob(file) });
    addMsg(imageMsg);
    const textMsg = addTextMsg();
    try {
      const res = await ossSign(fileToUploadParams(file));
      await upload(res);
      sendMsg({ ...imageMsg, image_url: res.url });
      textMsg && sendMsg(textMsg);
    } catch (err) {
      textMsg && sendMsg(textMsg);
    }
  };

  const upload = async (res) => {
    try {
      const { upload_url, url, ...data } = res;
      await request.post({
        url: upload_url,
        data: formatParams(file, data),
        type: "upload",
      });
    } catch (err) {
      console.error(err);
    }
  };

  // 读取选中的文件
  const readFile = (file) => {
    if (!file) return;

    if (!/^image\//g.test(file.type)) {
      return;
    }

    if (file.size > maxSize) {
      messageApi.warning(`所选图片最大不能超过 ${maxSize / 1024 / 1024}M !`);
      return;
    }
    setFile(file);
    setBlobUrl(fileToBlob(file));
    setIsModalOpen(true);
  };

  // 选择本地图片
  const onChooseImage = () => {
    let input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      const file = input.files[0];
      input = null;
      readFile(file);
    };
    input.click();
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOk = async () => {
    addImageMsg();
    handleCancel();
  };
  const handleCancel = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setContent("");
    }, 30);
  };

  const [keydownStatus, setKeydownStatus] = useState(false);
  const [pasteStatus, setPasteStatus] = useState(false);

  const isInputFocused = () =>
    document.activeElement === document.getElementById("message-edit");

  const handleKeyDown = (e) => {
    if (isInputFocused() && e.ctrlKey && e.key === "v") {
      setKeydownStatus(true);
    }
  };

  useEffect(() => {
    if (keydownStatus && pasteStatus) {
      setKeydownStatus(false);
      setPasteStatus(false);
      readFile(file);
    }
  }, [keydownStatus, pasteStatus]);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("paste", function (e) {
      const [file] = e.clipboardData.files;
      if (file) {
        setFile(file);
        setPasteStatus(true);
      }
    });
  }, []);

  return (
    <div>
      <PictureOutlined className="picture-icon" onClick={onChooseImage} />
      <Modal
        title="Basic Modal"
        width={400}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div style={{ position: "relative" }}>
          <Image
            width="100%"
            height={200}
            src={blobUrl}
            style={{ objectFit: "contain", backgroundColor: "#f5f5f5" }}
          />

          <div
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              padding: "4px",
              borderRadius: "4px",
              backgroundColor: "rgba(0,0,0,.3)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Button type="link" size="small" onClick={onChooseImage}>
              <RetweetOutlined
                style={{
                  fontSize: "18px",
                  color: "#fff",
                }}
              />
            </Button>
          </div>
        </div>
        <div style={{ margin: "10px 0 5px", color: "#999" }}>留言</div>
        <Input
          placeholder="留言..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </Modal>
    </div>
  );
};
