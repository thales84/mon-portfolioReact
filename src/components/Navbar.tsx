import { Container } from "lucide-react"


const Navbar = () => {
    return (
        <div className="w-full flex items-center justify-between p-4 ">
            <a href="#"
               className="flex items-center font-bold text-3xl md:text-xl">
                <Container className="mr-2.5"/>
                TPS 
                <span className="text-amber-400">DEV</span>
            </a>
            <ul className="hidden md:flex space-x-6 font-medium text-lg">
                <li>
                    <a href="#Home" className="btn btn-sm btn-ghost">
                        Accueil    
                    </a>
                </li>  
                 <li>
                    <a href="#About" className="btn btn-sm btn-ghost">
                        A propos    
                    </a>
                </li>  
                 <li>   
                    <a href="#Experiences" className="btn btn-sm btn-ghost">
                        Mes experiences    
                    </a>
                </li>  
                 <li>
                    <a href="#Projects" className="btn btn-sm btn-ghost">
                        Mes projets    
                    </a>
                </li>  
            </ul>

        </div>
    )
}

export default Navbar