package com.foodshare.backend.repository;

import com.foodshare.backend.entity.Donacion;
import com.foodshare.backend.entity.EstadoDonacion;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;



public interface DonacionRepository
        extends JpaRepository<Donacion, Long> {

    List<Donacion> findByUsuarioId(Long id);
    
long countByEstado(
        EstadoDonacion estado
);
List<Donacion>
findTop5ByOrderByIdDesc();
}