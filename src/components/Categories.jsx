export const Categories = ({ categories, changeCategory }) => {
  return (
    <div className="btn-container">
      {categories.map((category) => {
        return (
          <button
            type="button"
            className="btn"
            key={category}
            onClick={() => changeCategory(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
