import { useState } from "react";
import { Switch } from "antd";

/**
 * @param {api} 接口路径
 * @param {text} 值
 * @param {params} 需要提交的附加参数
 * @param {key} 键名
 * @param {yes} 正常状态配置
 * @param {no} 禁用状态配置
 */
const EditSwitch = ({
  api: requestApi,
  value,
  params = {},
  dataIndex = "status",
  name = "",
  yes = { text: "正常", value: 1 },
  no = { text: "禁用", value: 2 },
}) => {
  const [checked, setChecked] = useState(value === yes.value ? true : false);
  const [loading, setLoading] = useState(false);

  const { text: yesText, value: yesValue } = yes;
  const { text: noText, value: noValue } = no;

  const keyName = name || dataIndex;

  async function onChange(val) {
    setLoading(true);
    const data = { ...params, [keyName]: val ? yesValue : noValue };
    try {
      await requestApi(data);
      setChecked(val);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Switch
      loading={loading}
      checked={checked}
      checkedChildren={yesText}
      unCheckedChildren={noText}
      onClick={onChange}
    />
  );
};

export default EditSwitch;
