//to import css from any location/library
//import 'location/library'
import './App.css'
import AsideLeft from './components/AsideLeft'
import AsideRight from './components/AsideRight'
import Header from './components/Header'
import Section from './components/Section'

//function definition (by old method)
//function functionName(){}
function App() {
  
//Every Function Return Something
//this function will return jsx (JavaScript and Extensible Markup Lanugage)
  return (
    <>
      <Header/>
      <main className='row text-center fs-2 m-2'>
        <AsideLeft/>
        <Section/>
        <AsideRight/>
      </main>
    </>
  )
}

//to Export function from any location/library
//export default FileName
//1. Default Export - as it consist "default" Keyword
export default App
//2. Named export
