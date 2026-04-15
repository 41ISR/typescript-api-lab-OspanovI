// src/pages/CatalogPage/CatalogPage.tsx
import { useSearchParams, Link } from "react-router-dom";
import { useApi } from "../../hooks/useApi";
import { productsApi } from "../../api/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import styles from "./CatalogPage.module.css";
import { useState, useEffect } from "react";

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam,
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");


  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);


  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useApi({
    fetchFn: (signal) => productsApi.getCategories(signal),
    dependencies: [],
  });


  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
  } = useApi({
    fetchFn: (signal) =>
      selectedCategory
        ? productsApi.getByCategory(selectedCategory, signal)
        : productsApi.getAll(undefined, signal),
    dependencies: [selectedCategory],
  });


  const sortedProducts = products
    ? [...products].sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price,
      )
    : null;

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  if (productsLoading || categoriesLoading) return <Loader />;
  if (productsError) return <ErrorMessage error={productsError} />;
  if (categoriesError) return <ErrorMessage error={categoriesError} />;

  return (
    <div className={styles.catalog}>
      <h1>
        {selectedCategory ? `Категория: ${selectedCategory}` : "Все товары"}
      </h1>

      {/* Панель фильтров и сортировки */}
      <div className={styles.controls}>
        <div className={styles.categories}>
          <button
            className={`${styles.categoryBtn} ${!selectedCategory ? styles.active : ""}`}
            onClick={() => handleCategoryChange(null)}
          >
            Все
          </button>
          {categories?.map((cat) => (
            <button
              key={cat}
              className={`${styles.categoryBtn} ${selectedCategory === cat ? styles.active : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.sort}>
          <label>Сортировка по цене:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          >
            <option value="asc">По возрастанию</option>
            <option value="desc">По убыванию</option>
          </select>
        </div>
      </div>

      {/* Сетка товаров */}
      {sortedProducts && sortedProducts.length > 0 ? (
        <div className={styles.grid}>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Товары не найдены</p>
      )}
    </div>
  );
};

export default CatalogPage;
