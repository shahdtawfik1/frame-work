import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../../Components/Navbar/Navbar";
import Repeated from "../../Components/Repeated-section/Repeated";
import Footer from "../../Components/Footer/Footer";
import { useFormik } from "formik";
import * as yup from "yup"
import PageTitle from "../../Components/PageTitle/PageTitle";

const regexPassword = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
const age_regex=/^\S[0-9]{0,3}$/;

function submitFunc(values) {
    console.log(values);
    console.log("Signed In");
}

const schema= yup.object({
    name: yup.string().required("name is required").min(3,"Minimum name from 3 digit").max(20,"maximum name from 3 digit"),
    age:yup.string().required("age is required").matches(age_regex,"enter ur age correctly"),
    email: yup.string().required("email is required").email("Write a valid email"),
    password: yup.string().required("password is required").matches(regexPassword,"Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
})
export default function Contact() {
    let formik=useFormik({
        initialValues:{name:"",age:"",email:"",password:""},
         validationSchema:schema,
         onSubmit:submitFunc,
        })
  return (
    <>
        <PageTitle title="Contact"/>
        <Navbar/>
        <div className="flex justify-center items-center flex-col gap-4 h-full mt-25 pt-5 pb-10 bg-white text-white relative">
            <h2 className="uppercase text-[40px] font-bold mt-5 text-gray-700">contact component</h2>
            <div className="flex justify-center items-center text-gray-700  gap-4">
                <p className="w-25 h-1 bg-gray-700 "></p>
                <FontAwesomeIcon icon={faStar} />
                <p className="w-25 h-1 bg-gray-700 "></p>
            </div>
            <form className="flex flex-col gap-7 mt-15 md:w-180 w-100 text-black" onSubmit={formik.handleSubmit}>
                {formik.touched.name? <p className=" -mb-8 text-blue-600">UserName:</p>:""}
                <input type="text" className="px-2 py-4  outline-0 border-b rounded-md border-gray-600/30 " placeholder="userName" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} name="name"/>
                {formik.touched.age? <p className=" -mb-8 text-blue-600">age:</p>:""}
                <input type="text" className="px-2 py-4  outline-0 border-b rounded-md border-gray-600/30" placeholder="userAge" value={formik.values.age} onChange={formik.handleChange} onBlur={formik.handleBlur} name="age"/>
                {formik.touched.email? <p className=" -mb-8 text-blue-600">Email:</p>:""}
                <input type="email" className="px-2 py-4  outline-0 border-b rounded-md border-gray-600/30" placeholder="userEmail" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} name="email"/>
                {formik.touched.password? <p className=" -mb-8 text-blue-600">Password:</p>:""}
                <input type="password" className="px-2 py-4  outline-0 border-b rounded-md border-gray-600/30" placeholder="userPassword" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} name="password"/>
                <button type="submit" className=" w-35 text-white rounded-md cursor-pointer bg-[#1abc9c] py-2">Send Message</button>
            </form>
        </div>
        <Repeated/>
        <Footer/>    
    </>
)
}
