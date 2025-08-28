import { faFacebook, faLinkedinIn, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Repeated() {
  return (
    <>
      <section className='bg-gray-700 py-22'>
        <div className= ' container flex text-center justify-between items-baseline text-white flex-col gap-10 md:flex-row '>
          <div className="w-full flex flex-col gap-3">
            <h3 className='text-2xl md:text-3xl font-medium'>LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="w-full">
            <h3 className='text-2xl md:text-3xl font-medium'>AROUND THE WEB</h3>
            <div className="flex gap-3 justify-center mt-2">
                <div className="border-1 border-gray-100 rounded-4xl size-10 flex justify-center items-center cursor-pointer"><FontAwesomeIcon icon={faFacebook}/></div>
                <div className="border-1 border-gray-100 rounded-4xl size-10 flex justify-center items-center cursor-pointer"><FontAwesomeIcon icon={faTwitter}/></div>
                <div className="border-1 border-gray-100 rounded-4xl size-10 flex justify-center items-center cursor-pointer"><FontAwesomeIcon icon={faLinkedinIn}/></div>
                <div className="border-1 border-gray-100 rounded-4xl size-10 flex justify-center items-center cursor-pointer"><FontAwesomeIcon icon={faGlobe}/></div>
            </div>
          </div>
          <div className="w-full flex flex-col gap-3">
            <h3 className='text-2xl md:text-3xl font-medium'>ABOUT FREELANCER</h3>
            <p className=''>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </section>
    </>
  )
}
