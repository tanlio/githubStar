import { DatePicker, Input, TimePicker } from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";

/**
 * 选择日期组件
 * @param {Form} 表单
 * @param {form} 实例
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 * @param {dateFormat} 日期格式
 */
const DatePickerInput = ({
  Form,
  form,
  name = "date",
  value = "",
  label = "",
  placeholder = "",
  required = false,
  validator,
  dateFormat = "YYYY-MM-DD HH:mm:ss",
  picker = "date",
  onGroupValueChange,
}) => {
  // 当上级为ListGroup组件显示真实字段名
  const isGroup = Array.isArray(name);

  const cloneName = isGroup ? name : `_CLONE_${name}`;

  const showTime = /(HH|mm|ss)+$/g.test(dateFormat)
    ? { format: dateFormat }
    : false;

  let initialValue = undefined;

  const reg = new RegExp(
    /^(\d{4}[-\/])?(\d{2}[-\/])?(\d{2})?\s?(\d{2}\:{1})?(\d{2}\:{1})?(\d{2})?$/,
    "gi"
  );

  if (value && reg.test(value)) {
    initialValue = dayjs(value, dateFormat);
  }

  function onChange(v) {
    if (isGroup) {
      onGroupValueChange?.();
      return;
    }

    if (v) {
      const formatValue = dayjs(v).format(dateFormat);
      form.setFieldValue?.(name, formatValue);
    } else {
      form.setFieldValue?.(name, "");
    }
  }

  useEffect(() => {
    onChange(initialValue);
  }, []);

  return (
    <div>
      <Form.Item
        label={label}
        name={cloneName}
        initialValue={initialValue}
        rules={[
          Object.assign(
            { required, message: "请选择" + placeholder },
            validator && { validator }
          ),
        ]}
      >
        {picker === "time" ? (
          <TimePicker
            style={{ width: "100%" }}
            // defaultValue={initialValue}
            allowClear
            format={dateFormat}
            onChange={onChange}
          />
        ) : (
          <DatePicker
            style={{ width: "100%" }}
            // defaultValue={initialValue}
            allowClear
            format={dateFormat}
            picker={picker}
            showTime={showTime}
            onChange={onChange}
          />
        )}
      </Form.Item>
      {!isGroup ? (
        <Form.Item name={name} initialValue={value} hidden noStyle>
          <Input />
        </Form.Item>
      ) : null}
    </div>
  );
};

export default DatePickerInput;
