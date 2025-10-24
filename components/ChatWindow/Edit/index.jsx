import { Form, Button, Input } from "antd";
import { useContext } from "react";
import { ChatContext } from "../context";
import "./index.scss";

const { TextArea } = Input;

export default () => {
  const { formatMsg, addMsg, sendMsg } = useContext(ChatContext);

  const [form] = Form.useForm();

  const onSend = (text) => {
    if (!text) return;
    const msg = formatMsg({ content: text });
    addMsg(msg);
    sendMsg(msg);
    form.resetFields();
  };

  const onFinish = ({ content }) => {
    onSend(content);
  };

  const onFinishFailed = (errorInfo) => {};

  return (
    <Form
      form={form}
      layout={"vertical"}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
      style={{ position: "relative" }}
    >
      <Form.Item name="content" style={{ margin: 0 }}>
        <TextArea
          id="message-edit"
          rows={4}
          placeholder="输入你的聊天内容..."
          className="chat-edit-textarea"
        />
      </Form.Item>

      <Button
        type="primary"
        htmlType="submit"
        style={{ position: "absolute", bottom: "11px", right: "11px" }}
      >
        发送
      </Button>
    </Form>
  );
};
