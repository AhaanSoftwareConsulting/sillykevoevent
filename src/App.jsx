import "./App.css";
import Footer from "./components/layouts/Footer";
import Header from "./components/layouts/Header";
import AllRoutes from "./components/routes/AllRoutes";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
    <ScrollToTop/>
    <Header/>
      <AllRoutes />
      <Footer/>
    </>
  );
}

export default App;
