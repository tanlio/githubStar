import { LoadingOutlined, CloseCircleTwoTone } from "@ant-design/icons";
import { useRef } from "react";
import "./index.scss";

export default ({
  id = "",
  reply_uid = 0,
  avatar = "",
  content = "",
  phone = "",
  reply_nickname = "",
  is_view = true,
  loading = false,
  delMsg,
}) => {
  const messageRef = useRef();

  const onDelete = () => {
    if (!id) return;
    delMsg(id);
    if (messageRef.current) {
      messageRef.current.style.height = messageRef.current.offsetHeight + "px";
      messageRef.current.style.overflow = "hidden";
      messageRef.current.style.transition = "all 0.3s";
      setTimeout(() => {
        messageRef.current.style.height = 0;
      }, 30);
    }
  };

  return (
    <div ref={messageRef} className="message-wrapper">
      <div className={`message ${reply_uid ? "right" : "left"}`}>
        <div
          className="avatar"
          style={{ backgroundImage: `url(${avatar})` }}
        ></div>
        <div className="text-wrapper">
          <div className="name">{reply_uid ? reply_nickname : phone}</div>
          <div className="text">
            <a className="delete" onClick={onDelete}>
              <CloseCircleTwoTone
                twoToneColor="red"
                style={{ fontSize: "20px", color: "red" }}
              />
            </a>
            <div dangerouslySetInnerHTML={{ __html: content }}></div>
          </div>
          {!reply_uid ? (
            <div className={`unread-status ${is_view ? "active" : ""}`}>
              {is_view ? "已读" : "未读"}
            </div>
          ) : null}
        </div>
        {loading && (
          <div className="loading">
            <LoadingOutlined />
          </div>
        )}
      </div>
    </div>
  );
};
