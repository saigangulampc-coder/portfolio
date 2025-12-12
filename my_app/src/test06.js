import { useState } from "react";
const Buttons=[
    {id : 0,name : 'java details'},
     {id : 1,name : 'python details' },
     {id : 2,name : '.net details'}]

const Content=[
    ["welcome to java programming"],
    ["welcome to python programming"],
    ["welcome to .net programming"],
]     
 
const Hd=()=>{
    return(
     <div><h1>welcome to sai soft institute</h1></div>
    );
}
const Menu=({option,idx,setidx})=>{
    return(
        <button 
       className={idx === option.id ? "active" : ""}
            onClick={() => setidx(option.id)} >
            {option.name}
            </button>
    );
}
const DisplayContent = ({ idx }) => {
    return (
        <div >
            <ul>
                {Content[idx].map(
                    (item) => (
                        <li>{item}</li>
                    ))}
            </ul>
        </div>
    );
}
const Btn=({idx,setidx})=>{
return(
<div>
    <menu>{
     Buttons.map((option) => <Menu 
     option={option}
     idx={idx}
     setidx={setidx}
     />)}
     </menu>
</div>
);
}
const Test06= ()=>{
    const [idx,setidx]= useState(0);
    return(
       <div>
        <Hd />
        <Btn idx={idx} setidx={setidx} />
        <DisplayContent />
       </div>
    );
}
 export default Test06;