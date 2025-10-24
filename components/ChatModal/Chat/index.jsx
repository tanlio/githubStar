import Edit from "../Edit";
import Message from "../Message";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { VerticalAlignBottomOutlined } from "@ant-design/icons";
import "./index.scss";
import dayjs from "dayjs";

// 函数节流
function throttle(func, delay) {
  let inThrottle = false;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, delay);
    }
  };
}

let timerVM = null; //定时获取消息记录
let isScroll = true;

function Chat(props) {
  const { api: requestApi, record = {} } = props;

  const userInfo = useSelector((state) => state.userInfo);
  const contentRef = useRef(null);

  const [msgList, setMsgList] = useState([]); //消息列表
  const [keyWords, setKeyWords] = useState([]); //关键词
  const [unread, setUnread] = useState(false);

  // 滚动到底部
  function scrollBottom(space = 0) {
    let startT = 0;
    const cb = (t) => {
      if (startT === 0) {
        startT = t;
      }
      if (t - startT < space) {
        requestAnimationFrame(cb);
        return;
      }
      contentRef.current?.scroll({
        top: contentRef.current.scrollHeight,
        behavior: "smooth",
      });
    };
    requestAnimationFrame(cb);
  }

  // 请求聊天记录定时器
  const timer = {
    timestamp: 0,
    async start() {
      await this.stop();
      timerVM = setInterval(() => {
        if (!this.timestamp) {
          this.timestamp = Date.now();
        }
        getMsgRecord();
      }, 5000);
      getMsgRecord();
    },
    stop() {
      return new Promise((resolve) => {
        clearInterval(timerVM);
        timerVM = null;
        setTimeout(() => {
          resolve();
        }, 0);
      });
    },
  };

  // 已读
  async function onRead() {
    isScroll = false;
    await timer.stop();
    requestApi
      .chatRead({ uid: record.uid })
      .then(() => {
        timer.start();
      })
      .catch((err) => {
        timer.start();
      });
  }

  // 获取消息记录
  async function getMsgRecord() {
    try {
      const res = await requestApi.chatRecord({
        page: 1,
        count: 100,
        uid: record.uid,
      });
      const list = res.data.list;
      if (list?.length) {
        const isView = list[0].is_view;
        setUnread(!isView);
        uploadMsgList(list.reverse());
      }
      isScroll = true;
      checkScrollDistance();
    } catch (err) {
      console.log(err);
      isScroll = true;
    }
  }

  // 获取消息模板
  async function getMsgModel() {
    try {
      // const res = await utils.request({
      //   method: "get",
      //   url: "chat/chat-model",
      // });
      // if (res?.length) {
      //   setKeyWords(
      //     res.reduce(
      //       (total, e) => [].concat(total, e.key_world.split("\n")),
      //       []
      //     )
      //   );
      // }
    } catch (err) {}
  }

  // 发送消息
  function sendMsg(content) {
    const item = {
      id: `${Date.now()}-0`,
      uid: record.uid,
      reply_uid: "0",
      content,
      loading: true,
      failed: false,
      reply_nickname: userInfo.nickname,
    };

    addMsg(item);

    requestApi
      .sendChat({
        uid: record.uid,
        reply_content: content,
      })
      .then(() => {
        item.loading = false;
        timer.start();
      })
      .catch((err) => {
        item.loading = false;
        item.failed = true;
      });
  }

  // 添加消息记录
  function addMsg(msg) {
    uploadMsgList([...msgList, msg]);
    scrollBottom();
  }

  // 删除消息
  function delMsg(id) {
    requestApi.delChat({ id }).then(() => {
      timer.start();
    });
  }

  // 更新消息列表
  function uploadMsgList(arr) {
    const d = Date.now();
    setMsgList(arr.map((e) => ({ ...e, key: `${d}-${e.id}` })));
  }

  const onScroll = throttle((e) => {
    const top = e.target.scrollTop;
    const sh = e.target.scrollHeight;
    const h = e.target.offsetHeight;

    if (isScroll && sh - h - top < 100) {
      console.log("scroll bottom");
      onRead();
    }
  }, 60);

  const checkScrollDistance = () => {
    if (!contentRef.current) return;
    if (
      contentRef.current.scrollHeight - contentRef.current.offsetHeight <
      100
    ) {
      requestApi.chatRead({ uid: record.uid });
    }
  };

  const init = {
    open() {
      timer.start();
    },
    close() {
      timer.stop();
    },
  };

  const dateTime = dayjs().format('YYYY-MM-DD');                         

  useEffect(() => {
    contentRef.current.addEventListener("scroll", onScroll);
    timer.start();
    props.init(init);
  }, []);

  return (
    <>
      <div className="chat-page">
        <div ref={contentRef} className="content">
          <div className="date-wrapper">
            <span className="date">{dateTime}</span>
          </div>

          {/* 消息列表 */}
          {msgList.map((item) => (
            <Message
              key={item.id}
              {...item}
              avatar={userInfo.avatar_url}
              delMsg={delMsg}
            ></Message>
          ))}
        </div>

        {unread ? (
          <div className="unread-wrapper">
            <div className="unread">
              <VerticalAlignBottomOutlined />
              有未读消息
            </div>
          </div>
        ) : null}

        {/* 编辑消息 */}
        <Edit keyWords={keyWords} sendMsg={sendMsg}></Edit>
      </div>
    </>
  );
}

export default Chat;
