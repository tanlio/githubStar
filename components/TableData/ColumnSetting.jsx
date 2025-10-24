import { useEffect, useMemo, useState } from "react";
import { Checkbox, Row, Col, Popover, Tooltip } from "antd";
import { HolderOutlined, SettingOutlined } from "@ant-design/icons";

export default function ColumnSetting(props) {
  const freezeColumns = useMemo(() => props.columns, [props.columns]);

  const [plainOptions, setPlainOptions] = useState([]);

  // 列表项
  const [checkedList, setCheckedList] = useState([]);
  const [indeterminate, setIndeterminate] = useState(false);
  const [checkAll, setCheckAll] = useState(true);

  const onCheckChange = (list) => {
    setCheckedList(list);
    setIndeterminate(!!list.length && list.length < plainOptions.length);
    setCheckAll(list.length === plainOptions.length);
    props.setColumns(
      freezeColumns.filter((e) => list.includes(e.dataIndex || e.key))
    );
  };

  const onCheckAllChange = (e) => {
    const { checked } = e.target;
    setCheckedList(checked ? plainOptions : []);
    setIndeterminate(false);
    setCheckAll(checked);
    props.setColumns(checked ? freezeColumns : []);
  };

  useEffect(() => {
    const arr = freezeColumns.map((e) => e.dataIndex || e.key);
    setPlainOptions(arr);
    setCheckedList(arr);
  }, [freezeColumns]);

  return (
    <Tooltip title="列设置">
      <Popover
        content={
          <>
            <div
              style={{
                display: "flex",
                marginBottom: "10px",
                paddingBottom: "7px",
                borderBottom: "1px solid #f0f0f0",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Checkbox
                indeterminate={indeterminate}
                onChange={onCheckAllChange}
                checked={checkAll}
              >
                列展示
              </Checkbox>
            </div>
            <Checkbox.Group
              defaultValue={plainOptions}
              onChange={onCheckChange}
              value={checkedList}
              style={{ width: "200px" }}
            >
              <Row className="m-group-list">
                {freezeColumns.map((e, index) => (
                  <Col span={24} key={index} style={{ padding: "3px 0" }}>
                    <HolderOutlined
                      style={{ marginRight: "10px", color: "#c1c1c1" }}
                    />
                    <Checkbox value={e.dataIndex || e.key}>{e.title}</Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          </>
        }
        trigger="click"
        placement="bottomLeft"
      >
        <SettingOutlined
          color="red"
          style={{
            padding: "0 10px 0 26px",
            fontSize: "16px",
            cursor: "pointer",
          }}
          className="m-setting-icon"
        />
      </Popover>
    </Tooltip>
  );
}
