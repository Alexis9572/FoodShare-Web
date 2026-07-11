package com.foodshare.backend.service;

import com.foodshare.backend.entity.Donacion;

import java.util.List;
import java.util.Optional;

public interface DonacionService {

    List<Donacion> listar();

    Donacion guardar(Donacion donacion);

    Optional<Donacion> buscarPorId(Long id);

    Donacion actualizar(Long id, Donacion donacion);

    void eliminar(Long id);

    List<Donacion> buscarPorUsuario(Long id);
}