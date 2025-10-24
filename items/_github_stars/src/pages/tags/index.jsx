import TableData from "@components/TableData";
import EditModal from "@components/EditModal";
import table from "./table";
import { searchApi, addApi } from "./api";

export default function () {
  return (
    <TableData
      api={searchApi}
      columns={table}
      header={({ columns }) => (
        <EditModal
          name="edit"
          buttonText="新增"
          buttonType="primary"
          buttonSize="default"
          title="新增"
          api={addApi}
          columns={columns}
        />
      )}
    />
  );
}
