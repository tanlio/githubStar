import EditSwitch from "@components/EditSwitch";
import { accountStatus } from "@item/status";

export const AccountStatus = ({
  api,
  title = "账号状态",
  dataIndex = "account_status",
  name = "status",
} = {}) => {
  return {
    title,
    dataIndex,
    search: true,
    component: "Select",
    label: "账号状态",
    options: accountStatus,
    render: (value, { uid }) => {
      return (
        <EditSwitch api={api} value={value} params={{ uid }} name={name} />
      );
    },
  };
};
