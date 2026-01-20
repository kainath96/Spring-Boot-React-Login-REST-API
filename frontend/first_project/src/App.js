import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Login from './component/LoginForm';
import LoginSuccess from './component/LoginSuccess';
import LoginFailed from './component/LoginFailed';

function App() {
  return (
   <Router>
    <div className='App'>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/success' element={<LoginSuccess/>} />
        <Route path='/failed' element={<LoginFailed/>} />
      </Routes>
    </div>
   </Router>
  );
}

export default App;
