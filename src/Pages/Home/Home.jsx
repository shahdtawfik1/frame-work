import { faStar } from "@fortawesome/free-solid-svg-icons";
import Footer from "../../Components/Footer/Footer";
import Navbar from "../../Components/Navbar/Navbar";
import Repeated from "../../Components/Repeated-section/Repeated";
import HomeImg from "../../assets/avataaars.svg"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageTitle from "../../Components/PageTitle/PageTitle";


export default function Home() {
  return (
    <>
    <PageTitle title="Home"/>
        <Navbar/>
        <div className="flex justify-center items-center flex-col gap-3 h-full py-15 mt-25 bg-[#1abc9c] text-white">
            <img src={HomeImg} className="w-65" alt="imgHome" />
            <h2 className="uppercase text-[40px] font-bold mt-5">start Framework</h2>
            <div className="flex justify-center items-center gap-4">
                <p className="w-25 h-1 bg-white "></p>
                <FontAwesomeIcon icon={faStar} />
                <p className="w-25 h-1 bg-white "></p>
            </div>
            <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
        <Repeated/>
        <Footer/>
    </>
)
}
