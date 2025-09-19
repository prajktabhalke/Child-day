import logo from './logo.svg';
// import './App.css';

// import Home from './routing/Home';
// import About from './routing/About';
// import Nomatch from './routing/Nomatch';
// import { Navbar } from './routing/Navbar';
// import LocationDisplay from './routing/LocationDisplay';
// import BlogPost from './routing/BlogPost';
// import React from 'react';
// import { ComponentC } from './hook/ComponentC';
// import Contact from './project/Contact';
// import About from './project/About';
// import { Navbar } from './project/Navbar'
// import Vision_Mission from './project/Vision_Mission';

// export const UserContext=React.createContext()
// export const AddressContext=React.createContext()
// function App() {
//   return (
//     <div className="App" style={{border:'dotted',backgroundColor:'pink'}}>
//        <hr/>
//        <Navbar/>
//        <hr></hr>
//        <Routes>
//         <Route path='/' element={<About/>}></Route>
//         <Route path='about/next' element={<Contact/>}></Route>
//         <Route path='/' element={<Vision_Mission/>}></Route>
      //  </Routes>
     {/* <h2>------------------output of useContext hook-----------------</h2>
<UserContext.Provider value={"Praju"}>
  <AddressContext.Provider value={'Latur'}>
  <ComponentC/>
  </AddressContext.Provider>
</UserContext.Provider>
<hr></hr> */}
     {/* <footer>Powered By ITVEDANT </footer> */}
//     </div>
//   );
// }
// export default App;





// function App() {
//   return (
//     < className="App">
    /* //   <LocationDisplay></LocationDisplay>
    //   <hr></hr>
    //   <Navbar/>
    //   <hr></hr>
    //   <Routes>
    //     <Route path='/' element={<Home/>}></Route>
    //     <Route path='about' element={<About/>}></Route>
    //     <Route path='about/next' element={<Home/>}></Route>
    //     <Route path='*' element={<Nomatch/>}></Route>
    //    </Routes><br/> */
    /* <hr></hr>
    <h1>Specifying and Reading Dynamic parameter using useParams()</h1>
    <hr></hr>
    <Routes>
      <Route path="/page/:id" element={<BlogPost/>}/>
       <Route path="/" element={<Home/>}/>
        <Route path="about" element={<About/>}>
      </Route>
    </Routes>
        */
       
      /*<header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */
   import React from "react";
import Navbar from "./ITvedant/Navbar";
import Home from "./ITvedant/Home";
import About from "./ITvedant/About";
import Gallery from "./ITvedant/Gallery";
import Contact from "./ITvedant/Contact";
import Connect from "./ITvedant/Connect";
import Footer from "./ITvedant/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Gallery />
      <Contact />
      <Connect />
      <Footer />
    </>
  );
}

export default App;
