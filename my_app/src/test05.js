import { useState } from "react";
const moptions=[
    {
        id : 0,
        name : 'java'
    },
     {
        id : 1,
        name : 'python'
    },
     {
        id : 2,
        name : '.net'
    },
     {
        id : 4,
        name : 'c++'
    }
]
const content=[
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
            "this is dotnet core"

        ],
        [
            "C++ is a versatile, high-performance programming language that evolved from the C language.",
            " Created by Bjarne Stroustrup at Bell Labs in 1979",
            " it's known for its speed and control over system resources."
        ]
        
    ]
    const Menu = ({ option, activeContentIndex, setActiveContentIndex }) => {
    return (
        <button
            className={activeContentIndex === option.id ? "active" : ""}
            onClick={() => setActiveContentIndex(option.id)} >
            {option.name}
        </button>
    );
}
const DisplayContent = ({ activeContentIndex }) => {
    return (
        <div id="tab-content">
            <ul>
                {content[activeContentIndex].map(
                    (item) => (
                        <li key={item}>{item}</li>
                    ))}
            </ul>
        </div>
    );
}

    const Header = () => {
    return (
        <div>
            <h1>React.js</h1>
            <p>i.e., using the React library for rendering the UI</p>
        </div>
    );}
   
    const Tabs = ({ activeContentIndex, setActiveContentIndex }) => {
    return (
        <div id="tabs">
            <menu>
                {
                    moptions.map((option) => <Menu
                        option={option}
                        activeContentIndex={activeContentIndex}
                        setActiveContentIndex={setActiveContentIndex}
                    />)
                }


            </menu>
        </div>
    );
}

    const Test05 = () => {
    const [activeContentIndex, setActiveContentIndex] = useState(0);
    return (
        <div className="App">
            <Header />
            <Tabs activeContentIndex={activeContentIndex} setActiveContentIndex={setActiveContentIndex} />
            <DisplayContent activeContentIndex={activeContentIndex} />
        </div>
    );
}
 export default Test05;