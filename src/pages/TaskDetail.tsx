import { useNavigate, useParams } from "react-router-dom";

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

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const task = tasks.find((el) => el.id === parseInt(id!));

  return (
    <div className="ex3">
      {task ? (
        <div className="item-b3">
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <p className="link" onClick={() => navigate("/task")}>
            Quay lai
          </p>
        </div>
      ) : (
        <div className="item-b3">
          <h4>Khong tim thay task</h4>
        </div>
      )}
    </div>
  );
}
