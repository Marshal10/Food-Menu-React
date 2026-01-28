import { useState } from "react";
import Title from "./components/Title";
import data from "./data";
import Menu from "./components/Menu";

const App = () => {
  const [menu, setMenu] = useState(data);

  return (
    <main>
      <Title />
      <Menu menu={menu} />
    </main>
  );
};
export default App;
