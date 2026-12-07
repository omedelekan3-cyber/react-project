import product from "../product.js";

const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
});

function Price() {
    return <p className="product-price mb-0">{currencyFormatter.format(product.price)}</p>;
}

export default Price;
