import Navbar from "../contact/Navbar";
import Footer from "../contact/Footer"
import PropertyDetail from "../detail/PropertyDetail";

const ViewProperty = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">
      <Navbar />
        <PropertyDetail/>
      <Footer />
    </div>
  )
}

export default ViewProperty
