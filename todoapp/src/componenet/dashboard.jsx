import { useEffect } from "react";
import { useState } from "react";

function Dashboard(){
    const [todo,setTodo]=useState(["hey","yo"])
    return(
        <div>
            hello
            <CreateTodo />
            <Todos todo={todo}/>
        </div>
    )
}

function CreateTodo(){
        return <div>
            <input placeholder="todo" onChange={}
        </div>
}

function Todos(props){

    return(

    props.todo.map((i) => (
         
            <div>
                {i}<button>delete</button>
            </div>
        
    ))

)
}

export default Dashboard