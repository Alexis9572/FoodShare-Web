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

    @GetMapping
    public List<Donacion> listar() {
        return donacionService.listar();
    }

    @PostMapping
    public Donacion guardar(@RequestBody Donacion donacion) {
        return donacionService.guardar(donacion);
    }

    @PutMapping("/{id}")
    public Donacion actualizar(@PathVariable Long id,
                               @RequestBody Donacion donacion) {
        return donacionService.actualizar(id, donacion);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        donacionService.eliminar(id);
    }
}