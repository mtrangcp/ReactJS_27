import { Outlet, useNavigate } from "react-router-dom";
import sdkcn from "../assets/react.svg";

export default function BlogLayout() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/blog/posts`);
  };

  return (
    <div className="my-blog">
      <div className="nav-bar">
        <div className="nav-top">
          <div className="title">
            <img src={sdkcn} alt="img" />
            <h3>My Blog</h3>
          </div>

          <div className="nav-posts" onClick={handleClick}>
            Posts
          </div>
        </div>

        <div className="nav-bottom">&#169; 2025 My Blog</div>
      </div>

      <div className="main-b5">
        <h3>Danh sách bài viết</h3>
        <Outlet />
      </div>
    </div>
  );
}
