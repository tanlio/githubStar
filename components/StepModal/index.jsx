import { useContext, useMemo, useState } from "react";
import { Button, Form, Modal, Row, Col, Steps, Table } from "antd";
import { useDispatch } from "react-redux";
import { continueLoadingTable } from "@slice/tableStatus";
import modules from "@components/FormItem/modules";
import { MessageApiContext } from "../MessageApi";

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
function StepModal({
  name = "edit",
  api: requestApi,
  params = {},
  buttonText = "编辑",
  buttonType = "link",
  buttonSize = "small",
  title = "编辑",
  interceptor,
  record,
  msg = "",
  onSuccess,
  disabled = false,
  steps = [],
  components = {},
  submitButtonText = "提交",
}) {
  const messageApi = useContext(MessageApiContext);

  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmLoading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);

  const { columns: tableColumns = [], data: dataSource = [] } = steps[0] ?? {};
  const { columns: initialColumns = [] } = steps[1] ?? {};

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
    if (current < steps.length - 1) {
      setCurrent(current + 1);
    } else {
      // 最后一步
      form.submit();
    }
  }

  function handleCancel() {
    setIsModalOpen(false);
  }

  // 关闭modal
  function onPrev() {
    if (current === 0) {
      handleCancel();
    } else {
      setCurrent(current - 1);
    }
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

  const cancelText = useMemo(() =>
    current === steps.length - 1 ? "上一步" : "取消"
  );
  const okText = useMemo(() =>
    current === steps.length - 1 ? submitButtonText : "下一步"
  );

  return (
    <>
      <Button
        type={buttonType}
        size={buttonSize}
        onClick={showModal}
        disabled={disabled}
      >
        {buttonText}
      </Button>

      <Modal
        confirmLoading={confirmLoading}
        width={1000}
        title={title}
        open={isModalOpen}
        maskClosable={false}
        onCancel={handleCancel}
        footer={[
          <Button key="back" onClick={onPrev}>
            {cancelText}
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={confirmLoading}
            onClick={handleOk}
          >
            {okText}
          </Button>,
        ]}
      >
        <Steps
          type="navigation"
          className="site-navigation-steps"
          current={current}
          items={steps}
          labelPlacement="vertical"
          style={{ marginBottom: "20px" }}
        />

        <div style={{ display: current === 0 ? "block" : "none" }}>
          <Table
            columns={tableColumns}
            dataSource={dataSource}
            pagination={false}
            components={components}
          />
        </div>

        <div style={{ display: current === 1 ? "block" : "none" }}>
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
        </div>
      </Modal>
    </>
  );
}

export default StepModal;
