import './App.css';
import { Routes, Route } from "react-router-dom";
//Components
import MyNavbar from './Components/Navbar';
//pages
import RegisterPage from './Pages/Register';
import LoginPage from './Pages/Login';
import ListingPage from './Pages/List';
//css
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div>
    <MyNavbar/>
     <Routes>
       <Route path='/' element={<h1>Home</h1>}/>
       <Route path='/login' element={<LoginPage/>}/>
       <Route path='/register' element={<RegisterPage/>}/>
            <Route path='/book/List' element={<ListingPage/>}/>
    </Routes>
    </div>
  );
}

export default App;

