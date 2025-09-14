import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  email: string;
  password: string;
}

export default function Register() {
  const KEY = "listUser";
  const data = JSON.parse(localStorage.getItem(KEY) || "[]");

  const [listData, setListData] = useState<User[]>(data);

  const navigate = useNavigate();

  const [error, setError] = useState<string>("");
  const [cfPass, setCfPass] = useState<string>("");
  const [user, setUser] = useState<User>({ id: 0, email: "", password: "" });

  const handleChangInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSunmit = (e: FormEvent) => {
    e.preventDefault();

    if (!user.email || !user.password || !cfPass) {
      setError("Dữ liệu không được trống");
      return;
    } else if (user.password !== cfPass) {
      setError("Xác nhận mật khẩu không đúng");
      return;
    } else {
      setError("");
    }

    const newUser: User = {
      id: listData.length > 0 ? listData[listData.length - 1].id + 1 : 1,
      email: user.email,
      password: user.password,
    };

    const newList: User[] = [...listData, newUser];
    setListData(newList);
    localStorage.setItem(KEY, JSON.stringify(newList));

    setCfPass("");
    setUser({ id: 0, email: "", password: "" });

    navigate("/login");
  };

  return (
    <div className="register">
      <h2>Create Account</h2>

      <form onSubmit={handleSunmit}>
        <div className="field">
          <label>Your email</label>
          <input
            type="email"
            placeholder="name@company.com"
            name="email"
            value={user.email}
            onChange={handleChangInput}
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="******"
            name="password"
            value={user.password}
            onChange={handleChangInput}
          />
        </div>

        <div className="field">
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="******"
            value={cfPass}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setCfPass(e.target.value)
            }
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Create an account</button>
      </form>

      <p>
        Already have an account?{" "}
        <span
          onClick={() => {
            navigate("/login");
          }}
        >
          Login here
        </span>
      </p>
    </div>
  );
}
