import { Input, Button, Space, Row, Col } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";

import modules from "@components/FormItem/modules";
import { useEffect } from "react";
import dayjs from "dayjs";

/**
 * 按钮组件
 * @param {Form} 表单
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 * @param {options} 子健名列表
 * @param {btn} 按钮
 * @param {wrapperCol} 布局
 */
const ListGroup = ({
  Form,
  form,
  name,
  value = "",
  label = "",
  placeholder = "",
  required = false,
  validator,
  options,
  buttonText = "新增",
  delimiter = "/n",
}) => {
  const nameClone = `_CLONE_${name}`;

  // 表单ListGroup保存时格式化
  const formatValue = (index, value) => {
    const { component = "", dateFormat } = options[index] ?? {};

    switch (component) {
      case "DatePicker":
        return dayjs(value).format(dateFormat);
      default:
        return value;
    }
  };

  // 表单ListGroup保存时格式化
  const formatInitialValue = (value, index) => {
    const { component = "" } = options[index] ?? {};

    switch (component) {
      case "DatePicker":
        return dayjs(value);
      default:
        return value;
    }
  };

  const getInitialValue = () => {
    const arr = value.split(delimiter);

    return arr.map((e, i) => {
      return e.split(";").reduce((total, value, i) => {
        return { ...total, [`value_${i}`]: formatInitialValue(value, i) };
      }, {});
    });
  };

  const initialValue = value ? getInitialValue() : [];

  function onChange() {
    const arr = form.getFieldValue(nameClone);
    const res = arr
      .map((e) => {
        if (e) {
          let str = "";

          for (let key in e) {
            const [_, index] = key.split("_");

            const val = formatValue(index, e[key]);

            if (str === "") {
              str = `${val}`;
            } else {
              str += `;${val}`;
            }
          }

          return str;
        } else {
          return "";
        }
      })
      .join(delimiter);

    form.setFieldValue(name, res);
  }

  useEffect(() => {
    onChange();
  }, []);

  return (
    <Form.Item
      label={label}
      name={name}
      style={{ marginBottom: 0 }}
      onChange={onChange}
      rules={[
        Object.assign(
          { required, message: "请选择" + placeholder },
          validator && { validator }
        ),
      ]}
    >
      <div style={{ width: "100%" }}>
        <Form.List name={nameClone} initialValue={initialValue}>
          {(fields, { add, remove }) => {
            return (
              <>
                {fields.map(({ key, name, fieldKey, ...restField }, index) => {
                  return (
                    <Space
                      key={key}
                      style={{ display: "flex", width: "100%" }}
                      align="baseline"
                      className="list-group-space"
                    >
                      <Row gutter={5} style={{ flex: 1 }}>
                        {options.map((e, $i) => {
                          const {
                            component = "Text",
                            required = true,
                            ...other
                          } = e;
                          const C = modules[`./${component}/index.jsx`].default;

                          return (
                            <Col
                              xs={{ span: 24 / options.length }}
                              {...e.layout}
                              key={$i}
                            >
                              <C
                                Form={Form}
                                name={[name, `value_${$i}`]}
                                fieldKey={[fieldKey, `value_${$i}`]}
                                required={required}
                                onGroupValueChange={onChange}
                                {...other}
                              />
                            </Col>
                          );
                        })}
                      </Row>
                      <MinusCircleOutlined
                        onClick={() => {
                          remove(name);
                          onChange();
                        }}
                      />
                    </Space>
                  );
                })}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    icon={<PlusOutlined />}
                  >
                    {buttonText}
                  </Button>
                </Form.Item>
              </>
            );
          }}
        </Form.List>
        <Form.Item name={name} initialValue={value} noStyle hidden>
          <Input type="text" />
        </Form.Item>
      </div>
    </Form.Item>
  );
};

export default ListGroup;
