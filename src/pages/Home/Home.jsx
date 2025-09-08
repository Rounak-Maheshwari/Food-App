import AppDownload from "../../components/AppDownload/AppDownload";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import "./Home.css";

function Home() {
  return (
    <>
      <Header />
      <Menu />
      <FoodDisplay />
      <AppDownload />
    </>
  );
}

export default Home;
