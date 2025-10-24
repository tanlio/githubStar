import { InputNumber } from "antd";

/**
 * 文本组件
 * @param {Form} 表单实例
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {title} 表格标题
 * @param {placeholder} 输入框内描述
 * @param {prefix} 表单内部左侧区域内容
 * @param {addonAfter} 表单内部右侧区域内容
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 */
const NumberInput = ({
  Form,
  name,
  value,
  label,
  placeholder = "",
  before,
  after,
  required = false,
  validator,
  precision,
  min = Infinity,
  max = Infinity,
  shouldUpdate = false,
  shouldDisplay = () => true,
}) => {
  const ChildFormItem = () => (
    <Form.Item
      label={label}
      name={name}
      initialValue={value}
      rules={[
        Object.assign(
          { required, message: "请输入" + placeholder },
          validator && { validator }
        ),
      ]}
    >
      <InputNumber
        addonBefore={before}
        addonAfter={after}
        placeholder={placeholder || "请输入"}
        precision={precision}
        min={min}
        max={max}
        style={{ width: "100%" }}
      />
    </Form.Item>
  );

  return !shouldUpdate ? (
    <ChildFormItem />
  ) : (
    <Form.Item noStyle shouldUpdate={shouldUpdate}>
      {({ getFieldValue }) =>
        shouldDisplay({ getFieldValue }) ? <ChildFormItem /> : null
      }
    </Form.Item>
  );
};

export default NumberInput;
