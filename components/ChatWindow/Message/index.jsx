import {
  LoadingOutlined,
  ClearOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { useContext, useEffect, useRef, useState } from "react";
import { Button, Image } from "antd";
import dayjs from "dayjs";
import { ChatContext } from "../context";
import "./index.scss";

export default ({
  id = "",
  reply_uid = 0,
  avatar = "",
  content = "",
  image_url = "",
  phone = "",
  reply_nickname = "",
  is_view = true,
  create_time = "",
  loading = false,
  failed = false,
  delMsg,
}) => {
  const { reset } = useContext(ChatContext);

  const messageRef = useRef();

  const [close, setClose] = useState(false);

  const time = dayjs(create_time).format("HH:mm");

  const onDelete = () => {
    if (!id || loading || failed) return;
    if (messageRef.current) {
      let count = 0;
      const cb = () => {
        if (++count === 2) {
          console.log("------已删除------");
          reset();
        }
      };
      delMsg(id).then(() => {
        cb();
      });
      messageRef.current.addEventListener("transitionend", () => {
        messageRef.current.style.display = "none";
        cb();
        console.log("------transitionend------");
      });
      messageRef.current.style.height = messageRef.current.offsetHeight + "px";
      messageRef.current.style.overflow = "hidden";
      messageRef.current.style.transition = "all 0.3s";
      setClose(true);
    }
  };

  useEffect(() => {
    if (close) {
      let startT = 0;
      const cb = (t) => {
        if (startT === 0) {
          startT = t;
        }
        if (t - startT >= 30) {
          messageRef.current.style.height = 0;
          return;
        }
        requestAnimationFrame(cb);
      };
      requestAnimationFrame(cb);
    }
  }, [close]);

  return (
    <div ref={messageRef} id={id} className="chat-message-item">
      <div className={`chat-message ${reply_uid ? "right" : "left"}`}>
        <div
          className="avatar"
          style={{ backgroundImage: `url(${avatar})` }}
        ></div>
        <div className="content-wrapper">
          <div className="title">
            <span className="name">{reply_uid ? reply_nickname : phone}</span>
          </div>
          <div className="content">
            {id && !loading && !failed ? (
              <Button
                type="primary"
                danger
                shape="circle"
                size="small"
                icon={<ClearOutlined />}
                className="delete"
                onClick={onDelete}
              />
            ) : null}
            <div className={`message${image_url ? " image" : ""}`}>
              {!image_url ? (
                <p
                  className="text"
                  dangerouslySetInnerHTML={{ __html: content }}
                ></p>
              ) : (
                <Image
                  src={image_url}
                  width="100%"
                  height={100}
                  style={{ objectFit: "contain" }}
                />
              )}
              <span className="time">{time}</span>
            </div>
          </div>
          {!reply_uid ? (
            <div className={`unread-status ${is_view ? "active" : ""}`}>
              {is_view ? "已读" : "未读"}
            </div>
          ) : null}
        </div>
        {!failed ? (
          loading ? (
            <div className="status">
              <LoadingOutlined />
            </div>
          ) : null
        ) : (
          <div className="status">
            <WarningOutlined style={{ color: "red" }} />
          </div>
        )}
      </div>
    </div>
  );
};
