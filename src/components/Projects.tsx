import Title from "./Title"
import img1 from "../assets/projects/1.png"
import img2 from "../assets/projects/2.png"
import img3 from "../assets/projects/3.png"
import img4 from "../assets/projects/4.png"
import img5 from "../assets/projects/5.png"
import img6 from "../assets/projects/6.png"


const projectsData = [
  // Add your project details here
  {
    id: 1,
    name: "Gestionnaire de tâches  ",       
    description: "Une application web pour gérer les tâches quotidiennes avec des fonctionnalités de création, modification et suppression de tâches.",
    technologies: ["React", "Node.js", "MongoDB"],
    demoLink: "#",
    repoLink: "#",
    image: img1,
  },
    {
    id: 2,  
    name: "Plateforme E-commerce",
    description: "Une plateforme e-commerce complète avec gestion des produits, panier d'achat et paiement en ligne.",
    technologies: ["Next.js", "Express", "PostgreSQL"],
    demoLink: "#",
    repoLink: "#",
    image: img2,
  },
    {
    id: 3,  
    name: "Blog Personnel",
    description: "Un blog personnel avec un système de gestion de contenu, permettant la publication et la gestion des articles.",  
    technologies: ["Gatsby", "GraphQL", "Contentful"],
    demoLink: "#",
    repoLink: "#",
    image: img3,
  },
  {
    id: 4,  
    name: "Application de Recettes",
    description: "Une application mobile pour découvrir, partager et sauvegarder des recettes de cuisine.", 
    technologies: ["React Native", "Firebase"],
    demoLink: "#",
    repoLink: "#",
    image: img4,
  },
  {
    id: 5,
    name: "Tableau de Bord Analytique",
    description: "Un tableau de bord interactif pour visualiser les données et générer des rapports analytiques.",
    technologies: ["Vue.js", "D3.js", "MySQL"], 
    demoLink: "#",
    repoLink: "#",
    image: img5,
  },
  {
    id: 6,  
    name: "Réseau Social",
    description: "Un réseau social avec des fonctionnalités de publication, de commentaires et de messagerie instantanée.",
    technologies: ["Angular", "Socket.io", "Cassandra"],
    demoLink: "#",  
    repoLink: "#",
    image: img6,
  },

]

const Projects = () => {
  return (
    <div className="mt-10" id="Projects">
        <Title title="mes projets" />
        <div className="grid md:grid-cols-3 gap-4">
            {projectsData.map((project) => (
                <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-xl ">
                    <figure>
                        <img src={project.image} alt={project.name} className="w-full md:w-96 h-48 md:h-auto object-cover rounded-l-xl" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title text-2xl font-bold">{project.name}</h2>
                        <p>{project.description}</p>
                        <div className="mt-2">
                            <h3 className="font-semibold">Technologies utilisées :</h3>
                            <ul className="list-disc list-inside">
                                {project.technologies.map((tech, index) => (
                                    <li key={index}>{tech}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="card-actions mt-4">
                            <a href={project.demoLink} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Voir la démo</a>
                            <a href={project.repoLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">Voir le code</a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Projects