import Title from "./Title"
import imgHTML from "../assets/techno/html.png"
import imgCSS from "../assets/techno/css.png"
import imgJS from "../assets/techno/js.png"
import imgTS from "../assets/techno/typescript.svg"
import imgReact from "../assets/techno/react.png"
import imgNode from "../assets/techno/node-js.png"
import imgNext from "../assets/techno/next-js.webp"
import imgPrisma from "../assets/techno/prisma.webp"
import imgTailwind from "../assets/techno/tailwind.png"

import google from "../assets/companies/google.png"
import meta from "../assets/companies/meta.webp" 
import amazon from "../assets/companies/amazon.png"

const skills = [
    {id: 1, name: "HTML", level: imgHTML},
    {id: 2, name: "CSS", level: imgCSS},
    {id: 3, name: "JavaScript", level: imgJS},
    {id: 4, name: "TypeScript", level: imgTS},
    {id: 5, name: "React", level: imgReact},
    {id: 6, name: "Node.js", level: imgNode},
    {id: 7, name: "Next.js", level: imgNext},
    {id: 8, name: "Prisma", level: imgPrisma},
    {id: 9, name: "Tailwind css", level: imgTailwind},
];


const experiences = [
    {id: 1, 
    role: "Software Engineer", 
    company: "Google",
    duration: "Jan 2020 - Present",
    description: ["Developed and maintained web applications using React and Node.js. Collaborated with cross-functional teams to design scalable solutions."],
    Image: google,
    },

    {id: 2, 
    role: "Fulstack Developer", 
    company: "Meta",
    duration: "Jun 2018 - Dec 2019",
    description: ["Built and optimized full-stack applications with a focus on user experience. Implemented RESTful APIs and integrated third-party services."],
    Image: meta,
    },  

    {id: 3, 
    role: "Junior Developer", 
    company: "Amazon",
    duration: "Jan 2017 - May 2018",
    description: ["Assisted in the development of e-commerce platforms. Participated in code reviews and contributed to improving code quality."],
    Image: amazon,
    },
]

const Experiences = () => {
  return (
    <div id="Experiences" className="bg-base-300 p-10 mb-10 md:mb-32 ">
        <Title title="mes expériences" />
        <div className="flex flex-col-reverse md:flex-row justify-center items-center  md:items-start ">
            <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3 mt-4 md:mt-0">
                {skills.map((skill) => (
                    <div key={skill.id} className="flex justify-center items-center flex-col ">
                        <img src={skill.level} alt={skill.name} className="w-24 h-24 p-2 rounded-full border-2 border-amber-400  " />           
                        <span className="mt-2 text-sm">{skill.name}</span>
                    </div>
                ))}
            </div>

            <div className="md:ml-4 flex flex-col space-y-4">
                {experiences.map((exp) => (
                    <div key={exp.id} className="bg-base-100 p-5 rounded-xl shadow-xl ">
                        <div className="flex items-center mb-2">    
                            <img src={exp.Image} alt={exp.company} className="w-10 h-10 mr-4" />
                            <div>
                                <h2 className="text-xl font-bold">{exp.role}</h2>
                                <h3 className="text-md font-semibold">{exp.company}</h3>    
                                <p className="text-sm text-gray-500">{exp.duration}</p>
                            </div>
                        </div>  
                        <ul className="list-disc ml-16 mt-s">
                            {exp.description.map((point, index) => (
                                <li key={index} className="text-sm">{point}</li>
                            ))}
                        </ul>
                    </div>
                ))}

            </div>


        </div>
    </div>
  )
}

export default Experiences