import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";

export const useProductFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryValueFromURL = searchParams.get("category");

  console.log(categoryValueFromURL);

  const [activeCategory, setActiveCategory] = useState(() => {
    return categoryValueFromURL || "all";
  });

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    const currentCategoryFromURL = searchParams.get("category") || "all";

    if (activeCategory !== currentCategoryFromURL) {
      if (activeCategory === "all") {
        setSearchParams({}, { replace: true });
      } else {
        setSearchParams({ category: activeCategory }, { replace: true });
      }
    }

    // Method2
    // const currentCategoryInURL = searchParams.get("category");
    // if (activeCategory !== currentCategoryInURL) {
    //   const newParams = new URLSearchParams(searchParams);

    //   if (activeCategory === "all") {
    //     newParams.delete("category");
    //   } else {
    //     newParams.set("category", activeCategory);
    //   }
    //   setSearchParams(newParams, { replace: true });
    // }
  }, [activeCategory, setSearchParams]);

  let visibleProducts = products.filter((product) => {
    const matchCategory =
      activeCategory === "all" || activeCategory === product.category;

    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  console.log(visibleProducts);

  if (sort === "price-asc") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.rating - a.rating);
  }

  return {
    search,
    setSearch,
    sort,
    setSort,
    activeCategory,
    setActiveCategory,
    visibleProducts,
  };
};
