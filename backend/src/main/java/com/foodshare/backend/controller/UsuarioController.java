package com.foodshare.backend.controller;

import com.foodshare.backend.entity.Usuario;
import com.foodshare.backend.service.UsuarioService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public List<Usuario> listar() {
        return usuarioService.listar();
    }

    @PostMapping
    public Usuario guardar(@RequestBody Usuario usuario) {
        return usuarioService.guardar(usuario);
    }

    @PutMapping("/{id}")
    public Usuario actualizar(@PathVariable Long id, @RequestBody Usuario usuario) {
        return usuarioService.actualizar(id, usuario);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        usuarioService.eliminar(id);
    }
@PostMapping("/login")
public Usuario login(
        @RequestBody Usuario usuario
) {

    return usuarioService
            .login(
                    usuario.getCorreo(),
                    usuario.getPassword()
            )
            .orElseThrow(() ->
                    new RuntimeException(
                            "Credenciales incorrectas"
                    )
            );

}
}