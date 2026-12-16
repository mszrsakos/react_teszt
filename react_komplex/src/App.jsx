import './App.css'
import Header from '../components/Header'
import StudentList from '../components/StudentList'
import ProjectList from '../components/ProjectList'
import Statistics from '../components/Statistics'
import Footer from '../components/Footer'


export default function App() {
  return(
  <>
    <Header/>
      <main>
        <section>
          <h1>React Developer Hub</h1>
          <StudentList/>
        </section>
        <section>
          <h1>Projektek</h1>
          <ProjectList/>
        </section>
        <section>
          <h1>Statisztikák</h1>
          <Statistics/>
        </section>
      </main>
    <Footer/>
  </>
  )
}


