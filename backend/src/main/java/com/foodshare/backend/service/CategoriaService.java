package com.foodshare.backend.service;

import com.foodshare.backend.entity.Categoria;

import java.util.List;
import java.util.Optional;

public interface CategoriaService {

    List<Categoria> listar();

    Categoria guardar(Categoria categoria);

    Optional<Categoria> buscarPorId(Long id);

    Categoria actualizar(Long id, Categoria categoria);

    void eliminar(Long id);

}