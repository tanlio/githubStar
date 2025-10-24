import { useState } from "react";
import { Tooltip } from "antd";
import { CaretUpOutlined, CaretDownOutlined } from "@ant-design/icons";

// 0-无排序 1-从小到大 2-从大到小
const sortTips = ["从小到大", "从大到小", "取消排序"];

export const ToSort = ({ title, name, onChange }) => {
  const [value, setValue] = useState(0);

  const onSort = () => {
    const sort = [1, 2, 0];
    setValue(value ? (value === 1 ? 2 : 0) : 1);
    onChange && onChange({ [name]: sort[value] });
  };

  return (
    <Tooltip title={sortTips[value]}>
      <span
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={onSort}
      >
        <span>{title}</span>
        <span
          style={{
            display: "flex",
            marginLeft: "3px",
            flexDirection: "column",
          }}
        >
          <CaretUpOutlined
            style={{
              fontSize: "11px",
              marginBottom: "-2px",
              color: value === 1 ? "#1890ff" : "#bfbfbf",
            }}
          />
          <CaretDownOutlined
            style={{
              fontSize: "11px",
              marginTop: "-2px",
              color: value === 2 ? "#1890ff" : "#bfbfbf",
            }}
          />
        </span>
      </span>
    </Tooltip>
  );
};
