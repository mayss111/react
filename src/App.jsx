import './App.css'
import Events from './Components/Events'
import {Routes, Route, BrowserRouter} from 'react-router-dom'
import Home from './Components/home'
import NavigationBar from './Components/navigationbar'
import EventDetails from './Components/EventDetails'


function App() {
  const name = "Atelier 2"
  return (
    <BrowserRouter>
    <NavigationBar/>
    <Routes>
        <Route path="/events" element={<Events/>} />
        <Route path="/events/:name" element={<EventDetails/>} />
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<h1>404</h1>} />
    </Routes>
    </BrowserRouter>

  )
}

export default App