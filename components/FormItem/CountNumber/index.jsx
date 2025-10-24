import { useState, useRef, useEffect } from "react";
import { InputNumber, Select, Space } from "antd";

let timer = null;

/**
 * 文本组件
 * @param {FormItem} 表单项
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {prefix} 表单内部左侧区域内容
 * @param {resultType} 值类型
 * @param {resultLabel} 表单内部右侧区域内容
 * @param {resultValue} 表单内部右侧区域结果
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 */
const CountNumber = ({
  Form,
  form,
  name,
  value = 0,
  label = "",
  placeholder = "请输入",
  resultType = "number",
  resultLabel = "= ",
  required = false,
  validator,
}) => {
  const inputEl = useRef(null);

  const [result, setResult] = useState(value);
  const [sign, setSign] = useState("+");

  const parser = (v) => {
    return v != null && !Number.isNaN(v)
      ? String(v)?.replace(/([^\d\.]*)/g, "")
      : "";
  };

  const formatter = (value) => value.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  // 变化回调
  const onChange = (v) => {
    const val = parser(v);

    clearTimeout(timer);
    timer = setTimeout(() => {
      switch (resultType) {
        case "number":
          const num = +`${sign}${+val}`;
          setResult(formatter(String(+value + num)));
          form.setFieldValue(name, val !== "" ? num : "");
          break;
        // case "timestamp":
        //   var newVal =
        //     (resultValue ? +new Date(resultValue) : +new Date()) + +val * 1000;
        //   setResult(dayjs(newVal).format("YYYY-MM-DD HH:mm:ss"));
        //   break;
        // case "day":
        //   newVal =
        //     (resultValue ? +new Date(resultValue) : +new Date()) +
        //     +val * 24 * 60 * 60 * 1000;
        //   setResult(dayjs(newVal).format("YYYY-MM-DD HH:mm:ss"));
        //   break;
        default:
      }
    }, 200);
  };

  const selectBefore = (
    <Select
      defaultValue={sign}
      style={{
        width: 60,
      }}
      onChange={(val) => {
        setSign(val);
      }}
      options={[
        {
          value: "+",
          label: "+",
        },
        {
          value: "-",
          label: "-",
        },
      ]}
    ></Select>
  );

  useEffect(() => {
    inputEl && onChange(inputEl.current.value || "");
  }, [sign]);

  return (
    <Form.Item
      label={label}
      name={name}
      rules={[
        Object.assign(
          { required, message: placeholder },
          validator && { validator }
        ),
      ]}
    >
      <Space>
        <InputNumber
          ref={inputEl}
          addonBefore={selectBefore}
          addonAfter={
            <div style={{ minWidth: "80px", textAlign: "left" }}>
              {resultLabel}{result}
            </div>
          }
          placeholder={placeholder}
          formatter={formatter}
          parser={parser}
          onChange={onChange}
        />

        {/* <Form.Item name={name} hidden noStyle>
          <InputNumber />
        </Form.Item> */}
      </Space>
    </Form.Item>
  );
};

export default CountNumber;
