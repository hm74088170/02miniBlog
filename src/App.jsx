import Header from "./components/Header";
import BlogList from "./components/BlogList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="max-w-3xl mx-auto p-4">
        <BlogList />
      </div>
    </div>
  )
}

export default App
