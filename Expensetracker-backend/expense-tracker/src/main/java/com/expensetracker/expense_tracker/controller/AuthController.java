package com.expensetracker.expense_tracker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.expensetracker.expense_tracker.entity.users;
import com.expensetracker.expense_tracker.repository.UserRepository;
import com.expensetracker.expense_tracker.Util.JwtUtil;

import java.util.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    UserRepository repo;

    @Autowired
    JwtUtil jwtUtil; 

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> req) {
        String email = req.get("email");
        String password = req.get("password");

        users user = repo.findByEmail(email);
        Map<String, Object> response = new HashMap<>();

        if (user == null) {
            response.put("status", "error");
            response.put("message", "user not found");
            return response;
        }

        if (!user.getPassword().equals(password)) {
            response.put("status", "error");
            response.put("message", "incorrect credentials");
            return response;
        }

        // ✅ Generate JWT token carrying email, userId, fullName
        String token = jwtUtil.generateToken(user.getEmail(), user.getId(), user.getFullName());

        response.put("status", "success");
        response.put("token", token); // ✅ send token to frontend
        response.put("userId", user.getId());
        response.put("fullName", user.getFullName());
        response.put("email", user.getEmail());
        return response;
    }

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody users user) {
        Map<String, Object> response = new HashMap<>();

        if (repo.findByEmail(user.getEmail()) != null) {
            response.put("status", "error");
            response.put("message", "user already exists");
            return response;
        }

        repo.save(user);
        response.put("status", "success");
        response.put("message", "user added successfully");
        return response;
    }
}