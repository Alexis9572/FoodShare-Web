package com.foodshare.backend.service.impl;

import com.foodshare.backend.entity.Donacion;
import com.foodshare.backend.entity.EstadoDonacion;
import com.foodshare.backend.entity.EstadoSolicitud;
import com.foodshare.backend.entity.Solicitud;
import com.foodshare.backend.repository.DonacionRepository;
import com.foodshare.backend.repository.SolicitudRepository;
import com.foodshare.backend.service.SolicitudService;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
public class SolicitudServiceImpl implements SolicitudService {

        

    private final DonacionRepository
        donacionRepository;

    private final SolicitudRepository solicitudRepository;

public SolicitudServiceImpl(

        SolicitudRepository solicitudRepository,

        DonacionRepository donacionRepository

){

    this.solicitudRepository =
            solicitudRepository;

    this.donacionRepository =
            donacionRepository;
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

    @Override
public List<Solicitud>
buscarPorUsuario(Long id) {

    return solicitudRepository
            .findByUsuarioId(id);

}

@Override
public List<Solicitud>
buscarPorDonante(Long id) {

    return solicitudRepository
            .findByDonacionUsuarioId(id);

}
@Override
public Solicitud aceptar(Long id){

    Solicitud solicitud =
            solicitudRepository.findById(id)
            .orElseThrow();

    solicitud.setEstado(
            EstadoSolicitud.ACEPTADA
    );

    Donacion donacion =
            solicitud.getDonacion();

    donacion.setEstado(
            EstadoDonacion.RESERVADA
    );

    donacionRepository.save(
            donacion
    );

    return solicitudRepository.save(
            solicitud
    );
    
}

@Override
@Transactional
public Solicitud rechazar(Long id){

    Solicitud solicitud =
            solicitudRepository
                    .findById(id)
                    .orElseThrow();

    solicitud.setEstado(
            EstadoSolicitud.RECHAZADA
    );

    solicitudRepository.save(
            solicitud
    );

    Donacion donacion =
            solicitud.getDonacion();

    boolean tieneSolicitudesActivas =

            solicitudRepository
                    .existsByDonacionIdAndEstadoNot(
                            donacion.getId(),
                            EstadoSolicitud.RECHAZADA
                    );

    if(!tieneSolicitudesActivas){

        donacion.setEstado(
                EstadoDonacion.DISPONIBLE
        );

        donacion.setTieneSolicitudes(
                false
        );

        donacionRepository.save(
                donacion
        );
    }

    return solicitud;
}
@Override
public Solicitud marcarEntrega(Long id){

        System.out.println("SE EJECUTO MARCAR ENTREGA");


    Solicitud solicitud =
            solicitudRepository
            .findById(id)
            .orElseThrow(
                () -> new RuntimeException(
                    "Solicitud no encontrada"
                )
            );


    if(
        solicitud.getEstado()
        != EstadoSolicitud.ACEPTADA
    ){

        throw new RuntimeException(
            "La solicitud debe estar aceptada."
        );

    }


    Donacion donacion =
            solicitud.getDonacion();



    if(
        donacion.getEstado()
        != EstadoDonacion.RESERVADA
    ){

        throw new RuntimeException(
            "La donación no está reservada."
        );

    }



    donacion.setEstado(
            EstadoDonacion.EN_ENTREGA
    );


    donacionRepository.save(
            donacion
    );


    return solicitudRepository.save(
            solicitud
    );

}
@Override
@Transactional
public Solicitud confirmarRecepcion(Long id){

    System.out.println(
            "SE EJECUTO CONFIRMAR RECEPCION"
    );

    Solicitud solicitud =
            solicitudRepository
                    .findById(id)
                    .orElseThrow(
                            () -> new RuntimeException(
                                    "Solicitud no encontrada"
                            )
                    );

    System.out.println(
            "Solicitud encontrada: "
            + solicitud.getId()
    );

    Donacion donacion =
            solicitud.getDonacion();

    System.out.println(
            "Estado donacion: "
            + donacion.getEstado()
    );

    if(
            donacion.getEstado()
            != EstadoDonacion.EN_ENTREGA
    ){

        System.out.println(
                "NO ESTA EN ENTREGA"
        );

        throw new RuntimeException(
                "La donación todavía no está en entrega."
        );

    }

    donacion.setEstado(
            EstadoDonacion.ENTREGADA
    );

    donacionRepository.saveAndFlush(
            donacion
    );

    System.out.println(
            "Donacion guardada"
    );

    solicitud.setEstado(
            EstadoSolicitud.CONFIRMADA
    );

    solicitud.setFechaConfirmacion(
            LocalDateTime.now()
    );

    System.out.println(
            "Estado solicitud antes save: "
            + solicitud.getEstado()
    );

    Solicitud guardada =
            solicitudRepository.saveAndFlush(
                    solicitud
            );

    System.out.println(
            "Estado solicitud guardada: "
            + guardada.getEstado()
    );

    return guardada;
}

@Override
public boolean existeSolicitud(
        Long usuarioId,
        Long donacionId
){

    return solicitudRepository
            .existsByUsuario_IdAndDonacion_IdAndEstadoNot(
                    usuarioId,
                    donacionId,
                    EstadoSolicitud.RECHAZADA
            );
}
}