package com.foodshare.backend.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "solicitudes")
public class Solicitud {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(length = 300)
    private String observacion;


    private LocalDateTime fechaSolicitud;


    private LocalDateTime fechaConfirmacion;


    @Enumerated(EnumType.STRING)
    private EstadoSolicitud estado;


    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;


    @ManyToOne
    @JoinColumn(name = "donacion_id")
    private Donacion donacion;



    public Solicitud() {

        this.fechaSolicitud =
                LocalDateTime.now();

        this.estado =
                EstadoSolicitud.PENDIENTE;

    }



    public Long getId() {
        return id;
    }



    public String getObservacion() {
        return observacion;
    }


    public void setObservacion(String observacion) {
        this.observacion = observacion;
    }



    public LocalDateTime getFechaSolicitud() {

        return fechaSolicitud;

    }



    public LocalDateTime getFechaConfirmacion() {

        return fechaConfirmacion;

    }



    public void setFechaConfirmacion(
            LocalDateTime fechaConfirmacion
    ){

        this.fechaConfirmacion =
                fechaConfirmacion;

    }



    public EstadoSolicitud getEstado() {

        return estado;

    }



    public void setEstado(
            EstadoSolicitud estado
    ){

        this.estado = estado;

    }



    public Usuario getUsuario() {

        return usuario;

    }



    public void setUsuario(
            Usuario usuario
    ){

        this.usuario = usuario;

    }



    public Donacion getDonacion() {

        return donacion;

    }



    public void setDonacion(
            Donacion donacion
    ){

        this.donacion = donacion;

    }

}