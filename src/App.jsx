import AnnouncementBar from "./components/layout/AnnouncementBar";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AppRoutes from "./router/AppRoutes";

function App() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
}

export default App;