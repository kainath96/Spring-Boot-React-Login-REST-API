package com.velox.react.dao;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.velox.react.dto.Login;
import com.velox.react.repo.LoginRepo;

@Repository
public class LoginDao {
	
	@Autowired
	private LoginRepo repo;

	public String saveLogin(Login login) {
		repo.save(login);
		return "Hiiiii"+" " + login.getUsername();
	}

}
