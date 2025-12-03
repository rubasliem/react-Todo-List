import React ,{ useState } from "react"

const TodoAdd = (props)=>{
    const [value,setValue] = useState("")
    const {newList} = props

    return(
        <>
        <div className="container w-50 d-flex my-5">
        <input
          className="form-control me-2 border-2"
          type="text"
          placeholder="Add List"
          aria-label="Search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="btn btn-outline-success" onClick={()=>newList(value)}>Add</button>
        </div>
     
      </>
    )
    }


export default TodoAdd