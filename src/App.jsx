import { BrowserRouter, Routes, Route } from "react-router"
import CharacterDetailPage from "./Pages/CharacterDetailPage"
import HomePage from "./Pages/HomePage"
import CharacterPage from "./Pages/CharacterPage"
import ChatPage from "./Pages/ChatPage" 

function App() {

  return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/characters" element={<CharacterPage />} />
      <Route path="/characters/:id" element={<CharacterDetailPage />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  
  </BrowserRouter>

  )
}

export default App
