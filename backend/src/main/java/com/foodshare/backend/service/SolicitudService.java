package com.foodshare.backend.service;

import com.foodshare.backend.entity.Solicitud;

import java.util.List;
import java.util.Optional;

public interface SolicitudService {

    List<Solicitud> listar();

    Solicitud guardar(Solicitud solicitud);

    Optional<Solicitud> buscarPorId(Long id);

    Solicitud actualizar(Long id, Solicitud solicitud);

    void eliminar(Long id);

}