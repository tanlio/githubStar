import { useEffect, useRef, useState } from "react";
import { Button, Form, message, Modal } from "antd";
import { useDispatch } from "react-redux";
import Chat from "./Chat";

const layout = {
  layout: "horizontal",
  labelCol: { span: 6 },
  wrapperCol: { span: 16 },
};

// 响应式布局间隔
export const Gutter = [{ xs: 24, sm: 24, md: 24, lg: 24, xl: 24, xxl: 24 }];

// 表单响应式布局参数
export const GridOptions = {
  xs: 24,
  sm: 24,
  md: 24,
  // xl: 12,
  // xxl: 12,
};

/**
 * @param {api} 接口路径
 * @param {columns} 表单内容模板
 * @param {params} 需要提交的附加参数
 * @param {btn} 按钮文案
 * @param {title} 模态框标题
 * @param {format} 提交数据前格式化
 * @param {msg} 接口成功提示
 */
function ChatModal({
  api: requestApi,
  columns: initialColumns,
  params = {},
  buttonText = "聊天",
  buttonType = "link",
  buttonSize = "small",
  title = "聊天",
  interceptor,
  record,
  msg = "",
  onSuccess,
}) {
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmLoading, setLoading] = useState(false);

  const [cb, setCb] = useState({ open: () => {}, close: () => {} });

  // 打开modal
  function showModal() {
    setIsModalOpen(true);
  }

  // 提交v
  function handleOk() {
    form.submit();
  }

  // 关闭modal
  function handleCancel() {
    setIsModalOpen(false);
  }

  function init(options) {
    setCb({
      ...cb,
      ...options,
    });
  }

  useEffect(() => {
    isModalOpen ? cb.open() : cb.close();
  }, [isModalOpen]);

  return (
    <>
      {contextHolder}
      <Button type={buttonType} size={buttonSize} onClick={showModal}>
        {buttonText}
      </Button>

      <Modal
        confirmLoading={confirmLoading}
        width={1000}
        footer={null}
        title={<div>{title}</div>}
        open={isModalOpen}
        maskClosable={false}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Chat api={requestApi} record={record} init={init}></Chat>
      </Modal>
    </>
  );
}

export default ChatModal;
