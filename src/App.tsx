import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation Header */}
      <header className="header">
        <nav className="nav">
          <div className="nav-left">
            <img src="/logo.svg" alt="Logo" className="logo" />
          </div>
          <div className="nav-center">
            <ul className="nav-menu">
              <li><a href="#home" className="nav-link">home</a></li>
              <li><a href="#shop" className="nav-link">shop</a></li>
              <li><a href="#about" className="nav-link">about us</a></li>
            </ul>
          </div>
          <div className="nav-right">
            <img src="/user.svg" alt="User" className="user-icon" />
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-left">
              <p className="hero-description">
                esto se divide en 2 bloques descripcion que es esto
              </p>
              <div className="beige-line"></div>
              <h1 className="hero-title">Relog de lujo</h1>
              <div className="hero-buttons">
                <button className="btn-primary">obtenlo</button>
                <button className="btn-secondary">ver ofertas</button>
              </div>
            </div>
            <div className="hero-right">
              <img
                src="/producto-lujo.webp"
                alt="Producto de lujo"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App