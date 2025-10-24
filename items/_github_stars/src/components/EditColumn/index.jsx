import { Popover, message } from "antd";
import { EditOutlined, CopyOutlined } from "@ant-design/icons";
import EditForm from "@components/EditForm";
import { useDispatch } from "react-redux";
import {
  startLoadingTable,
  continueLoadingTable,
  stopLoadingTable,
} from "@slice/tableStatus";
import "./index.scss";

export const EditColumn = ({
  api: requestApi,
  params = {},
  interceptor,
  onSuccess,
  title,
  columns,
  searchTrigger,
  record,
  children,
}) => {
  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();

  async function onFinish(values) {
    const data = !interceptor
      ? { ...params, ...values }
      : await interceptor({ ...params, ...values });
    try {
      await requestApi(data);
      onSuccess && onSuccess();
      messageApi.success("修改成功!");
      dispatch(continueLoadingTable());
    } catch (err) {}
  }

  return (
    <>
      {contextHolder}
      <p style={{ whiteSpace: "nowrap" }}>
        <span style={{ marginRight: "10px" }}>{children}</span>

        <Popover
          style={{ width: "300px" }}
          content={
            <EditForm
              layout="vertical"
              columns={columns}
              record={record}
              onFinish={onFinish}
            />
          }
          title={title}
          trigger="click"
        >
          <EditOutlined className="icon" />
        </Popover>
      </p>
    </>
  );
};

export const copy = (data) => {
  if (!navigator) {
    reject("Navigator object not found");
    return;
  }
  navigator.clipboard
    .writeText(data)
    .then(() => {
      message.success("拷贝成功,ctrl+v粘贴!");
    })
    .catch(() => {
      console.error("拷贝失败");
    });
};

// 拷贝
export const CopyColumn = ({ title = "", dataIndex = "" }) => {
  return {
    title,
    dataIndex,
    render: (text) => {
      return (
        <p>
          {text}
          <CopyOutlined
            className="icon"
            style={{ marginLeft: "10px" }}
            onClick={() => copy(text)}
          />
        </p>
      );
    },
  };
};
