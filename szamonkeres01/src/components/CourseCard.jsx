export default function CourseCard({perName, teacherName, hours}) {
    return (
        <div className="card">
            <h2>{perName}</h2>
            <p>{teacherName}</p>
            <p>{hours}</p>
        </div>
    )
}

