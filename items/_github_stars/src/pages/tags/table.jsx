import action from "./action";
import { Space } from "antd";
import { ToSort } from "@item/components/ToSort";

export default function ({ searchTrigger }) {
  const columns = [
    {
      dataIndex: "name",
      title: "标签名称",
      edit: "edit",
    },
    {
      title: (
        <>
          <ToSort title="数量" name="rank" onChange={searchTrigger} />
        </>
      ),
      dataIndex: "count",
      render: (text, record) => {
        return (
          <Space>
            <a
              onClick={() =>
                window.open(
                  `/?label_id=${record.id}`,
                  `chat:${record.uid}`,
                  "width=1200,height=900,top=200,left=400",
                )
              }
            >
              {text}
            </a>
          </Space>
        );
      },
    },
    {
      dataIndex: "create_time",
      title: "创建时间",
    },
    {
      dataIndex: "update_time",
      title: "更新时间",
    },
  ];

  columns.push(action({ columns }));

  return columns;
}
