import { useApi } from "../../hooks/useApi";
import { productsApi } from "../../api/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

const HomePage = () => {
  const {
    data: products,
    isLoading,
    error,
  } = useApi({
    fetchFn: () => productsApi.getAll({ limit: 4 }),
  });

  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useApi({
    fetchFn: productsApi.getCategories,
  });

  if (isLoading || categoriesLoading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;
  if (categoriesError) return <ErrorMessage error={categoriesError} />;

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <h1>Добро пожаловать в FakeStore</h1>
        <p>Лучшие товары по выгодным ценам</p>
        <Link to="/catalog" className={styles.cta}>
          Перейти в каталог
        </Link>
      </section>

      <section>
        <h2>Популярные товары</h2>
        <div className={styles.grid}>
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section>
        <h2>Категории</h2>
        <div className={styles.categories}>
          {categories?.map((cat) => (
            <Link
              key={cat}
              to={`/catalog?category=${encodeURIComponent(cat)}`}
              className={styles.categoryBadge}
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
