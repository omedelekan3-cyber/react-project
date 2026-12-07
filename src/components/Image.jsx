import product from "../product.js";

function Image() {
    return <img className="product-image" src={product.image} alt={product.name} />;
}

export default Image;
