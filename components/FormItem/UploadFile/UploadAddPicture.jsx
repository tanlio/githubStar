import { useMemo, useState } from "react";
import { Button, Input, Popover, Form } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";
import { randomId } from "./utils";

export default (props) => {
  const [content, setContent] = useState("");
  const [open, setOpen] = useState(false);

  // 是否可添加
  const isAdd = useMemo(() => !!content, [content]);

  const onChange = (e) => {
    e.target.value = e.target.value.trim();
    setContent(e.target.value);
  };

  const onAdd = () => {
    if (!isAdd) return;
    const file = {
      name: content,
      url: content,
      uid: randomId(props.fileList.length),
      status: "done",
      percent: 100,
    };
    props.onChange({
      file,
      fileList: [...props.fileList, file],
    });
    setOpen(false);
    setContent("");
  };

  return (
    <div style={{ width: "100%", display: "flex", gap: "4px" }}>
      <Button icon={<UploadOutlined />}>点击上传文件</Button>
      <div
        style={{ flex: 1 }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <Popover
          open={open}
          content={
            <Form.Item noStyle>
              <Input
                type="text"
                placeholder="文件资源地址"
                addonAfter={
                  <a style={isAdd ? {} : { color: "#ddd" }} onClick={onAdd}>
                    添加
                  </a>
                }
                value={content}
                onChange={onChange}
              />
            </Form.Item>
          }
          title="文件地址"
          trigger="click"
          onOpenChange={setOpen}
        >
          <Button icon={<PlusOutlined />}>添加文件地址</Button>
        </Popover>
      </div>
    </div>
  );
};
