import { Link } from "react-router-dom";
import { Product } from "../../types";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </Link>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p className={styles.category}>{product.category}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <div className={styles.rating}>
          ⭐ {product.rating.rate} ({product.rating.count} отзывов)
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
