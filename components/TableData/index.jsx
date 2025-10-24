import { useCallback, useEffect, useState } from "react";
import { Space, Table } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  startLoadingTable,
  continueLoadingTable,
  stopLoadingTable,
} from "@slice/tableStatus";
import EditForm from "../EditForm";
import ColumnSetting from "./ColumnSetting";

const pageParams = {
  page: 1,
  count: 10,
};

let query = {};

/**
 * 表格
 * @param api 接口
 * @event searchInterceptor 查询拦截器
 * @returns
 */
function TableData({
  api: requestApi,
  columns: columnsFunc,
  params: initialParams = {},
  title = "表格",
  header: Header,
  action: Action,
  initialSelectList = [],
  children,
  onFinished,
  searchInterceptor,
  search = false,
  numerals = true,
}) {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.userInfo);
  const [form, setForm] = useState({});

  // 手动触发查询
  const searchTrigger = (values) => {
    query = { ...query, ...values };
    dispatch(startLoadingTable());
  };

  // 监听查询表单提交
  async function onSearchFinish(values) {
    try {
      Object.assign(
        query,
        searchInterceptor ? await searchInterceptor(values) : values
      );
      dispatch(startLoadingTable());
    } catch (err) {}
  }

  //0-停止加载 1-初始化加载 2-保持当前状态加载
  const loading = useSelector((state) => state.tableStatus.value);

  // 表格数据
  const [tableData, setTableData] = useState([]);
  // 分页器
  const [pagination, setPagination] = useState(false);
  // 显示的表格列
  const [tableColumns, setTableColumns] = useState([]);
  // 固定的表格列
  const [freezeColumns, setFreezeColumns] = useState([]);
  // 搜索列
  const [searchColumns, setSearchColumns] = useState([]);

  function getIndex(index) {
    return numerals ? index + 1 : index;
  }

  function columnRender(arr, res, e) {
    setTableColumns(
      arr.map((obj) => {
        if (obj.dataIndex === e.dataIndex) {
          obj.options = res;
          if (e.asyncRender) {
            obj.render = (value, record) =>
              e.asyncRender(value, { ...record, options: res });
          }
        }
        return obj;
      })
    );
  }

  /**
   * 标准化表格列
   */
  function initTableColumns() {
    const collector = []; //异步表格项收集器

    const head = numerals
      ? [{ title: "序", dataIndex: "$index", width: 80 }]
      : [];

    const sc = []; // 搜索列

    const arr = [].concat(
      head,
      columnsFunc({
        searchTrigger, // 查询
        searchInterceptor, //拦截器
        userInfo
      }).filter((e, index) => {
        if (e.request || e.asyncRender) {
          collector.push({ index: getIndex(index), ...e });
        }
        e.search && sc.push(e);
        return !e.hide;
      })
    );

    search && setSearchColumns(sc);
    setTableColumns(arr);
    setFreezeColumns(arr.filter((e) => !e.hidden));

    collector.forEach((e) => {
      if (e.request) {
        e.request().then((res) => {
          columnRender(arr, res, e);
          // setTableColumns(
          //   arr.map((obj) => {
          //     if (obj.dataIndex === e.dataIndex) {
          //       obj.options = res;
          //       if (e.asyncRender) {
          //         obj.render = (value, record) =>
          //           e.asyncRender(value, { ...record, options: res });
          //       }
          //     }
          //     return obj;
          //   })
          // );
        });
        return;
      }

      if (e.asyncRender) {
        columnRender(arr, e.options || [], e);
        return;
      }
    });

    query = { ...pageParams, ...initialParams };
    dispatch(startLoadingTable());
  }

  /***
   * 批量操作
   * [selectList] 选中项
   */
  const [selectList, setSelectList] = useState(initialSelectList);

  // 显示批量操作modal
  const rowSelection = Action
    ? {
        type: "checkbox",
        onChange: (selectedRowKeys, selectedRows) => {
          setSelectList(selectedRows);
        },
        getCheckboxProps: (record) => ({
          // disabled: record.name === 'Disabled User',
          // Column configuration not to be checked
          // name: record.name,
        }),
      }
    : null;

  // 切换页码
  function onChange(arg) {
    let { current: page, pageSize: count } = arg;
    query = { ...query, page, count };
    dispatch(continueLoadingTable());
  }

  function onSetTable(data) {
    //当前页码序号基数
    const sortStart = (query.page - 1) * query.count + 1;
    const random = +new Date();
    //遍历添加序号
    setTableData(
      data.map((e, i) => {
        return {
          ...e,
          $index: sortStart + i,
          key: random + i,
        };
      })
    );
  }

  async function getData() {
    try {
      const { data } = await requestApi(query);
      onFinished && onFinished(data);
      if (Object.prototype.toString.call(data) === "[object Object]") {
        // 分页
        onSetTable(data.list || []);

        // 分页器
        setPagination({
          total: data.total_count,
          showTotal: (total, range) => {
            let [start, end] = range;
            return `第 ${start}-${end} 条/总共 ${total} 条`;
          },
          current: query.page,
          pageSize: query.count,
          showQuickJumper: true,
          showSizeChanger: true,
          pageSizeOptions: [10, 20, 50, 100],
          // onShowSizeChange: onShowSizeChange,
        });

        typeof children === "function" && children(data);
      } else {
        // 单页
        onSetTable(data || []);
      }
    } finally {
      dispatch(stopLoadingTable());
    }
  }

  // 初始化
  function init() {
    query.page = 1;
    getData();
  }

  // 批量操作
  const Actions = useCallback(() => {
    return Action ? (
      <Action selectList={selectList} columns={tableColumns} />
    ) : null;
  }, [selectList]);

  useEffect(() => {
    query = { ...query, ...initialParams };
    if (loading === 1) {
      init();
    } else if (loading === 2) {
      getData();
    }
    setSelectList([]);
  }, [loading]);

  useEffect(() => {
    initTableColumns();
  }, []);

  return (
    <>
      {search ? (
        <EditForm
          useForm={setForm}
          columns={searchColumns}
          onFinish={onSearchFinish}
        />
      ) : null}

      <div
        style={{
          padding: "15px",
          backgroundColor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontWeight: "600" }}>{title}</div>
        <Space>
          {/* 批量操作 */}
          <Actions form={form} />

          {/* 头部 */}
          {Header ? <Header columns={tableColumns} form={form} /> : null}

          {/* 列设置 */}
          <ColumnSetting columns={freezeColumns} setColumns={setTableColumns} />
        </Space>
      </div>

      <Table
        rowKey="key"
        bordered
        loading={!!loading}
        columns={tableColumns}
        dataSource={tableData}
        pagination={pagination}
        onChange={onChange}
        tableLayout="auto"
        scroll={{ x: "100%" }}
        size="middle"
        rowSelection={rowSelection}
      />
    </>
  );
}

export default TableData;
