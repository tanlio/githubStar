import { Select } from "antd";

/**
 * 下拉组件
 * @param {FormItem} 表单项
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {title} 标题
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 * @param {options} 下拉列表
 * @param {mode} 多选或标签 multiple | tags
 * @param {exclude} 排除
 * @param {excludeParam} 值
 */
const SelectInput = ({
  Form,
  form,
  name,
  value,
  label,
  placeholder = "",
  required = false,
  validator,
  options = [], //警当 `mode` 为 `tags` 或 `combobox` 时，Option 的 `value` 不应使用数字类型。
  mode = "", //multiple | tags
  onChange,
  exclude = "",
  delimiter = ",",
}) => {
  const initialValue = !mode
    ? value
    : Array.isArray(value)
    ? value?.map((v) => v.toString())
    : value
    ? value.split(",")
    : [];

  // const sourceValue = Form.useWatch(exclude, form);
  // const choiceValue = Form.useWatch(choice, form);
  // const choiceParamValue = Form.useWatch(choiceParam, form);

  const onSelectChange = (...arg) => {
    onChange?.(...arg);
  };

  return (
    <Form.Item
      label={label}
      name={name}
      initialValue={initialValue}
      rules={[
        Object.assign(
          { required, message: "请选择" + label || placeholder },
          validator && { validator }
        ),
      ]}
    >
      <Select
        mode={mode}
        allowClear
        placeholder={placeholder || "请选择"}
        options={options}
        onChange={onSelectChange}
      ></Select>
    </Form.Item>
  );
};

export default SelectInput;
