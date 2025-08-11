import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-50 text-gray-900">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-brand-700">ScrapKart</Link>
          <nav className="flex items-center gap-4">
            <Link className="hover:text-brand-700" to="/sell">Sell Scrap</Link>
            <Link className="hover:text-brand-700" to="/business">Business</Link>
            <Link className="hover:text-brand-700" to="/government">Government</Link>
            <Link className="px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700" to="/login">Login</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      <footer className="border-t py-6 text-center text-sm text-gray-600 bg-white">© {new Date().getFullYear()} ScrapKart</footer>
    </div>
  )
}

function Home() {
  return (
    <div className="grid gap-8">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-700">Unified Scrap Management</h1>
        <p className="mt-3 text-gray-700">Sell, collect, and manage recyclable material for Individuals, Businesses, and Governments.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link className="px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700" to="/sell">Sell Scrap</Link>
          <Link className="px-4 py-2 rounded-md border border-brand-600 text-brand-700 hover:bg-brand-100" to="/business">Business</Link>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        {["Individual", "Business", "Government"].map((role) => (
          <div key={role} className="rounded-lg border bg-white p-5 shadow-sm">
            <h3 className="text-xl font-semibold text-brand-700">{role}</h3>
            <p className="text-gray-700 mt-2">Role-based workflows and dashboards.</p>
          </div>
        ))}
      </section>
    </div>
  )
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-brand-700">{title}</h2>
      <p className="mt-2 text-gray-700">This page will be implemented with full functionality shortly.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sell" element={<Placeholder title="Sell Scrap" />} />
          <Route path="/business" element={<Placeholder title="Business Dashboard" />} />
          <Route path="/government" element={<Placeholder title="Government Admin" />} />
          <Route path="/login" element={<Placeholder title="Login" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
