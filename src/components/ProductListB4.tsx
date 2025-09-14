import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

interface IProducts {
  id: number;
  name: string;
  price: number;
  description: string;
}

const products: IProducts[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 29990000,
    description: "Điện thoại cao cấp với chip A17 Pro và camera tiên tiến.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 26990000,
    description: "Smartphone flagship của Samsung với camera 200MP.",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    price: 28990000,
    description: "Laptop mỏng nhẹ với chip Apple M2 hiệu năng mạnh mẽ.",
  },
  {
    id: 4,
    name: "Dell XPS 13",
    price: 25990000,
    description: "Laptop siêu mỏng với màn hình InfinityEdge sắc nét.",
  },
  {
    id: 5,
    name: "iPad Pro 12.9",
    price: 31990000,
    description: "Máy tính bảng cao cấp với màn hình Liquid Retina XDR.",
  },
];

export default function ProductListB4() {
  const formatCurrencyVND = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState<string>(initialSearch);

  const handlChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleClick = () => {
    navigate(`?search=${search}`);
  };

  return (
    <>
      <header className="ex4">
        <input
          type="text"
          placeholder="Search"
          onChange={handlChangeInput}
          value={search}
        />
        <button onClick={handleClick}>Search</button>
      </header>

      <div className="list-product">
        {products.map((el) => {
          return (
            <div className="item" key={el.id}>
              <h3>{el.id}</h3>
              <h4>{el.name}</h4>
              <p>{formatCurrencyVND(el.price)}</p>
              <p>{el.description}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
