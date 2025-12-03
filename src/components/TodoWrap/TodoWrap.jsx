import React,{useState} from 'react';
import TodoAdd from '../TodoAdd/TodoAdd'
import TodoList from '../TodoList/TodoList'

const TodoWrap =() =>{

    const[lists,setLists]= useState([])
    const[mark,setMark]= useState([])

    const handleList=(item)=>{
        if(item && !lists.includes(item)){
            setLists([...lists,item])
            setMark([...mark,false])
        }
    }

    const handleMark = (item) =>{
        let arr = [...mark]
        arr[item] = !arr[item]
        setMark(arr)
    }

    const handleRemove = (item) =>{
        setLists(lists.filter((x,i)=>i !== item))
        setMark(mark.filter((x,i)=>i !== item))
    }

    return(
        <>
            <div className="container gap-3 flex-col ">
                <TodoAdd newList={handleList}/>
                <TodoList lists={lists} mark={mark} handleRemove={handleRemove} handleMark={handleMark}/>

            </div>

        </>
    )

}

export default TodoWrap

