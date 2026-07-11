package com.foodshare.backend.repository;

import com.foodshare.backend.entity.EstadoSolicitud;
import com.foodshare.backend.entity.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SolicitudRepository
        extends JpaRepository<Solicitud, Long> {

    List<Solicitud>
    findByUsuarioId(Long id);

    List<Solicitud>
    findByDonacionUsuarioId(Long id);

    boolean existsByUsuario_IdAndDonacion_IdAndEstadoNot(
            Long usuarioId,
            Long donacionId,
            EstadoSolicitud estado
    );

    boolean existsByDonacionIdAndEstado(
            Long donacionId,
            EstadoSolicitud estado
    );

    // AGREGAR ESTE MÉTODO
    boolean existsByDonacionIdAndEstadoNot(
            Long donacionId,
            EstadoSolicitud estado
    );

    Solicitud findByDonacionIdAndEstado(
            Long donacionId,
            EstadoSolicitud estado
    );
    void deleteByDonacionIdAndEstado(
            Long donacionId,
            EstadoSolicitud estado
    );

}