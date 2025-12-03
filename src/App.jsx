import { BrowserRouter, Routes, Route } from "react-router-dom"
import CharacterDetailPage from "./Pages/CharacterDetailPage"
import HomePage from "./Pages/HomePage"
import CharacterPage from "./Pages/CharacterPage"
import ChatPage from "./Pages/ChatPage" 
import RootLayout from "./layouts/RootLayout"

function App() {
  return (
  <BrowserRouter>
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/characters" element={<CharacterPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
        <Route path="/chat" element={<ChatPage />} /> 
      </Route>
      
    </Routes>
  </BrowserRouter>
  )
}

export default App
