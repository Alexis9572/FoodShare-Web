package com.foodshare.backend.service.impl;

import com.foodshare.backend.entity.Donacion;
import com.foodshare.backend.entity.EstadoDonacion;
import com.foodshare.backend.entity.EstadoSolicitud;
import com.foodshare.backend.repository.DonacionRepository;
import com.foodshare.backend.repository.SolicitudRepository;
import com.foodshare.backend.service.DonacionService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;


@Service
public class DonacionServiceImpl
        implements DonacionService {
                

    private final DonacionRepository
            donacionRepository;

    private final SolicitudRepository
            solicitudRepository;

    public DonacionServiceImpl(

            DonacionRepository donacionRepository,
            SolicitudRepository solicitudRepository

    ) {

        this.donacionRepository =
                donacionRepository;

        this.solicitudRepository =
                solicitudRepository;
    }

    @Override
    public List<Donacion> listar() {

        return donacionRepository.findAll();

    }

    @Override
    public Donacion guardar(
            Donacion donacion
    ) {

        return donacionRepository.save(
                donacion
        );

    }

    @Override
    public Optional<Donacion>
    buscarPorId(Long id) {

        return donacionRepository.findById(
                id
        );

    }

    @Override
    public Donacion actualizar(
            Long id,
            Donacion donacion
    ) {

        Donacion existente =
                donacionRepository.findById(id)
                .orElseThrow(
                        () ->
                                new RuntimeException(
                                        "Donación no encontrada"
                                )
                );

        // Si ya tiene solicitudes pendientes
        if (

                solicitudRepository
                        .existsByDonacionIdAndEstado(

                                id,

                                EstadoSolicitud.PENDIENTE
                        )

        ) {

            throw new RuntimeException(
                    "La donación ya fue solicitada."
            );

        }

        // Si ya está reservada o entregada
        if (

                existente.getEstado()
                        != EstadoDonacion.DISPONIBLE

        ) {

            throw new RuntimeException(
                    "Esta donación ya no puede modificarse."
            );

        }

        existente.setTitulo(
                donacion.getTitulo()
        );

        existente.setDescripcion(
                donacion.getDescripcion()
        );

        existente.setCantidad(
                donacion.getCantidad()
        );

        existente.setFechaVencimiento(
                donacion.getFechaVencimiento()
        );

        existente.setCategoria(
                donacion.getCategoria()
        );

        return donacionRepository.save(
                existente
        );

    }

@Override
@Transactional
public void eliminar(Long id) {

    Donacion donacion =
            donacionRepository.findById(id)
            .orElseThrow(
                    () -> new RuntimeException(
                            "Donación no encontrada"
                    )
            );

    if (

            solicitudRepository
                    .existsByDonacionIdAndEstado(
                            id,
                            EstadoSolicitud.PENDIENTE
                    )

    ) {

        throw new RuntimeException(
                "La donación tiene solicitudes."
        );

    }

    if (

            donacion.getEstado()
                    != EstadoDonacion.DISPONIBLE

    ) {

        throw new RuntimeException(
                "No se puede eliminar esta donación."
        );

    }

    // ELIMINAR SOLICITUDES RECHAZADAS
    solicitudRepository
            .deleteByDonacionIdAndEstado(
                    id,
                    EstadoSolicitud.RECHAZADA
            );

    // ELIMINAR DONACION
    donacionRepository.deleteById(id);

}

@Override
public List<Donacion>
buscarPorUsuario(Long id){

    List<Donacion> lista =
            donacionRepository
                    .findByUsuarioId(id);

    for(Donacion d : lista){

        boolean tiene =
                solicitudRepository
                        .existsByDonacionIdAndEstado(

                                d.getId(),

                                EstadoSolicitud.PENDIENTE
                        );

        d.setTieneSolicitudes(
                tiene
        );

    }

    return lista;

}

}