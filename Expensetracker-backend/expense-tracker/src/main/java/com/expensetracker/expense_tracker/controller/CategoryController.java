package com.expensetracker.expense_tracker.controller;

import com.expensetracker.expense_tracker.entity.Category;

import java.util.List;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.expensetracker.expense_tracker.repository.CategoryRepository;
import com.expensetracker.expense_tracker.repository.UserRepository;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api")
public class CategoryController {

    @Autowired
    CategoryRepository repo;

    @Autowired
    UserRepository userrepo;

    @PostMapping("/addcategory")
    public String addcategory(@RequestBody Category category, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        category.setUserId(authUserId);
        repo.save(category);
        return "added";
    }

    @GetMapping("/getallcategory/{userId}")
    public List<Category> getCategories(@PathVariable Long userId, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        if (!authUserId.equals(userId)) {
            throw new RuntimeException("Forbidden: cannot access another user's data");
        }
        return repo.findByUserIdOrderByIdDesc(authUserId);
    }

    @DeleteMapping("/deletecategory/{id}")
    public String deletecategory(@PathVariable Long id, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        Category existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return "category not found";
        }
        if (!existing.getUserId().equals(authUserId)) {
            throw new RuntimeException("Forbidden: not your category");
        }
        repo.deleteById(id);
        return "deleted";
    }
}