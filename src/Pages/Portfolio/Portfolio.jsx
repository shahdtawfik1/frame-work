import { faPlus, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../../Components/Navbar/Navbar";
import Repeated from "../../Components/Repeated-section/Repeated";
import Footer from "../../Components/Footer/Footer";
import img1Portolio from "../../assets/poert1.png";
import img2Portolio from "../../assets/port2.png";
import img3Portolio from "../../assets/port3.png";
import PageTitle from "../../Components/PageTitle/PageTitle";
import Card from "../../Components/Card/Card";
import { useState } from "react";
import Modal from "../../Components/Modal/Modal";
export default function Portfolio() {
    const [open,setOpen]=useState(false)
    const [active, setActive] = useState(null)
    function toggleModal(id){
        setOpen(!open)
        setActive(id)
    }
    function nextImage(id){
        const nextImage= id + 1
        if(nextImage==images.length) setActive(0)
        else setActive(nextImage)
    }
    const [images,setImages]=useState([ 
        {src:img1Portolio , id:0},
        {src:img2Portolio , id:1},
        {src:img3Portolio , id:2},
        {src:img1Portolio , id:3},
        {src:img2Portolio , id:4},
        {src:img3Portolio , id:5}
    ])

  return (
    <>
        {open&&<Modal id={active} nextImage={nextImage} toggleModal={toggleModal} openImage={images[active].src}/>}
        <PageTitle title="Portfolio"/>
        <Navbar/>
        <div className="flex justify-center items-center flex-col gap-4 h-full mt-25 pt-5 pb-10 bg-white text-white relative">
            <h2 className="uppercase text-[40px] font-bold mt-5 text-gray-700">portfolio component</h2>
            <div className="flex justify-center items-center text-gray-700  gap-4">
                <p className="w-25 h-1 bg-gray-700 "></p>
                <FontAwesomeIcon icon={faStar} />
                <p className="w-25 h-1 bg-gray-700 "></p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-12">
                {images.map((img)=>(
                    <Card id={img.id} key={img.id} src={img.src}  toggleModal={toggleModal}/>
                ))}
            </div>            
        </div>
        <Repeated/>
        <Footer/>              
    </>
)
}
