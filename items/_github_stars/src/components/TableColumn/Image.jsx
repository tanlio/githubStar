import { Image, Space } from "antd";

export const ImageRender = ({
  title = "图片",
  dataIndex = "image",
  edit,
  listType,
  accept = "image/*",
  maxCount = 1
} = {}) => {
  return {
    title,
    dataIndex,
    component: "UploadFile",
    edit,
    listType,
    accept,
    maxCount,
    render: (value) => {
      const arr = value ? value.split(",") : [];
      return (
        <Space>
          {arr.map((src, index) => (
            <Image
              src={src}
              height={50}
              key={index}
              style={{ objectFit: "contain" }}
            />
          ))}
        </Space>
      );
    },
  };
};
