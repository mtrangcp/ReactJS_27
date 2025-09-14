import { useNavigate, useParams } from "react-router-dom";

interface Post {
  id: number;
  title: string;
  content: string;
}

const listData: Post[] = [
  {
    id: 1,
    title: "Bat dau voi React",
    content:
      "Gioi thieu ve React va cach khoi tao du an Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.",
  },
  {
    id: 2,
    title: "Su dung Tailwind CSS",
    content:
      "Tailwind giup ban viet CSS nhanh va tien loi Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.",
  },
  {
    id: 3,
    title: "Gioi thieu ve React Router",
    content:
      "Dieu huong trong React vs React Router DOM Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.",
  },
  {
    id: 4,
    title: "Quan ly state voi Redux",
    content:
      "Redux giups quan ly state tap trung Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.",
  },
  {
    id: 5,
    title: "Hooks trong React",
    content:
      "useState, useEffect va cac Hook pho bien Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.Lorem ipsum dolor sit amet consectetur adipisicing elit. In, adipisci animi asperiores sit facere soluta sequi minus saepe laboriosam repudiandae aut, distinctio porro obcaecati. Quibusdam beatae architecto placeat magnam exercitationem.",
  },
];

export default function PostDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);

  const item = listData.find((el) => el.id === parseInt(id!));

  return (
    <div className="list-posts">
      {item ? (
        <div className="item-post-detail" key={item.id}>
          <p className="p-t">{item.title}</p>
          <p className="p-c-detail">{item.content}</p>
          <p className="link-back" onClick={() => navigate("/blog/posts")}>
            Quay lai
          </p>
        </div>
      ) : (
        <div>Khong tim thay bai viet </div>
      )}
    </div>
  );
}
