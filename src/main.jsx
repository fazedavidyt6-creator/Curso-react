import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import {Leccion} from "./lecciones/03-jsx_variables/Leccion"
// import {Practica} from "./lecciones/02-primer-componente/practica"
// import {Leccion} from './lecciones/04-estilos/Leccion'
import Formulario from './lecciones/05-Formularios/Formulario.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formulario/>
  </StrictMode>,
)
