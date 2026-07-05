export const filterData = (
  data,
  searchQuery,
  activeCategory,
  searchFields = ["name"],
) => {
  return data.filter((item) => {
    const matchesSearch = searchFields.some((field) => {
      const fieldValue = item[field] || "";
      return fieldValue.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const itemCategory = item.category || "";
    const matchesCategory =
      activeCategory === "Toate" ||
      itemCategory.toLowerCase() === activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });
};
