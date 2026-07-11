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

List<Solicitud>
buscarPorUsuario(Long id);

List<Solicitud>
buscarPorDonante(Long id);

Solicitud aceptar(Long id);

Solicitud rechazar(Long id);

Solicitud marcarEntrega(Long id);

Solicitud confirmarRecepcion(Long id);

boolean existeSolicitud(
        Long usuarioId,
        Long donacionId
);


}