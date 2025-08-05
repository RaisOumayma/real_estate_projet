import ServicePageOne from "./components/pages/ServicePageOne";
import ServicePageTwo from "./components/pages/ServicePageTwo";
import ContactPage from "./components/pages/ContactPage";
import Floating from "./components/pages/Floating";
import AllForSale from "./components/pages/AllForSale";
import AllForLease from "./components/pages/AllForLease";
import AllRes from "./components/pages/AllRes";
import AllCom from "./components/pages/AllCom";
import ViewProperty from "./components/pages/ViewProperty";

function App() {
  return (
    <div className="container text-center max-w-full">
      {/* <ServicePageOne /> */}
      {/* <ServicePageTwo /> */}
      {/* <ContactPage /> */}
      {/* <AllForSale />   */}
      {/* <AllForLease />   */}
      {/* <AllRes/> */}
      {/* <AllCom/> */}
      <ViewProperty/>
      <Floating />
    </div>
  );
}

export default App;
