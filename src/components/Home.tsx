import { Mail } from "lucide-react"
import photo from '../assets/moi.jpeg'
 const Home = () => {
   return (
     <div 
     className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10" id="Home">
        <div className="flex flex-col">
          <h1 className="text-5xl md:text-6xl font-bold
          text-center md:text-left mt-4 md:mt-0">
            Bonjour, <br />
            je suis <span className="text-error">
              Sylco_code
              </span>
          </h1>     

          <p className="my-5 text-md text-center
          md:text-left">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br />
             Unde quis animi inventore suscipit laudantium dolores. Animi minus porro ipsa 
             dignissimos perferendis odit deserunt error, tempora dolores alias consequatur distinctio 
             dolorem.
          </p>

          <a href="" className="btn btn-error md:w-fit ">
            <Mail className="w-5 h-5" />
            contactez-moi
          </a>
        </div>

        <div className="md:ml-60 ">
            <img src={photo} alt="" className="w-96 h-96 object-cover
            border-8 border-error shadow-xl"
            style={{
              borderRadius: "72% 28% 70% 30% / 30% 69% 31% 70%"
            }}
            />
        </div>
    </div>
   )
 }
 
 export default Home