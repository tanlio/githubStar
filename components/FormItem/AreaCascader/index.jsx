import { Cascader } from "antd";
import { AreaData } from "./areaData";

/**
 * 级联选择组件
 * @param {Form} 表单
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 * @param {options} 下拉列表
 * @param {maxTagCount} 显示数量
 * @param {onChange} 值变化
 */
const AreaCascader = ({
  Form,
  form,
  name,
  value,
  label,
  placeholder = "",
  required = false,
  validator,
  maxTagCount = 5, //显示数量
  // showCounties = true, //默认显示区县
}) => {
  const initialValue =
    value && value.includes(",")
      ? value.split("\n").map((e) => e.split(","))
      : [];

  const fieldNames = { label: "text", value: "value", children: "children" };

  const onChange = (...arg) => {
    // onChange?.(...arg);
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
      <Cascader
        allowClear
        placeholder={placeholder || "请选择"}
        fieldNames={fieldNames}
        options={AreaData}
        maxTagCount={maxTagCount}
        multiple
        // onChange={onChange}
      ></Cascader>
    </Form.Item>
  );
};

export default AreaCascader;
