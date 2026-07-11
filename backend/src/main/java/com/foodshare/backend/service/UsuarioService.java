package com.foodshare.backend.service;

import com.foodshare.backend.entity.Usuario;

import java.util.List;
import java.util.Optional;

public interface UsuarioService {

    List<Usuario> listar();

    Usuario guardar(Usuario usuario);

    Optional<Usuario> buscarPorId(Long id);

    Usuario actualizar(Long id, Usuario usuario);

    void eliminar(Long id);

Optional<Usuario> login(
        String correo,
        String password
);

}