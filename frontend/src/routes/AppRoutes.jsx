import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Registro from "../pages/Registro/Registro";
import Dashboard from "../pages/Dashboard/Dashboard";
import NuevaDonacion from "../pages/NuevaDonacion/NuevaDonacion";
import SolicitudesRecibidas
from "../components/SolicitudesRecibidas/SolicitudesRecibidas";
import MisSolicitudes
from "../components/MisSolicitudes/MisSolicitudes";
import MisDonaciones
from "../components/MisDonaciones/MisDonaciones";


function AppRoutes() {

    return (

        <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/registro" element={<Registro />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/nueva-donacion" element={<NuevaDonacion />} />

            <Route path="/editar-donacion/:id" element={<NuevaDonacion />} />

            <Route path="/solicitudes-recibidas" element={ <SolicitudesRecibidas/> } />
            
            <Route path="/mis-solicitudes" element={<MisSolicitudes />} />

            <Route path="/mis-donaciones" element={<MisDonaciones />} />


        </Routes>

    );

}

export default AppRoutes;