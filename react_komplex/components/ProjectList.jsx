import { projects } from '../src/data/projects'
import ProjectCard from './ProjectCard'

export default function ProjectList(){
    return(
        <section id="projektek">
            <h2>Projektek</h2>

            <div>
                {projects.map((project)=> (
                    <ProjectCard 
                    key={project.id}
                    title={project.title}
                    technology={project.technology}
                    studentId={project.studentId}
                    completed={project.completed}
                    
                    />
                ))}
            </div>
        </section>
    )
}