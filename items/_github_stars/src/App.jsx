import NestedRoutes from "@components/NestedRoutes";
import "./assets/app.css";

// import { useSelector, useDispatch } from "react-redux";
// import { updateUserInfo } from "@slice/userInfo";
// import {
//   startLoadingTable,
//   continueLoadingTable,
//   stopLoadingTable,
// } from "@slice/tableStatus";

const App = () => {
  // const nickname = useSelector((state) => state.userInfo.nickname);
  // const tableStatus = useSelector((state) => state.tableStatus.value);
  // const dispatch = useDispatch();
  return <NestedRoutes />;
};

export default App;
