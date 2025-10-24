import { useState } from "react";
import { Button, Form, message, Modal, Row, Col, Skeleton } from "antd";
import { useDispatch } from "react-redux";
import { continueLoadingTable } from "@slice/tableStatus";
import modules from "@components/FormItem/modules";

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
function EditModal({
  name = "edit",
  api: requestApi,
  columns: initialColumns,
  params = {},
  buttonText = "编辑",
  buttonType = "link",
  buttonSize = "small",
  title = "编辑",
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

  const columns = initialColumns.filter((e) => {
    switch (typeof e.edit) {
      case "undefined":
        return false;
      case "string":
        return e.edit === name;
      case "object":
        return e.edit.includes(name);
    }
  });

  const tips = msg ? `${msg}!` : "修改成功!";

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

  function ajax(data) {
    requestApi(data)
      .then((res) => {
        onSuccess && onSuccess(res);
        messageApi.success(tips);
        setLoading(false);
        handleCancel();
        dispatch(continueLoadingTable());
      })
      .catch(() => {
        setLoading(false);
      });
  }

  // 表单验证成功
  async function onFinish(values) {
    setLoading(true);

    try {
      let data = !interceptor
        ? { ...params, ...values }
        : await interceptor({ ...params, ...values });

      for (let name in data) {
        if (name.startsWith("_CLONE_")) {
          delete data[name];
        }
      }

      ajax(data);
    } catch (err) {
      messageApi.warning("参数错误: " + JSON.stringify(err));
      setLoading(false);
    }
  }

  // 表单验证失败
  function onFinishFailed(errorInfo) {
    console.log("Failed:", errorInfo);
  }

  return (
    <>
      {contextHolder}
      <Button type={buttonType} size={buttonSize} onClick={showModal}>
        {buttonText}
      </Button>

      <Modal
        confirmLoading={confirmLoading}
        width={1000}
        title={title}
        cancelText="取消"
        okText="提交"
        open={isModalOpen}
        maskClosable={false}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          {...layout}
          form={form}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Row gutter={Gutter}>
            {columns.map((e, index) => {
              const {
                component = "Text",
                name,
                label,
                dataIndex,
                title,
                ...other
              } = e;
              const C = modules[`./${component}/index.jsx`].default;

              let value = "";
              const field = dataIndex || name;

              if (!record) {
                value = e.value;
              } else {
                value =
                  e.value ||
                  (!Array.isArray(field)
                    ? record[field]
                    : [record[field[0]], record[field[1]]]);
              }

              return (
                <Col key={index} {...GridOptions} {...e.layout}>
                  <C
                    key={index}
                    Form={Form}
                    form={form}
                    name={name || dataIndex}
                    label={label || title}
                    value={value}
                    record={record}
                    {...other}
                  />
                </Col>
              );
            })}
          </Row>
        </Form>
      </Modal>
    </>
  );
}

export default EditModal;
