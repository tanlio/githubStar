import { Badge } from "antd";
import { sysRole } from "@item/status";

export const SysRole = ({
  nameKey = "sys_nickname",
  roleKey = "sys_role",
  edit = "",
} = {}) => {
  return {
    title: (
      <>
        <p>后台昵称-(角色)</p>
      </>
    ),
    dataIndex: nameKey,
    edit,
    component: "Select",
    render: (value, record) => {
      const sys_role = record[roleKey];
      const { label } = sysRole.find((e) => +e.value === +sys_role) ?? {};
      return (
        <p style={{ whiteSpace: "nowrap" }}>
          <span style={{ marginRight: "10px" }}>{value}</span>
          <Badge status="success" text={label} />
        </p>
      );
    },
    options: sysRole,
  };
};
