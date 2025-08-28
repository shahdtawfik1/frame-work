import img3Portolio from "../../assets/port3.png";
export default function Modal({openImage,toggleModal,nextImage,id}) {
  return (
    <>
        <div onClick={toggleModal}  className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
            <div className="content w1/2 h-1/2" onClick={(e)=>{
                e.stopPropagation()
                nextImage(id)
                }}>
                <img src={openImage} className="w-full h-full rounded-lg" alt="" />
            </div>
        </div>
    </>
)
}
