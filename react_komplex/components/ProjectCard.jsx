export default function ProjectCard({title, technology, studentId, completed}){
    return(
        <section>
            <h1>{title}</h1>
            <li>{technology}</li>
            <h3>{studentId}</h3>
            <h1>{completed ? "Befejezett projekt" : "Fejlesztés alatt"}</h1>
        </section>
    )
}