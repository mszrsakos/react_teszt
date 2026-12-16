import SkillBadge from './SkillBadge'
import {students} from '../src/data/students'

export default function StudentCard({name, className, age, image, github, skills, active}) {
    return (
        <article className='rounded-md'>
            <img src={image} alt={name} className='w-50'/>
            <h3>{name.toUpperCase()}</h3>
            <p>Osztály: {className}</p>
            <p>Életkor: {age}</p>
            <p>
                {github ? (
                    <a href={`https://github.com/${github}`}>
                    Github Profil
                    </a>
                    ):
                    `Nincs Github profil`
                    }
                    </p>

            <p>{active ? "Aktív tanuló" : "Inaktív tanuló"}</p>

        <p>Technológiák száma: {skills.length}</p>
        <ul>{skills.map((skill,index)=>(
            <SkillBadge key={index} skill={skill}/>
        ))}
        </ul>
        {skills.length>=3 &&(
            <p>Kiemelt tanuló</p>
        )}
        </article>
        
    )
}
