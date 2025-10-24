import { useEffect, useRef, useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Select, Tag, theme } from "antd";
import { TweenOneGroup } from "rc-tween-one";
import { bindProjectLabel } from "./api";

export default function Tags(props) {
  const [form] = Form.useForm();

  const { token } = theme.useToken();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [tags, setTags] = useState(props.data);
  const [inputVisible, setInputVisible] = useState(false);
  const [inputValue, setInputValue] = useState(props.data.map((e) => e.name));
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputVisible) {
      inputRef.current?.focus();
    }
  }, [inputVisible]);

  const handleClose = (removedTag) => {
    const newTags = tags.filter((tag) => tag.id !== removedTag.id);
    console.log(newTags);
    setTags(newTags);
  };

  const showInput = () => {
    setInputVisible(true);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    if (inputValue && tags.findIndex((e) => e.name === inputValue) === -1) {
      setTags([...tags, inputValue]);
    }
    setInputVisible(false);
    setInputValue("");
  };

  const forMap = (tag) => (
    <span key={tag.id} style={{ display: "inline-block" }}>
      <Tag
        color="orange"
        // closable
        onClose={(e) => {
          e.preventDefault();
          handleClose(tag);
        }}
      >
        {tag.name}
      </Tag>
    </span>
  );

  const tagChild = tags.map(forMap);

  const tagPlusStyle = {
    background: token.colorBgContainer,
    borderStyle: "dashed",
  };

  const onSubmit = (values) => {
    const names = values.label_name.join("[,]");

    setSubmitLoading(true);

    bindProjectLabel({ label_name: names, project_id: props.projectId })
      .then((res) => {
        setTags(res.data);
        setInputVisible(false);
      })
      .finally(() => {
        setSubmitLoading(false);
      });
  };

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <TweenOneGroup
          appear={false}
          enter={{ scale: 0.8, opacity: 0, type: "from", duration: 100 }}
          leave={{ opacity: 0, width: 0, scale: 0, duration: 200 }}
          onEnd={(e) => {
            if (e.type === "appear" || e.type === "enter") {
              e.target.style = "display: inline-block";
            }
          }}
        >
          {tagChild}
        </TweenOneGroup>
      </div>
      {inputVisible ? (
        // <Input
        //   ref={inputRef}
        //   type="text"
        //   size="small"
        //   style={{ width: 78 }}
        //   value={inputValue}
        //   onChange={handleInputChange}
        //   onBlur={handleInputConfirm}
        //   onPressEnter={handleInputConfirm}
        // />

        <Form
          layout="inline"
          form={form}
          initialValues={{ label_name: inputValue }}
          onFinish={onSubmit}
          style={{ maxWidth: "none" }}
        >
          <Form.Item name="label_name" label="Tag">
            <Select
              mode="multiple"
              placeholder="Please select"
              // defaultValue={inputValue}
              options={props.options}
              style={{ minWidth: "200px", maxWidth: "none" }}
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={submitLoading}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      ) : (
        <Tag onClick={showInput} style={tagPlusStyle}>
          <EditOutlined /> Edit Tag
        </Tag>
      )}
    </>
  );
}
