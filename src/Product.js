import { useParams } from "react-router-dom";

import { Card } from "antd";

const Product = () => {
  let p = useParams();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      <Card
        title="Product Details"
        style={{
          width: 400,
        }}
      >
        <h2>Product ID : {p.id}</h2>

        <h2>Price : {p.price}</h2>

        <h2>Quantity : {p.qty}</h2>
      </Card>
    </div>
  );
};

export default Product;
