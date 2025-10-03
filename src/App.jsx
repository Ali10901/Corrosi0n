// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
import { createRoot } from "react-dom/client";
import Header from './Components/Header'
import Main from './Components/Main'
import Footer from './Components/Footer'
const root = createRoot(document.getElementById('root'))
root.render(
    <>
    <Header/>
    <Main/>
    <Footer/>
    </>
)