import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
import CourseCard from './components/CourseCard'


export default function App(){
  return(
    <div className='cards'>
      <Header/>
        <StudentCard name="Nagy Ferenc" className="13.D" favLang="React"  gitUN="nagyf"/>
        <StudentCard name="Kis Pisti" className="12.D" favLang="JavaScript"  gitUN="kisp"/>
        <StudentCard name="Nagy Ferenc" className="13.D" favLang="React"  gitUN="nagyf"/>
        <StudentCard name="Nagy Ferenc" className="13.D" favLang="React"  gitUN="nagyf"/>
        <CourseCard perName="JS" teacherName="Nagy Géza" hours="92 óra"/>
        <CourseCard perName="IKT" teacherName="Közepes Géza" hours="33 óra"/>
      <Footer/>
    </div>
  )
}
