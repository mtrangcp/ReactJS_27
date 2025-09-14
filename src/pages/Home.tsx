import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="nav-bar">
        <span>
          <Link to={"/"} className="nav-link">
            Home
          </Link>
        </span>
        <span>
          <Link to={"/about"} className="nav-link">
            About
          </Link>
        </span>
        <span>
          <Link to={"/contact"} className="nav-link">
            Contact
          </Link>
        </span>
      </div>

      <main>
        <h2>Chao mung den voi ung dung gioi thieu ban than</h2>
        <p>
          Day la ung dung giup ban hieu them ve ban than. Hay kham pha nhung
          trang khac de biet tham chi tiet
        </p>
      </main>
    </>
  );
}
