const filterProducts = (products, filters) => {
  
  const result = [];

  
  for (const product of products) {
    let fitsAllFilters = true;

    if (filters.maxPrice !== undefined) {
      fitsAllFilters = fitsAllFilters && (product.price <= filters.maxPrice);
    }


    if (filters.category !== undefined) {
      fitsAllFilters = fitsAllFilters && (product.category === filters.category);
    }

    if (fitsAllFilters) {
      result.push(product);
    }
  }

  return result;
};
const products = [
  { name: "Ноутбук", price: 50000, category: "электроника" },
  { name: "Стул", price: 5000, category: "мебель" },
  { name: "Кофеварка", price: 15000, category: "электроника" }
];

const filters = { maxPrice: 20000, category: "электроника" };

console.log(filterProducts(products, filters));

