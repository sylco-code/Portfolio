import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Experiences from "./components/Experiences"
import Projects from "./components/Projects"
import Footer from "./components/Footer"
import Button from "./components/button"

function App() {
  return (
    <div  className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      {/* la bare de navigation et le Home */}
      <div 
      className="p-5 md:px-[15%]">
        <Navbar/>
        <div className="flex justify-center items-center mt-4">
        <Button />
        </div>
        
        <Home/>
      </div>
      {/* la section à propos */}
      <About/>
     
      <div className="p-5 md:px-[15%]">
         {/* la section des experiences  */}
        <Experiences/>
        {/* la section projets */}

        <Projects />

        <Footer />
      </div>
     </div>
  )
}

export default App