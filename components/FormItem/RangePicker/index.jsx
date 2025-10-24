import { DatePicker, TimePicker, Input } from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";

const { RangePicker } = DatePicker;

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
const RangePickerInput = ({
  Form,
  form,
  name = ["start_time", "end_time"],
  value = [],
  label = "",
  placeholder = "",
  required = false,
  validator,
  dateFormat = "YYYY-MM-DD HH:mm:ss",
  picker = "date",
}) => {
  const showTime = /(HH|mm|ss)+$/g.test(dateFormat)
    ? { format: dateFormat }
    : false;

  // 编辑时组件为克隆名,提交时为真实名
  const cloneName = `_CLONE_${name[0]}`;

  let initialValue = [];
  let startInitialValue = undefined;
  let endInitialValue = undefined;

  const reg = new RegExp(
    /^(\d{4}[-\/])?(\d{2}[-\/])?(\d{2})?\s?(\d{2}\:{1})?(\d{2}\:{1})?(\d{2})?$/,
    "gi"
  );

  if (value.length === 2 && value[0] && value[1] && reg.test(value[0])) {
    initialValue = [dayjs(value[0], dateFormat), dayjs(value[1], dateFormat)];
    startInitialValue = value[0];
    endInitialValue = value[1];
  }

  function onChange(v) {
    if (v && v.length) {
      const [a, b] = v;
      const v1 = dayjs(a).format(dateFormat);
      const v2 = dayjs(b).format(dateFormat);
      form?.setFieldValue?.(name[0], v1);
      form?.setFieldValue?.(name[1], v2);
    } else {
      form?.setFieldValue?.(name[0], "");
      form?.setFieldValue?.(name[1], "");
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
          <TimePicker.RangePicker
            style={{ width: "100%" }}
            // defaultValue={initialValue}
            allowClear
            format={dateFormat}
            onChange={onChange}
          />
        ) : (
          <RangePicker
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
      <Form.Item name={name[0]} initialValue={startInitialValue} hidden noStyle>
        <Input />
      </Form.Item>
      <Form.Item name={name[1]} initialValue={endInitialValue} hidden noStyle>
        <Input />
      </Form.Item>
    </div>
  );
};

export default RangePickerInput;
