import SkillBadge from './SkillBadge'
import {students} from '../src/data/students'

export default function StudentCard({name, className, age, image, github, skills, active}) {
    return (
        <article>
            <img src={image}/>
            <h1>{name}</h1>
            <p>{className}</p>
            <p>Kor: {age}</p>
            <p>{github}</p>
            <p>{skills}</p>
            <p>{active}</p>
        </article>
        
    )
}
