import { useParams, Link } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
import { productsApi } from "../../api/products";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import styles from "./ProductPage.module.css";

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: product, isLoading, error } = useApi({
    fetchFn: () => productsApi.getById(id!),
    dependencies: [id],
  });

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;
  if (!product) return <p>Товар не найден</p>;

  return (
    <div className={styles.product}>
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </div>
      <div className={styles.details}>
        <h1>{product.title}</h1>
        <p className={styles.category}>{product.category}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <div className={styles.rating}>
          ⭐ {product.rating.rate} / 5 ({product.rating.count} отзывов)
        </div>
        <p className={styles.description}>{product.description}</p>
        <Link to="/catalog" className={styles.backLink}>
          ← Назад к каталогу
        </Link>
      </div>
    </div>
  );
};

export default ProductPage;
