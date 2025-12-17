import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Main from './page/Main.jsx';
import Calc from './page/Calc.jsx';
import PageColor from './page/PageColor.jsx';
import StudentInfo from './page/studentInfo.jsx';
//import { useState } from 'react';
import { useEffect, useState } from 'react';

function App() {
  //const [color, setColor] = useState('white');

  
  const [color, setColor] = useState(() => {
    return localStorage.getItem('color') || 'white';
  });

  useEffect(() => {
    localStorage.setItem('color', color);
    },[color]);

  return (
    <>
    <div className="App">
      <header className="App-header">
        <BrowserRouter>
          <Routes>
            <Route path={"/"} element={<Main color={color} setColor={setColor} />} />
            <Route path={"/calc"} element={<Calc color={color} setColor={setColor} />} />
            <Route path={"/pagecolor"} element={<PageColor color={color} setColor={setColor} />} />
            <Route path={"/studentInfo"} element={<StudentInfo />} />
          </Routes>
        </BrowserRouter>
      </header>
    </div>
    </>
  )
}

export default App