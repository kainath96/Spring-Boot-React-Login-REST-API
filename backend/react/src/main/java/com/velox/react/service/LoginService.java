package com.velox.react.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.velox.react.dao.LoginDao;
import com.velox.react.dto.Login;

@Service
public class LoginService {
	
	@Autowired
	private LoginDao dao;
	
	public String saveLogin(Login login) {
		return dao.saveLogin(login);
	}

}
