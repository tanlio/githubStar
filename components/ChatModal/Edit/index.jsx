import { Form, Button, Input } from "antd";
import "./index.scss";

const { TextArea } = Input;

export default (props) => {
  const [form] = Form.useForm();

  const sendMsg = (text) => {
    props.sendMsg(text);
    form.resetFields();
  };

  const onSend = (text) => {
    if (!text) return;
    sendMsg(text);
  };

  const onFinish = ({ content }) => {
    onSend(content);
  };

  const onFinishFailed = (errorInfo) => {};

  return (
    <div className="edit">
      <div className="key-words">
        {props.keyWords.map((text) => (
          <a className="key-words-item" onClick={() => sendMsg(text)}>
            {text}
          </a>
        ))}
      </div>

      <Form
        form={form}
        layout={"vertical"}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        style={{ position: "relative" }}
      >
        <Form.Item name="content" style={{ margin: 0 }}>
          <TextArea rows={4} placeholder="输入你的聊天内容..." />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          style={{ position: "absolute", bottom: "11px", right: "11px" }}
        >
          发送
        </Button>
      </Form>
    </div>
  );
};
