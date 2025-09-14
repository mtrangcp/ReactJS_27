import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <div className="navbar-b6">
      <span>
        <NavLink
          to={"/bai6/home"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
      </span>
      <span>
        <NavLink
          to={"/bai6/product"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Product
        </NavLink>
      </span>
      <span>
        <NavLink
          to={"/bai6/detail"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Detail
        </NavLink>
      </span>
    </div>
  );
}
