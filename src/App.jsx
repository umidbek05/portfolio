// components
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

//pages
import Home from "./components/pages/home/Home";

const App = () => {
  return (
    <div className="App">
      <Header />
      <Home />
      <Footer />
    </div>
  );
};

export default App;
