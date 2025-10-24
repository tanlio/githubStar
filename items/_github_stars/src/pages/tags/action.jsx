import { Space } from "antd";
import EditModal from "@components/EditModal";
import PopConfirm from "@components/PopConfirm";
import { addApi,editApi, delApi } from "./api";

export default function ({ columns }) {
  return {
    title: "操作",
    dataIndex: "action",
    fixed: 'right',
    render: (_, record) => {
      return (
        <Space>
          <EditModal
            api={editApi}
            columns={columns}
            record={record}
            params={{ id: record.id }}
          />
          <PopConfirm api={delApi} params={{ id: record.id }} />
        </Space>
      );
    },
  };
}
