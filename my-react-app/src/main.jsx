import { createRoot } from 'react-dom/client'
import './index.css'
import ToDoList from './App.jsx'
import ThemeProvider from './ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <ToDoList />
  </ThemeProvider>
  

)
