package com.foodshare.backend.controller;


import com.foodshare.backend.entity.Solicitud;
import com.foodshare.backend.service.SolicitudService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/solicitudes")
@CrossOrigin(origins = "http://localhost:5173")
public class SolicitudController {


    private final SolicitudService solicitudService;



    public SolicitudController(
            SolicitudService solicitudService
    ){

        this.solicitudService =
                solicitudService;

    }



    @GetMapping
    public List<Solicitud> listar(){

        return solicitudService.listar();

    }




    @GetMapping("/usuario/{id}")
    public List<Solicitud> porUsuario(
            @PathVariable Long id
    ){

        return solicitudService
                .buscarPorUsuario(id);

    }




    @GetMapping("/donante/{id}")
    public List<Solicitud> porDonante(
            @PathVariable Long id
    ){

        return solicitudService
                .buscarPorDonante(id);

    }





    @PostMapping
    public Solicitud guardar(
            @RequestBody Solicitud solicitud
    ){

        return solicitudService.guardar(
                solicitud
        );

    }





    @PutMapping("/{id}")
    public Solicitud actualizar(
            @PathVariable Long id,
            @RequestBody Solicitud solicitud
    ){

        return solicitudService.actualizar(
                id,
                solicitud
        );

    }






    @DeleteMapping("/{id}")
    public void eliminar(
            @PathVariable Long id
    ){

        solicitudService.eliminar(id);

    }







    // DONANTE ACEPTA LA SOLICITUD

    @PutMapping("/{id}/aceptar")
    public Solicitud aceptar(
            @PathVariable Long id
    ){

        return solicitudService.aceptar(id);

    }







    // DONANTE RECHAZA LA SOLICITUD

    @PutMapping("/{id}/rechazar")
    public Solicitud rechazar(
            @PathVariable Long id
    ){

        return solicitudService.rechazar(id);

    }







    // DONANTE CONFIRMA QUE YA ENTREGÓ FÍSICAMENTE

    @PutMapping("/{id}/marcar-entrega")
    public Solicitud marcarEntrega(
            @PathVariable Long id
    ){

        return solicitudService
                .marcarEntrega(id);

    }


    // ORGANIZACIÓN CONFIRMA QUE RECIBIÓ

    @PutMapping("/{id}/confirmar-recepcion")
    public Solicitud confirmarRecepcion(
            @PathVariable Long id
    ){

        return solicitudService
                .confirmarRecepcion(id);

    }







    @GetMapping("/existe")
    public boolean existe(
            @RequestParam Long usuarioId,
            @RequestParam Long donacionId
    ){

        return solicitudService
                .existeSolicitud(
                        usuarioId,
                        donacionId
                );

    }

    


}