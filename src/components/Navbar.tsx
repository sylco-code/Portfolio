import { FaSpider } from "react-icons/fa";

const Navbar = () => {
  return (
    <div >
        
        <div className="flex justify-center md:justify-between items-center p-4">
            <a href="#" 
        className="flex items-center font-bold text-3xl md:text-xl">
            <FaSpider className="mr-2" />
            SYLCO_ 
            <span className="text-error">CODE</span>
        </a>

        <ul className="hidden md:flex space-x-4">
            <li>
                <a href="#Home" 
                className="btn  btn-ghost">
                    Accueil
                </a>
            </li>

            <li>
                <a href="#About" 
                className="btn  btn-ghost">
                    à Props
                </a>
            </li>

            <li>
                <a href="#Experiences" 
                className="btn btn-ghost">
                    Mes Experiences 
                </a>
            </li>

            <li>
                <a href="#Projects" 
                className="btn  btn-ghost">
                    Mes Projets 
                </a>
            </li>
        </ul>
        </div>
    </div>
  )
}

export default Navbar