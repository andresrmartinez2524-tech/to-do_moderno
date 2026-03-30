import { useState } from 'react'
import EstadosTareas from './components/EstadosTareas'


function App() {

  const [tareas, setTareas] = useState([])

  const [nuevaTarea, setNuevaTarea] = useState("")


  const registrarTarea = () => {

    if (nuevaTarea.trim() === "") {
      alert("Escribe una tarea")
      return

    } setTareas([...tareas, {
      id: tareas.length + 1,
      name: nuevaTarea,
      estado: "Activo",

    }])
    setNuevaTarea("")

  }

  //guarda el id
  const handleDragStart = (e, id) => { e.dataTransfer.setData("id", id) }

  //permiso para que el navegador deje soltar el elemento
  const handleDragOver = (e) => { e.preventDefault() }

  //cuando el usuairo suelte el elemento, se actualice el estado 
  const handleDrop = (e, newStatus) => {
    const id = e.dataTransfer.getData("id")
    setTareas(tareas.map(tarea => tarea.id === Number(id) ? { ...tarea, estado: newStatus } : tarea))
  }


  return (
    <>

      <div className="header-seccion">
        <h1 className="titulo-principal">TABLERO DE <span className="text-gradient">TAREAS</span></h1>
        
        <div className="contenedor-input-glass">
          <input
            className="input-tarea"
            placeholder="Añadir una nueva tarea..."
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === 'Enter') registrarTarea();
            }}
            type="text" 
          />
          <button className="btn-agregar" onClick={registrarTarea} type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
            </svg>
            Agregar
          </button>
        </div>
      </div>
      <div >
        <div className='contenedor-estados'>

          <EstadosTareas tareas={tareas} status={"Activo"} color={'#5ab54a'}
            handleDrop={handleDrop}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
         
          >
          </EstadosTareas>

          <EstadosTareas tareas={tareas} status={"Curso"} color={'#fe9115'}
            handleDrop={handleDrop}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
            
          >
          </EstadosTareas>

          <EstadosTareas tareas={tareas} status={"Finalizado"}  color={'#e34935'}
            handleDrop={handleDrop}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
          >
          </EstadosTareas>
        </div>
      </div>


    </>

  )

}

export default App
