import { Switch } from "antd";

/**
 * @param {api} 接口路径
 * @param {text} 值
 * @param {params} 需要提交的附加参数
 * @param {key} 键名
 * @param {yes} 正常状态配置
 * @param {no} 禁用状态配置
 */
const SwitchItem = ({
  Form,
  name,
  value = false,
  label,
  required,
  placeholder,
  validator,
  yesText = "是",
  noText = "否",
  disabled = false,
}) => {
  return (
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
      <Switch
        disabled={disabled}
        checkedChildren={yesText}
        unCheckedChildren={noText}
      />
    </Form.Item>
  );
};

export default SwitchItem;
