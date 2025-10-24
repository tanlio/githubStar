import React, { useState } from "react";
import { Select } from "antd";
import { SwapRightOutlined } from "@ant-design/icons";

const { Option } = Select;

/**
 * 周组件
 * @param {FormItem} 表单项
 * @param {name} 键名
 * @param {value} 默认值
 * @param {label} 描述
 * @param {placeholder} 输入框内描述
 * @param {prefix} 表单内部左侧区域内容
 * @param {addonAfter} 表单内部右侧区域内容
 * @param {required} 默认选填
 * @param {validator} 自定义校验规则
 */
const WeekPicker = ({
  Form,
  name = [],
  value = [],
  label = "",
  placeholder = "",
  prefix,
  addonAfter,
  required = false,
  validator,
}) => {
  const week = [
    { name: "一", value: 1 },
    { name: "二", value: 2 },
    { name: "三", value: 3 },
    { name: "四", value: 4 },
    { name: "五", value: 5 },
    { name: "六", value: 6 },
    { name: "日", value: 0 },
  ];

  const [startValue, endValue] = value;
  const [startField = "a", endField = "b"] = name;

  const v1 = week.findIndex((e) => e.value === startValue);
  const v2 = week.findIndex((e) => e.value === endValue);
  const [startIndex, setStartIndex] = useState(v1 !== -1 ? v1 : 0);
  const [endIndex, setEndIndex] = useState(v2 !== -1 ? v2 : 6);

  function onChange(selectIndex, key) {
    const index = parseInt(key);
    selectIndex === 0 ? setStartIndex(index) : setEndIndex(index);
  }

  return (
    <Form.Item label={label} >
      <div style={{ display: "flex",}}>
        <Form.Item
          name={startField}
          key={startField}
          initialValue={startValue}
          style={{ flex: 1 }}
          noStyle
        >
          <Select
            onChange={(value, e) => onChange(0, e.key)}
            placeholder="请选择"
          >
            {week.map((e, i) => (
              <Option key={i} value={e.value} disabled={i > endIndex}>
                {"星期" + e.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <span style={{ display: 'flex', alignItems: 'center', margin: "0 10px",  color: "#999" }}>
          <SwapRightOutlined />
        </span>
        <Form.Item
          name={endField}
          key={endField}
          initialValue={endValue}
          style={{ flex: 1 }}
          noStyle
        >
          <Select
            onChange={(value, e) => onChange(1, e.key)}
            placeholder="请选择"
          >
            {week.map((e, i) => (
              <Option key={i} value={e.value} disabled={i < startIndex}>
                {"星期" + e.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>
    </Form.Item>
  );
};

export default WeekPicker;
