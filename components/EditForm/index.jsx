import { Button, Col, Form, Row, Flex, Spin } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { startLoading, stopLoading } from "@slice/loading";
import modules from "@components/FormItem/modules";
import { useEffect } from "react";

// 表单响应式布局参数
export const GridOptions = {
  xs: 24,
  sm: 12,
  xl: 8,
  xxl: 6,
};

// 响应式布局间隔
export const Gutter = [{ xs: 4, sm: 8, md: 8, lg: 28, xl: 32, xxl: 80 }];

const tailLayout = {
  wrapperCol: {
    xs: { offset: 8, span: 16 },
  },
};

// const Loading = () => (
//   <Flex
//     align="center"
//     gap="middle"
//     justify="center"
//     style={{ padding: "20px 0" }}
//   >
//     <Spin size="large" />
//   </Flex>
// );

const EditForm = ({
  api: requestApi,
  columns,
  record = {},
  onFinish,
  layout,
  gridOptions = GridOptions,
  okText = "保存",
  useForm,
}) => {
  const loading = useSelector((state) => state.loading.value); //0-停止加载 1-初始化加载 2-保持当前状态加载
  const dispatch = useDispatch();

  const [form] = Form.useForm();

  const formLayout = {
    layout,
    labelCol: {
      span: layout !== "vertical" ? 8 : 24,
      offset: 0,
    },
    wrapperCol: {
      span: layout !== "vertical" ? 16 : 24,
      offset: 0,
    },
  };

  async function onSubmit(values) {
    dispatch(startLoading());

    try {
      for (let name in values) {
        if (name.startsWith("_CLONE_")) {
          delete values[name];
        }
      }

      requestApi && (await requestApi(values));

      onFinish && (await onFinish(values));
    } catch (err) {
    } finally {
      dispatch(stopLoading());
    }
  }

  useEffect(() => {
    useForm?.(form);
  }, []);

  return (
    <div
      style={{
        marginBottom: "10px",
        padding: "24px 24px 0",
        border: "1px solid #f0f0f0",
        backgroundColor: "#fff",
        borderRadius: "4px",
      }}
    >
      {columns.length === 0 ? (
        // <Skeleton
        //   active
        //   paragraph={{
        //     rows: 4,
        //   }}
        //   style={{ paddingBottom: "30px" }}
        // />
        <Flex
          align="center"
          gap="middle"
          justify="center"
          style={{ padding: "20px 0 40px" }}
        >
          <Spin size="default" />
        </Flex>
      ) : (
        <Form size="middle" {...formLayout} form={form} onFinish={onSubmit}>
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

              const value = !record
                ? e.value
                : e.value || record[dataIndex || name];

              return (
                <Col key={index} {...gridOptions} {...e.layout}>
                  <C
                    Form={Form}
                    form={form}
                    name={name || dataIndex}
                    label={label || title}
                    value={value}
                    layout={layout}
                    {...other}
                  />
                </Col>
              );
            })}
            {layout !== "vertical" ? (
              <Col key="action" {...gridOptions}>
                <Form.Item {...tailLayout}>
                  <Button htmlType="reset">重置</Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={!!loading}
                    style={{ margin: "0 15px" }}
                  >
                    查询
                  </Button>
                </Form.Item>
              </Col>
            ) : null}
          </Row>
          {layout === "vertical" ? (
            <Row gutter={Gutter}>
              <Col key="action">
                <Form.Item>
                  <Button htmlType="reset">重置</Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={!!loading}
                    style={{ margin: "0 15px" }}
                  >
                    {okText}
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          ) : null}
        </Form>
      )}
    </div>
  );
};

export default EditForm;
