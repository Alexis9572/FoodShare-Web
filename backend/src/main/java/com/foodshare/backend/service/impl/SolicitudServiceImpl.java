package com.foodshare.backend.service.impl;

import com.foodshare.backend.entity.Solicitud;
import com.foodshare.backend.repository.SolicitudRepository;
import com.foodshare.backend.service.SolicitudService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SolicitudServiceImpl implements SolicitudService {

    private final SolicitudRepository solicitudRepository;

    public SolicitudServiceImpl(SolicitudRepository solicitudRepository) {
        this.solicitudRepository = solicitudRepository;
    }

    @Override
    public List<Solicitud> listar() {
        return solicitudRepository.findAll();
    }

    @Override
    public Solicitud guardar(Solicitud solicitud) {
        return solicitudRepository.save(solicitud);
    }

    @Override
    public Optional<Solicitud> buscarPorId(Long id) {
        return solicitudRepository.findById(id);
    }

    @Override
    public Solicitud actualizar(Long id, Solicitud solicitud) {

        Solicitud existente = solicitudRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Solicitud no encontrada"));

        existente.setObservacion(solicitud.getObservacion());
        existente.setEstado(solicitud.getEstado());
        existente.setUsuario(solicitud.getUsuario());
        existente.setDonacion(solicitud.getDonacion());

        return solicitudRepository.save(existente);
    }

    @Override
    public void eliminar(Long id) {
        solicitudRepository.deleteById(id);
    }
}