package com.foodshare.backend.controller;

import com.foodshare.backend.entity.Donacion;
import com.foodshare.backend.service.DonacionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donaciones")
@CrossOrigin(origins = "http://localhost:5173")
public class DonacionController {

    private final DonacionService donacionService;

    public DonacionController(DonacionService donacionService) {
        this.donacionService = donacionService;
    }

    // Listar todas las donaciones
    @GetMapping
    public List<Donacion> listar() {
        return donacionService.listar();
    }

    // Obtener una donación por ID
    @GetMapping("/{id}")
    public Donacion obtenerPorId(@PathVariable Long id) {

        return donacionService.buscarPorId(id)
                .orElseThrow(() -> new RuntimeException("Donación no encontrada"));

    }

    // Crear una donación
    @PostMapping
    public Donacion guardar(@RequestBody Donacion donacion) {
        return donacionService.guardar(donacion);
    }

    // Actualizar una donación
    @PutMapping("/{id}")
    public Donacion actualizar(
            @PathVariable Long id,
            @RequestBody Donacion donacion) {

        return donacionService.actualizar(id, donacion);

    }

    // Eliminar una donación
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {

        donacionService.eliminar(id);

    }
        @GetMapping("/usuario/{id}")
        public List<Donacion>
        porUsuario(
                @PathVariable Long id
        ){

            return donacionService
                    .buscarPorUsuario(id);

        }

}