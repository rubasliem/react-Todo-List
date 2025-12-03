
const TodoList = (props) =>{
    const {lists=[] , handleRemove, mark,handleMark} = props

    return(
        <>
        <div className="flex-col gap-2">
            {lists.map((item,index)=>{
                return(
                    <div className="container w-50 d-flex gap-4 my-3" key={index}>
                        <button className="btn btn-outline-success p-2" onClick={()=>handleMark(index)}>Mark</button>
                        <button className="btn btn-outline-danger p-2" onClick={() => handleRemove(index)}>Remove</button>
                        <h6 className={`text-center flex-1 upperCase ${mark[index] ? "line-through" : "" } `}>{item}</h6>

                    </div>
                )
            })}
            
        </div>
        </>
    )
}

export default TodoList