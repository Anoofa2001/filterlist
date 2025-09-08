import { useState } from 'react'

function App() {

  let [names, setNames] = useState([])
  let [newName, setNewname] = useState()
  function btn(e) {
    e.preventDefault()
    if (newName.trim() != "") {
      setNames([...names, newName])
      setNewname("")
      e.target.name.focus()
    }
    
  }
  function removeIndex(index){
    setNames(names.filter((_,i)=>index !==i))
  }
  return (
    <>
      {/* <input type="text" value={newName} onChange={(e) => { setNewname(e.target.value) }} />
      <button onClick={btn}>add</button> */}
      <form onSubmit={(e)=>{btn(e)}}>
        <input type="text" name='name' value={newName} onChange={(e) => { setNewname(e.target.value) }} />
        <button type='submit'>add</button> 
      </form>
      <ol>
        {
          names.map((name, index) => (
            <li key={index}>{name} <button onClick={()=>{removeIndex(index)}}>remove</button> </li>
          ))
        }
      </ol>
    </>
  )
}

export default App

