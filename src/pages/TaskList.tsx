import { Link } from "react-router-dom";

interface IDataTask {
  id: number;
  title: string;
  description: string;
}

const tasks: IDataTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routes và useNavigate",
  },
  {
    id: 2,
    title: "Ôn lại Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên GitHub và nộp link",
  },
];

export default function TaskList() {
  return (
    <div className="ex3">
      <h2>Danh sach cong viec</h2>
      <div className="list-b3">
        {tasks.map((el) => {
          return (
            <div className="item-b3">
              <h4>{el.title}</h4>
              <p>{el.description}</p>
              <Link to={`/task/${el.id}`}>Xem chi tiet</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
