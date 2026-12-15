export default function StudentCard({name, className, favLang, gitUN}) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{className}</p>
            <p>{favLang}</p>
            <p>{gitUN}</p>
        </div>
    )
}
