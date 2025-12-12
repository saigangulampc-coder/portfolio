import { useState } from "react";
import './App.css';

function Test04(){
    const flds=[
        [
            "Java is an extremely versatile programming language.",
         "It can be used to program software and applications for many different operating systems and devices",
          "including IoT devices, mobile phones, and computers."
        ],
        [
         "Python is a versatile high-level programming language",
         " often used for web development, data science, and machine learning, among other applications.",
         " Its readability and ease of use make it a popular choice for beginners and experienced programmers alike." 
        ],
        [
            "C++ is a versatile, high-performance programming language that evolved from the C language.",
            " Created by Bjarne Stroustrup at Bell Labs in 1979",
            " it's known for its speed and control over system resources."
        ]
        
    ]
    const[fldsidx,setfldsidx]=useState(0);
    return (
      <div className="App">
            <header className="App-header">
             
            <h1>these all the courses we teach</h1>

               <div>
                <button 
                className={fldsidx===0 ?"active":""}
                onClick={()=> setfldsidx(0)}
                > Java course
                </button>
                 <button 
                className={fldsidx===1 ?"active":""}
                onClick={()=> setfldsidx(1)}
                > Python course
                </button>
                 <button 
                className={fldsidx===2 ?"active":""}
                onClick={()=> setfldsidx(2)}
                > C++ course
                </button>
             </div>
             <div id="tab-flds">
                <ul>
                    {flds[fldsidx].map((i)=>(
                     <li>{i}</li>
                    ))}
                </ul>
                </div> 
            </header>
        </div>
    );
}
export default Test04;