import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { PostDetailPage } from './pages/PostDetailPage'
import { WritePage } from './pages/WritePage'
import { EditPage } from './pages/EditPage'
import { PageShell } from './components/layout/PageShell'

function App() {
  return (
    <BrowserRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:id/edit" element={<EditPage />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          <Route path="/write" element={<WritePage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  )
}

export default App
