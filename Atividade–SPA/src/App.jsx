import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/Home/Home';
import Sobre from './Pages/Sobre/Sobre';
import Produto from './Pages/Produto/Produto';
import Contato from './Pages/Contato/Contato';
import PaginaExtra from './Pages/PaginaExtra/PaginaExtra';
import NotFound from './Pages/NotFound/NotFound';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sobre" element={<Sobre />} />
                    <Route path="/produtos" element={<Produto />} />
                    <Route path="/contato" element={<Contato />} />
                    <Route path="/equipe" element={<PaginaExtra />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
