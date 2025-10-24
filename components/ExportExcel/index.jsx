import { Button, Popover, message } from "antd";
import EditForm from "../EditForm";
import useExportExcle from "./useExportExcle";
import workerScript from "./workerScript";
import { getUserInfoSync } from "@slice/userInfo";

export default function ExportExcel({
  name = "export",
  excel = "excel",
  columns: initialColumns,
  api = `${import.meta.env.VITE_API_URL}/admin/user-manage/contacts-list`,
  title = "导出通讯录",
  fileName = "通讯录",
  buttonText = "导出",
  form,
}) {
  const [messageApi, contextHolder] = message.useMessage();
  const { handleExportAll } = useExportExcle();
  const columns = initialColumns.filter((e) => {
    switch (typeof e.edit) {
      case "undefined":
        return false;
      case "string":
        return e.edit === name;
      case "object":
        return e.edit.includes(name);
    }
  });

  const exportFormat = {};

  const header = initialColumns.reduce((total, e) => {
    if (e.edit && JSON.stringify(e.edit).includes(excel)) {
      const key = e.dataIndex || e.name;
      e.exportFormat && Object.assign(exportFormat, { [key]: e.exportFormat });
      return { ...total, [key]: e.label || e.title };
    } else {
      return total;
    }
  }, {});

  function onFinish(values) {
    return new Promise((resolve) => {
      const myWorker = new Worker(workerScript);

      // 接收消息
      myWorker.onmessage = (event) => {
        const { status, value } = event.data;

        if (status === "end") {
          onHandle(value);
          resolve();
          return;
        }
      };

      const searchFormParams = form.getFieldsValue();

      myWorker.postMessage({
        start: true,
        token: getUserInfoSync().token,
        url: api,
        params: {
          ...searchFormParams,
          page: 1,
          count: 5000000,
          ...values,
        },
      });
    });
  }

  const onHandle = (arr) => {
    if (!arr.length) {
      messageApi.warning("没有可导出的数据!");
      return;
    }

    // const header = {
    //   name: "名字",
    //   phone: "手机号",
    //   ip: "ip",
    //   ip_address: "ip所属地",
    //   create_time: "创建日期",
    // };

    const keys = Object.keys(header);

    const dataSource = arr.map((e) => {
      return keys.reduce(
        (total, key) => ({
          ...total,
          [key]: !Object.hasOwn(exportFormat, key)
            ? e[key]
            : exportFormat[key](key, e),
        }),
        {}
      );
    });

    handleExportAll(header, dataSource, fileName);
  };

  return (
    <>
      {contextHolder}
      <Popover
        placement="bottomRight"
        content={
          <div style={{ maxWidth: "500px" }}>
            <EditForm
              layout="vertical"
              gridOptions={{ xs: 24, sm: 24, xl: 24, xxl: 24 }}
              columns={columns}
              onFinish={onFinish}
              okText="确认导出"
            />
          </div>
        }
        title={title}
        trigger="click"
      >
        <Button type="primary">{buttonText}</Button>
      </Popover>
    </>
  );
}
