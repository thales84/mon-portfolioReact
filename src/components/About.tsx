import Title from "./Title"
import img from "../assets/img.jpg"
import { CalendarSync, LetterText, Paintbrush } from "lucide-react"


const aboutSections = [
  {
    id: 1,
    title: "Qui suis-je ?",
    description: "Je suis un développeur passionné par la création d'applications web modernes et performantes. Avec une solide expérience en JavaScript, React et Node.js, j'aime relever des défis techniques et apprendre de nouvelles technologies.",
    icon: LetterText,
  },
  {
    id: 2,
    title: "Mon parcours",
    description: "Après avoir obtenu mon diplôme en informatique, j'ai travaillé sur divers projets allant des sites web aux applications mobiles. Mon parcours m'a permis de développer une expertise en développement full-stack et en gestion de projets.",
    icon: CalendarSync,
  },
  {
    id: 3,
    title: "Mes compétences",
    description: "Je maîtrise plusieurs langages de programmation tels que JavaScript, Python et Java. Je suis également compétent en frameworks comme React, Angular et Django. En plus du développement, j'ai des compétences en design UI/UX.",
    icon: Paintbrush,
  },
]

const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md:mb-32 " id="About">
      <Title title="à propos de moi" />
      <div className="md:h-screen flex justify-center items-center">
        <div className="hidden md:block">
          <img src={img} alt="" className="w-96 object-cover rounded-xl" />
        </div>
        <div className="md:ml-4 space-y-4">
          {aboutSections.map((section) => (
            <div key={section.id} className="flex flex-col md:flex-row items-center 
            bg-base-100 p-5 rounded-xl md:w-96 shadow-xl ">
              <section.icon className="mb-2 md:mb-0 text-amber-400  " />
              <div className="md:ml-4 text-center md:text-left">
                <h2 className="text-xl font-bold mb-1">{section.title}</h2>
                <p className="text-sm">{section.description}</p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>


  )
}

export default About