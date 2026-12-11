import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Leccion} from "./lecciones/02-primer-componente/Leccion"
import {Practica} from "./lecciones/02-primer-componente/practica"
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Practica/>
  </StrictMode>,
)
