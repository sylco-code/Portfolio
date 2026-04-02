import { FaFacebook, FaSpider, FaTiktok, FaTwitter, FaYoutube } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center  p-10">
  <aside>
    <FaSpider className="w-10 h-10" />
    <p className="font-bold">
      SYLCO_ 
    <span className="text-error">CODE</span>
    </p>
    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
  </aside>
  <nav>
    <div className="grid grid-flow-col gap-4">
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <FaTwitter className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                        <FaYoutube  className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className="w-6 h-6 text-current" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <FaTiktok className="w-6 h-6 text-current" />
                    </a>
    </div>
  </nav>
</footer>
  )
}

export default Footer