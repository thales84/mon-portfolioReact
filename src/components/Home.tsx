import { Mail } from "lucide-react"
import img from "../assets/img.jpg"


const Home = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10" id="Home">
            <div className="flex flex-col">  
                <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                    Bonjour , <br/> je suis <span className="text-amber-400">TPSDEV</span> <br/>
                    
                </h1>    
                <p className="text-lg md:text-xl text-center md:text-left mt-6">
                    Développeur web fullstack passionné par la création <br/>d'expériences numériques innovantes et performantes.
                </p>  
                <a href="#" className="btn btn-primary md:w-fit mt-4 ">
                    <Mail />
                    Contactez-nous
                </a>
            </div>

            <div className="md:ml-60"> 
                <img src={img} alt="profile" className="w-96 h-96 md:w-80  object-cover md:ml-16 border-8 border-amber-400 shadow-2xl"
                style={{

                    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70% "
                }
                    
                }
                
                />

            </div>
        </div>
    )
}

export default Home