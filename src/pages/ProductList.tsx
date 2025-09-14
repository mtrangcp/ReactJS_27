import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const listData: Product[] = [
  {
    id: 1,
    name: "Laptop DELL XPS 13",
    price: 35000000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero libero repellat assumenda fugit atque, at dolorem veniam nostrum, eveniet odit minima nisi beatae aspernatur, inventore sed. Ut expedita dicta sed.",
  },
  {
    id: 2,
    name: "Iphone 14 Pro",
    price: 30000000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero libero repellat assumenda fugit atque, at dolorem veniam nostrum, eveniet odit minima nisi beatae aspernatur, inventore sed. Ut expedita dicta sed.",
  },
  {
    id: 3,
    name: "Sam sung Galaxy S22",
    price: 25000000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero libero repellat assumenda fugit atque, at dolorem veniam nostrum, eveniet odit minima nisi beatae aspernatur, inventore sed. Ut expedita dicta sed.",
  },
  {
    id: 4,
    name: "Tai nghe Sony WH-1000XM4",
    price: 7000000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero libero repellat assumenda fugit atque, at dolorem veniam nostrum, eveniet odit minima nisi beatae aspernatur, inventore sed. Ut expedita dicta sed.",
  },
  {
    id: 5,
    name: "Apple Watch Searies 8",
    price: 12000000,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero libero repellat assumenda fugit atque, at dolorem veniam nostrum, eveniet odit minima nisi beatae aspernatur, inventore sed. Ut expedita dicta sed.",
  },
];

export default function ProductListPage() {
  return (
    <>
      <header>
        <h2>TRANG DANH SACH SAN PHAM</h2>
        <p>Danh sach san pham</p>
      </header>

      <div className="main">
        <h3>Danh sach san pham</h3>
        <div className="list-data">
          {listData.map((el) => {
            return (
              <div className="item-pro">
                <h4>{el.name}</h4>
                <p>{el.price}</p>
                <Link to={`/product/${el.id}`}>Xem chi tiet</Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
