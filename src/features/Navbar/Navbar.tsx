import {
  DashboardOutlined,
  UserOutlined,
  DollarCircleOutlined,
  LineChartOutlined,
  FileOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { change } from "./NavbarSlice";
import type { RootState } from "../../store/store";

export default function Navbar() {
  const listNav: string[] = [
    "bang dieu khien",
    "tai khoan",
    "tai san",
    " thong ke",
    "tai lieu",
    "thu gon",
  ];
  const check = useSelector((state: RootState) => state.navbar.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>Bai 5</h2>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <p>
            <DashboardOutlined />
          </p>
          <p>
            <UserOutlined />
          </p>
          <p>
            <DollarCircleOutlined />
          </p>
          <p>
            <LineChartOutlined />
          </p>
          <p>
            <FileOutlined />
          </p>
          <p>
            {check && (
              <LeftOutlined
                onClick={() => {
                  dispatch(change());
                }}
              />
            )}
            {!check && (
              <RightOutlined
                onClick={() => {
                  dispatch(change());
                }}
              />
            )}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {check &&
            listNav.map((e, index) => {
              return <p key={index}>{e}</p>;
            })}
        </div>
      </div>
    </div>
  );
}
