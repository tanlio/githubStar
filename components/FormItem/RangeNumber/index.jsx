import { useState } from "react";
import { InputNumber } from "antd";
import { SwapRightOutlined } from "@ant-design/icons";

/**
 * 文本组件
 * @param {Form} 表单项
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 */
export default function RangeNumber({
  Form,
  label,
  name,
  value = [],
  placeholder = "",
  required = false,
  validator,
  before,
  after,
  min: initialMin = 0,
  max: initialMax = 1000000000000,
}) {
  const [min, setMin] = useState(value[0]);
  const [max, setMax] = useState(value[1]);

  return (
    <Form.Item
      label={label}
      rules={[
        Object.assign(
          { required, message: "请输入" + placeholder },
          validator && { validator }
        ),
      ]}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Form.Item
          name={name[0]}
          key={name[0]}
          initialValue={value[0]}
          style={{ margin: 0 }}
        >
          <InputNumber
            addonBefore={before}
            addonAfter={after}
            min={initialMin}
            max={max}
            placeholder="最小值"
            autoComplete="off"
            onChange={setMin}
          />
        </Form.Item>
        <div style={{ margin: "0 3px", color: "#999" }}>
          <SwapRightOutlined />
        </div>
        <Form.Item
          name={name[1]}
          key={name[1]}
          initialValue={value[1]}
          style={{ margin: 0 }}
        >
          <InputNumber
            addonBefore={before}
            addonAfter={after}
            min={min}
            max={initialMax}
            placeholder="最大值"
            autoComplete="off"
            onChange={setMax}
          />
        </Form.Item>
      </div>
    </Form.Item>
  );
}
