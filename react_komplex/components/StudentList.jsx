import StudentCard from "./StudentCard";
import { students } from "../src/data/students";

export default function StudentList(){
    return(
        <section id="tanulok">
            <h2>Tanulók</h2>
            <div>
                {students.map((student) =>(
                    <StudentCard
                    key={student.id}
                    name={student.name}
                    className={student.className}
                    age={student.age}
                    image={student.image}
                    github={student.github}
                    skills={student.skills}
                    active={student.active}
                    />
            
                ))}
            </div>
        </section>
    )
}