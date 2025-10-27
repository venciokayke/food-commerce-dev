import {Routes, Route } from 'react-router-dom'

import MainPage from './pages/Main'
import BurguersPage from './pages/Main/Burguers'
import PizzasPage from './pages/Main/Pizzas'
import SobremesasPage from './pages/Main/Sobremesas'
import BebidasPage from './pages/Main/Bebidas'

export function AppRoutes() {
    return(
        <Routes>
            <Route path='/' element={<MainPage />}>
                <Route path='/' element={<BurguersPage />}/>
                <Route path='pizzas' element={<PizzasPage/>} />
                <Route path='bebidas' element={<BebidasPage/>} />
                <Route path='sobremesas' element={<SobremesasPage/>} />
            </Route>
        </Routes>
    )
}