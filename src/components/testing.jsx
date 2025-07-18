import { useState } from "react";
import "./testing.css"

export default function Testing(){

    const [count,setcount] = useState(0);
    const [name,setName] = useState("Students")

    function increment(){
        console.log("increment");
        setcount(count+1)
    }

    function decrement(){
        console.log("decrement");
        setcount(count-1)
    }

    function changeName(value){
        setName(value);
    }

    return(
        <div className = "background">
            <h1>{name}</h1>
            <button className = "val" onClick = {decrement}>-</button>
            <span>{count}</span>
            <button className = "val" onClick = {increment}>+</button>

            <div className = "buttonPanel">
                <button onClick = {()=>changeName("Students")}>Students</button>
                <button onClick = {()=>changeName("Teachers")}>Teachers</button>
                <button onClick = {()=>changeName("Admin")}>Admin</button>
            </div>
        </div>
    )
}