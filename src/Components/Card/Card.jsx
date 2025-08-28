import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Card({src , id, toggleModal}) {
  return (
    <>
         <div className="relative group cursor-pointer" onClick={()=>{
            toggleModal(id)
         }}>
            <img src={src} className="w-100 rounded-2xl" alt="img1" />
            <div className="layer absolute w-full h-full hover:bg-[#1abc9c]/80 top-0 rounded-2xl justify-center items-center flex opacity-0 group-hover:opacity-100 duration-500 transition-all "><FontAwesomeIcon icon={faPlus} className="text-8xl " /></div>
        </div>
    </>
  )
}
