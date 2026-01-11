import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="App">
          <h1>Console CAD/MDT - Frontend</h1>
          <p>Phase 1: Project Structure Setup Complete</p>
          <div style={{ marginTop: '20px', padding: '20px', backgroundColor: 'var(--block-on-main)', borderRadius: '8px' }}>
            <h3>Next Steps:</h3>
            <ul>
              <li>✅ Docker infrastructure configured</li>
              <li>✅ Backend NestJS boilerplate created</li>
              <li>✅ Prisma schema defined</li>
              <li>✅ Frontend React + Vite setup complete</li>
              <li>⏳ Install dependencies and start development</li>
            </ul>
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
