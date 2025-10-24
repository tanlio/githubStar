import { Tag } from "antd";

export const YesOrNo = ({
  title,
  dataIndex,
  search = false,
  edit = false,
  component = "Switch",
  options = [],
  yesText = "是",
  noText = "否",
  yesColor = "green",
  noColor = "",
}) => {
  return {
    title,
    dataIndex,
    search,
    edit,
    component,
    options,
    render: (value) => (
      <Tag color={value ? yesColor : noColor}>{value ? yesText : noText}</Tag>
    ),
  };
};
