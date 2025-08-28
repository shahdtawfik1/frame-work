import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../../Components/Navbar/Navbar";
import Repeated from "../../Components/Repeated-section/Repeated";
import Footer from "../../Components/Footer/Footer";
import PageTitle from "../../Components/PageTitle/PageTitle";

export default function About() {
  return (
    <>
        <PageTitle title="About"/>
        <Navbar/>
        <div className="flex justify-center items-center flex-col gap-4 h-full py-45 mt-25 bg-[#1abc9c] text-white">
            <h2 className="uppercase text-[40px] font-bold mt-5">about component</h2>
            <div className="flex justify-center items-center gap-4">
                <p className="w-25 h-1 bg-white "></p>
                <FontAwesomeIcon icon={faStar} />
                <p className="w-25 h-1 bg-white "></p>
            </div>
            <div className="flex md:container flex-col md:flex-row px-20 gap-5">
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
        </div>
        <Repeated/>
        <Footer/>      
    </>
)
}
