import { Link, useNavigate } from "react-router-dom";
import { Button, Result } from "antd";
import { useSelector, useDispatch } from "react-redux";

const BackBtn = () => (
  <Link to="/" replace={true}>
    <Button type="primary">返回首页</Button>
  </Link>
);

export default function () {
  // const dispatch = useDispatch();
  const token = useSelector((state) => state.userInfo.token);
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (!token) {
  //     navigate("/login");
  //   }
  // }, [token]);

  return (
    <Result
      status="404"
      title="404"
      subTitle="Sorry, the page you visited does not exist."
      extra={<BackBtn />}
    />
  );
}
