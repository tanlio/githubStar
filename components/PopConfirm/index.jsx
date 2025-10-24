import { useState } from "react";
import { Button, message, Popconfirm } from "antd";
import { useDispatch } from "react-redux";
import { continueLoadingTable } from "@slice/tableStatus";

const PopConfirm = ({
  api: requestApi,
  buttonText = "删除",
  title = "删除",
  description = "确认删除当前数据?",
  okText = "删除",
  successText = "选中数据已删除!",
  params = {},
  onFinish,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  async function confirm() {
    setLoading(true);
    try {
      await requestApi(params);
      onFinish && onFinish();
      messageApi.success(successText);
      dispatch(continueLoadingTable());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function cancel(e) {
    // console.log(e);
  }

  return (
    <>
      {contextHolder}
      <Popconfirm
        title={title}
        description={description}
        onConfirm={confirm}
        onCancel={cancel}
        okButtonProps={{
          loading,
        }}
        okText={okText}
        cancelText="取消"
      >
        <Button type="link" danger>
          {buttonText}
        </Button>
      </Popconfirm>
    </>
  );
};

export default PopConfirm;
