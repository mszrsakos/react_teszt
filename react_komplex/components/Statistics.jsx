import { students } from "../src/data/students";
import { projects } from "../src/data/projects";

export default function Statistics(){
    const activeStudents=students.filter((student)=>student.active)
    const completedProjects=projects.filter((project)=>project.completed)
    return(
        <section>
            <h1>Statisztikák</h1>
            <p>Összes tanuló: {students.length}</p>
            <p>Aktív tanulók: {activeStudents.length}</p>
            <p>Összes projekt: {projects.length}</p>
            <p>Befejezett projektek: {completedProjects.length}</p>
        </section>
    )
}