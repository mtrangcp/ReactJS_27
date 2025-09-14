import { Link, useParams } from "react-router-dom";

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

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = listData.find((el) => el.id === parseInt(id!));

  return (
    <>
      {product ? (
        <div className="item-pro">
          <h4>{product.name}</h4>
          <p>{product.price}</p>
          <p>{product.description}</p>
          <Link to={"/product"}>Quay lai danh sach san pham</Link>
        </div>
      ) : (
        <div>Khong tim thay san pham co id : {id}</div>
      )}
    </>
  );
}
