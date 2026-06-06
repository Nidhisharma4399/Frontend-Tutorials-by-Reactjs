import './App.css'
import Footer from './components/Footer';
import Header from './components/Header';
import Main from './components/Main';


function Homepage() {

  return (
    <>
    <div className='container fs-2 text-white'>
     <Header />
     <Main />
     <Footer/>
    </div>
    </>
  )
}

export default Homepage;
