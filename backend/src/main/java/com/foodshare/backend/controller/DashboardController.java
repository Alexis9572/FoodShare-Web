package com.foodshare.backend.controller;

import com.foodshare.backend.entity.EstadoDonacion;
import com.foodshare.backend.repository.DonacionRepository;
import com.foodshare.backend.repository.SolicitudRepository;
import com.foodshare.backend.repository.UsuarioRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final DonacionRepository donacionRepository;
    private final UsuarioRepository usuarioRepository;
    private final SolicitudRepository solicitudRepository;

    public DashboardController(

            DonacionRepository donacionRepository,
            UsuarioRepository usuarioRepository,
            SolicitudRepository solicitudRepository
    ) {

        this.donacionRepository =
                donacionRepository;

        this.usuarioRepository =
                usuarioRepository;

        this.solicitudRepository =
                solicitudRepository;
    }

    @GetMapping
    public Map<String,Object>
    dashboard(){

        Map<String,Object> datos =
                new HashMap<>();

        datos.put(
                "donaciones",
                donacionRepository.count()
        );

        datos.put(
                "usuarios",
                usuarioRepository.count()
        );

        datos.put(
                "solicitudes",
                solicitudRepository.count()
        );

        datos.put(
                "reservadas",
                donacionRepository.countByEstado(
                        EstadoDonacion.RESERVADA
                )
        );

        datos.put(
                "entregadas",
                donacionRepository.countByEstado(
                        EstadoDonacion.ENTREGADA
                )
        );

        datos.put(
                "ultimas",
                donacionRepository
                        .findTop5ByOrderByIdDesc()
        );

        return datos;
    }

}