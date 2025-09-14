import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  email: string;
  password: string;
}

export default function Login() {
  const navigate = useNavigate();

  const KEY = "listUser";
  const data: User[] = JSON.parse(localStorage.getItem(KEY) || "[]");
  const [error, setError] = useState<string>("");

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

    if (!user.email || !user.password) {
      setError("Dữ liệu không được trống");
      return;
    } else {
      setError("");
    }

    const result = data.find(
      (el) => el.email === user.email && el.password === user.password
    );

    if (result) {
      setError("Đăng nhập thành công");
      navigate("/");
    } else {
      setError("Đăng nhập thất bại");
    }
  };

  return (
    <div className="register">
      <h2>Login Account</h2>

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

        {error && <p className="error">{error}</p>}

        <button type="submit">Login an account</button>
      </form>

      <p>
        Don't have an account?{" "}
        <span
          onClick={() => {
            navigate("/register");
          }}
        >
          Register here
        </span>
      </p>
    </div>
  );
}
