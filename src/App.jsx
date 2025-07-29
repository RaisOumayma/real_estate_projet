import ServicePageOne from "./components/pages/ServicePageOne";
import ServicePageTwo from "./components/pages/ServicePageTwo";
import ContactPage from "./components/pages/ContactPage";
import Floating from "./components/pages/Floating";

function App() {
  return (
    <div className="container text-center max-w-full">
      {/* <ServicePageOne /> */}
      <ServicePageTwo />
      {/* <ContactPage /> */}
      <Floating />
    </div>
  );
}

export default App;
