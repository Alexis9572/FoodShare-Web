package com.foodshare.backend.service.impl;

import com.foodshare.backend.entity.Donacion;
import com.foodshare.backend.repository.DonacionRepository;
import com.foodshare.backend.service.DonacionService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DonacionServiceImpl implements DonacionService {

    private final DonacionRepository donacionRepository;

    public DonacionServiceImpl(DonacionRepository donacionRepository) {
        this.donacionRepository = donacionRepository;
    }

    @Override
    public List<Donacion> listar() {
        return donacionRepository.findAll();
    }

    @Override
    public Donacion guardar(Donacion donacion) {
        return donacionRepository.save(donacion);
    }

    @Override
    public Optional<Donacion> buscarPorId(Long id) {
        return donacionRepository.findById(id);
    }

    @Override
    public Donacion actualizar(Long id, Donacion donacion) {

        Donacion existente = donacionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donación no encontrada"));

        existente.setTitulo(donacion.getTitulo());
        existente.setDescripcion(donacion.getDescripcion());
        existente.setCantidad(donacion.getCantidad());
        existente.setFechaVencimiento(donacion.getFechaVencimiento());
        existente.setEstado(donacion.getEstado());
        existente.setUsuario(donacion.getUsuario());
        existente.setCategoria(donacion.getCategoria());

        return donacionRepository.save(existente);
    }

    @Override
    public void eliminar(Long id) {
        donacionRepository.deleteById(id);
    }
}