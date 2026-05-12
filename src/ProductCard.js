import { Link } from "react-router-dom";

import { Card, Button } from "antd";

const { Meta } = Card;

const ProductCard = ({ item }) => {
  return (
    <Card
      hoverable
      style={{
        width: 300,
      }}
    >
      <Meta
        title={`Product ${item.code}`}
        description={
          <>
            <h3>Price : {item.price}</h3>

            <h3>Quantity : {item.qty}</h3>
          </>
        }
      />

      <br />

      <Link to={`/product/${item.code}/${item.price}/${item.qty}`}>
        <Button type="primary">View Details</Button>
      </Link>
    </Card>
  );
};

export default ProductCard;
