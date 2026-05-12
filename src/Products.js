import ProductCard from "./ProductCard";

const Products = () => {
  let items = [
    { code: 101, price: 200, qty: 20 },

    { code: 102, price: 100, qty: 10 },

    { code: 103, price: 900, qty: 90 },

    { code: 104, price: 200, qty: 20 },
  ];

  return (
    <div
      style={{
        display: "flex",

        gap: "20px",

        flexWrap: "wrap",

        justifyContent: "center",

        marginTop: "40px",
      }}
    >
      {items.map((i) => (
        <ProductCard key={i.code} item={i} />
      ))}
    </div>
  );
};

export default Products;
