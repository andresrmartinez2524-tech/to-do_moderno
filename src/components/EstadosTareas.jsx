function EstadosTareas({tareas,status,handleDragOver,handleDrop,handleDragStart,color}) {
    // Definimos el color como variable CSS en estilo inline para que child elements lo hereden
    return(
        <div 
          className="contenedor-tarea"
          style={{ '--estado-color': color }}
          onDrop={(e) => handleDrop(e, status)}
          onDragOver={handleDragOver}
        >
            <div className="header-columna">
              <h2>{status}</h2>
              <span className="contador-tareas">{tareas.filter((t)=>t.estado===status).length}</span>
            </div>

            <div className="lista-tareas">
              {tareas.filter((tarea)=>tarea.estado===status).map((tarea)=>(
              <div key={tarea.id} className="tarea"
                draggable
                onDragStart={(e) => handleDragStart(e, tarea.id)}
              >
                  <div className="tarea-header">
                    <h4>#{tarea.id}</h4>
                    <p className="badge-estado">{tarea.estado}</p>
                  </div>
                  <h3>{tarea.name}</h3>
              </div>
              ))}
            </div>
        </div>
    )
}

export default EstadosTareas