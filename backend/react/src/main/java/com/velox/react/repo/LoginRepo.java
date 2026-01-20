package com.velox.react.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.velox.react.dto.Login;

public interface LoginRepo extends JpaRepository<Login, String>{

}
