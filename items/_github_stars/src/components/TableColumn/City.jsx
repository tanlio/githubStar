import { AreaData } from "@components/FormItem/AreaCascader/areaData";
import { Space } from "antd";

const findCity = (arr, options, area) => {
  const [currentCode, ...other] = arr;

  if (currentCode && options) {
    for (let i = 0; i < options.length; i++) {
      const { text, value, children } = options[i];
      if (value === currentCode) {
        return findCity(other, children, text);
      }
    }
  }

  return area;
};

export const CityRender = ({
  title = "城市",
  dataIndex = "city",
  edit,
  required = false,
} = {}) => {
  return {
    title,
    dataIndex,
    component: "AreaCascader",
    edit,
    required,
    render: (v) => {
      const arr =
        v && v.includes(",")
          ? v.split("\n").map((e) => {
              return findCity(e.split(","), AreaData, "");
            })
          : [];

      <Space direction="vertical">
        {arr.map((name, i) => {
          return <Tag key={i}>{name}</Tag>;
        })}
      </Space>;
    },
  };
};
