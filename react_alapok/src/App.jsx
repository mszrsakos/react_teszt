import './App.css'


function Product({name, cpu, gpu, ram, storage}){
  return(
    <div className='products'>
      
      <b><h2>Name:</h2> 
      <p>{name}</p></b>
      <b><h2>CPU:</h2></b>
      <b><p>{cpu}</p></b>
      <b><h2>GPU:</h2></b>
      <b><p>{gpu}</p></b>
      <b><h2>RAM:</h2></b>
      <b><p>{ram}</p></b>
      <b><h2>Storage:</h2></b>
      <b><p>{storage}</p></b>

    </div>

  )

}

  


export default function ProductList(){
  return(
    <div>
      <Product
        name="bika"
        cpu="r5 5600"
        gpu="txi 1292"
        ram="123tb"
        storage="1230pb"
      />
      <Product
        name="kutya"
        cpu="i5 2400"
        gpu="rtx 5090"
        ram="42gb"
        storage="120tb"
      />
      <Product
        name="prec frec"
        cpu="r7 7800x"
        gpu="gtx 260"
        ram="21gb"
        storage="120tb"
      />
    </div>
  )
}






// function Student({name, className, profession}){
//   return(
//     <>
//       <h2>{name}</h2>
//       <h3>{className}</h3>
//       <p>{profession}</p>
//     </>

//   )

// }

  


// export default function StudentList(){
//   return(
//     <div>
//       <Student
//         name="Kiss Péter"
//         className="13.A"
//         profession="hivatasos c"
//       />
//       <Student
//         name="kegyec ferec"
//         className="2.C"
//         profession="perec"
//       />
//       <Student
//         name="prec frec"
//         className="2.A"
//         profession="reccs"
//       />
//     </div>
//   )
// }





















// import Header from './components/Header'
// import StudentList from './components/StudentList'
// import Footer from './components/Footer'


// export default function App(){
//   return(
//     <main>
//       <Header/>
//       <StudentList/>
//       <Footer/>
//     </main>
//   )
// }















/* export default function Udvozlet(){
  return(
    <>
      <h1>Üdvözlet</h1>
      <p>Ez a JavaScriptből került az oldalra</p>   
    </>
    
  )
} */





/* export default function StudentCard(){
  return(
    <card>
      <h1>Mészáros Ákos</h1>
      <h2>13. évfolyam</h2>
      <h3>React</h3>
      <h4>Videójátékok</h4>
    </card>
  );
} */