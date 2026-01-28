import { useState } from "react";
import Title from "./components/Title";
import data from "./data";
import Menu from "./components/Menu";
import { Categories } from "./components/Categories";

const CategoryList = ["all", ...new Set(data.map((item) => item.category))];

const App = () => {
  const [menu, setMenu] = useState(data);
  const [categories, setCategories] = useState(CategoryList);

  return (
    <main>
      <section className="menu">
        <Title />
      </section>
      <Categories categories={categories}/>
      <Menu menu={menu} />
    </main>
  );
};
export default App;
