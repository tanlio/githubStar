import Message from "./Message";
import DateMessage from "./DateMessage";
import Tools from "./Tools";
import Edit from "./Edit";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { chatRecord, sendChat, delChat, chatRead } from "./api";
import dayjs from "dayjs";
import { useLocation, useParams } from "react-router-dom";
import { ChatContext } from "./context";
import Transition from "./Transition";
import { ExclamationCircleFilled, CloseOutlined } from "@ant-design/icons";
import "./index.scss";

// 函数防抖
function debounce(func, delay) {
  let timer = null;
  return function () {
    const args = arguments;
    const context = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}

const createDate = (time, format = "YYYY-MM-DD") => {
  return dayjs(time).format(format);
};

function ChatWindow() {
  const location = useLocation();
  const routeParams = useParams();
  const searchParams = new URLSearchParams(location.search);
  const chatUserPhone = searchParams.get("phone");

  const bottomDistance = 5; //触底触发距离

  const userInfo = useSelector((state) => state.userInfo);
  const contentRef = useRef(null);

  const [msgList, setMsgList] = useState([]); //消息列表
  const [unreadCount, setUnreadCount] = useState(0); //未读消息数量

  const [first, setFirst] = useState(true); //首次加载

  const [status, setStatus] = useState("");

  // 发送消息体格式化
  const formatMsg = ({ content = "", image_url = "" } = {}) => {
    const timestamp = Date.now();
    return {
      key: `${timestamp}-${Math.random()}`,
      uid: routeParams.uid,
      reply_uid: "0",
      content,
      image_url,
      is_view: true,
      create_time: createDate(timestamp, "YYYY-MM-DD HH:mm:ss"),
      loading: true,
      failed: false,
      reply_nickname: userInfo.nickname,
    };
  };

  const formatDateMsg = (time) => {
    const timestamp = Date.now();
    return {
      key: `${timestamp}-${Math.random()}-0`,
      msgType: "date",
      is_view: true,
      create_time: time,
    };
  };

  const reset = () => {
    scroller.open();
    timer.start();
  };

  // 滚动到底部
  // behavior-instant | smooth
  function scrollBottom({ behavior = "instant" } = {}) {
    contentRef.current.scroll({
      top: contentRef.current.scrollHeight,
      behavior,
    });
  }

  const createUpdater = () => {
    let list = [];
    let updating = false;

    const stopUpdate = () => {
      updating = false;
    };

    const startUpdate = () => {
      updating = true;
    };

    // 获取消息记录
    async function getMsgRecord() {
      if (updating) return;
      scroller.close();
      timer.stop();
      try {
        const res = await chatRecord({
          page: 1,
          count: 200,
          uid: routeParams.uid,
        });
        const arr = res.data.list || [];
        if (arr.length) {
          const { id } = arr[0];
          arr[0].key = `${Date.now()}-${id}`;
        }
        updateRecord(arr.reverse());
      } catch (err) {
        // console.log(err);
      } finally {
      }
    }

    const updateListDate = (arr) => {
      let time = "";
      list = arr.reduce((total, e) => {
        if (e.msgType === "date") return total;

        if (total.length === 0) {
          time = createDate(e.create_time);
          return [formatDateMsg(time), e];
        }

        const [t] = e.create_time.split(" ");
        if (t === time) {
          return [...total, e];
        }

        time = t;
        return [...total, formatDateMsg(time), e];
      }, []);

      setMsgList([...list]);
    };

    const add = (msg) => {
      console.log("------添加消息------");

      scrollBottom();
      setStatus("send");
      updateListDate([...list, msg]);
    };

    const sendSuccess = (msg) => {
      console.log("------发送成功------");

      const index = list.findLastIndex((e) => e.key === msg.key);
      if (index === -1) return;
      list[index].loading = false;
      updateListDate(list);
      stopUpdate();
      setStatus("");
      getMsgRecord();
    };

    const sendFailed = (msg) => {
      console.log("------发送失败------");

      const index = list.findLastIndex((e) => e.key === msg.key);
      if (index === -1) return;
      list[index].failed = true;
      updateListDate(list);
      stopUpdate();
      setStatus("");
      getMsgRecord();
    };

    const updateRecord = (arr) => {
      console.log("------更新消息记录------");

      if (updating) return;
      updateListDate(arr);
      reset();
    };

    const read = () => {
      console.log("------已读------");

      list = list.map((e) => ({ ...e, is_view: true }));
      updateListDate(list);
    };

    return {
      getMsgRecord,
      startUpdate,
      stopUpdate,
      list,
      add,
      updateRecord,
      sendSuccess,
      sendFailed,
      read,
    };
  };
  const updater = useMemo(createUpdater, []); //更新程序

  const createScroller = () => {
    let watchScroll = false;

    const open = () => {
      watchScroll = true;
    };

    const close = () => {
      watchScroll = false;
    };

    const onScroll = debounce((e) => {
      const top = e.target.scrollTop;
      const sh = e.target.scrollHeight;
      const h = e.target.offsetHeight;
      if (sh - h - top < bottomDistance && watchScroll) {
        close();
        updater.getMsgRecord();
      }
    }, 200);

    return {
      watchScroll,
      open,
      close,
      onScroll,
    };
  };

  // 滚动条控制台
  const scroller = useMemo(createScroller, []);

  // 创建定时器
  function createTimer() {
    let t = null;

    const stop = () => {
      clearTimeout(t);
      t = null;
    };

    const start = () => {
      stop();
      t = setTimeout(() => {
        updater.stopUpdate();
        if (t) {
          updater.getMsgRecord();
        }
      }, 6000);
    };

    return { start, stop };
  }
  // 定时器
  const timer = useMemo(createTimer, []);

  // 已读
  function onRead() {
    scroller.close();
    timer.stop();
    chatRead({ uid: routeParams.uid })
      .then(() => {
        updater.read();
      })
      .finally(() => {
        scroller.open();
        timer.start();
      });
  }

  // 消息是否不为空
  const hasMsgContent = (e) => e.image_url || e.content;

  // 发送消息
  function sendMsg(msg) {
    if (!hasMsgContent(msg)) return;

    scroller.close();
    timer.stop();

    sendChat({
      uid: routeParams.uid,
      ...(msg.image_url
        ? { reply_image_url: msg.image_url }
        : { reply_content: msg.content }),
    })
      .then(() => {
        updater.sendSuccess(msg);
      })
      .catch((err) => {
        updater.sendFailed(msg);
      });
  }

  // 新增一条消息记录
  function addMsg(msg) {
    if (!hasMsgContent(msg)) return;

    scroller.close();
    timer.stop();
    updater.startUpdate();

    updater.add(msg);
  }

  // 删除消息
  function delMsg(id) {
    scroller.close();
    timer.stop();

    updater.startUpdate();

    return delChat({ id });
  }

  // 是否已触底
  const checkBottomed = () => {
    const el = contentRef?.current;
    if (el) {
      return el.scrollHeight - el.offsetHeight - el.scrollTop < bottomDistance;
    } else {
      return false;
    }
  };

  // 找到第一条未读消息距离顶部的距离
  const findFirstUnreadOffsetTop = () => {
    if (!msgList.length) return 0;
    const { id } = msgList.find((e) => !e.is_view) ?? msgList.at(-1);
    const offsetTop = document.getElementById(id).offsetTop;
    const top = Math.max(offsetTop - contentRef.current.offsetHeight, 0);
    return top;
  };

  useEffect(() => {
    const count = msgList.reduce(
      (total, e) => (!e.is_view ? ++total : total),
      0
    );
    setUnreadCount(count);

    // 页面初始化时
    if (!contentRef.current || !msgList.length) {
      return;
    }

    // 首次加载滚动至第一条未读消息的位置
    setFirst(false);
    if (first) {
      console.log("------首次加载滚动到未读消息处------");
      const top = findFirstUnreadOffsetTop();
      contentRef.current.scroll({ top });
    }

    if (status === "send") {
      scrollBottom({ behavior: "smooth" });
      scroller.open();
    }

    // 触底
    // 有未读消息
    if (checkBottomed() && count > 0) {
      onRead();
    }
  }, [msgList]);

  useEffect(() => {
    contentRef.current.addEventListener("scroll", scroller.onScroll);
    updater.getMsgRecord();
  }, []);

  return (
    <div className="chat-page">
      <ChatContext.Provider
        value={{
          formatMsg,
          addMsg,
          sendMsg,
          reset,
        }}
      >
        <div className="chat-header">
          <div>用户: {chatUserPhone}</div>
        </div>

        <div ref={contentRef} className="chat-content">
          {/* 消息列表 */}
          {msgList.map((item) =>
            item.msgType !== "date" ? (
              <Message
                key={item.id || item.key}
                {...item}
                avatar={userInfo.avatar_url}
                delMsg={delMsg}
              ></Message>
            ) : (
              <DateMessage {...item}></DateMessage>
            )
          )}
        </div>

        <div style={{ position: "relative" }}>
          <Transition
            enter={{ opacity: 1, transform: "translateY(0)" }}
            out={{ opacity: 0, transform: "translateY(20px)" }}
            open={!!unreadCount}
          >
            <div className="unread-wrapper">
              <ExclamationCircleFilled
                style={{ fontSize: "14px", color: "orange" }}
              />
              <span>{unreadCount}条未读消息</span>
              <CloseOutlined
                style={{ marginLeft: "4px", fontSize: "12px", color: "#333" }}
                onClick={() => setUnreadCount(0)}
              />
            </div>
          </Transition>

          {/* 工具栏 */}
          <Tools></Tools>

          {/* 编辑消息 */}
          <Edit></Edit>
        </div>
      </ChatContext.Provider>
    </div>
  );
}

export default ChatWindow;
