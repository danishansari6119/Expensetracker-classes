package com.expensetracker.expense_tracker.controller;

import java.util.List;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.expensetracker.expense_tracker.entity.Expense;
import com.expensetracker.expense_tracker.repository.ExpenseRepository;
import com.expensetracker.expense_tracker.repository.UserRepository;

@RestController
@RequestMapping("/api")
public class ExpenseController {

    @Autowired
    ExpenseRepository repo;

    @Autowired
    UserRepository userRepo;

    @PostMapping("/addexpense")
    public String addexpense(@RequestBody Expense expense, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        expense.setUserId(authUserId);
        repo.save(expense);
        return "Expense added";
    }

    @GetMapping("/getallexpenses/{userId}")
    public List<Expense> getallexpense(@PathVariable Long userId, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        if (!authUserId.equals(userId)) {
            throw new RuntimeException("Forbidden: cannot access another user's data");
        }
        return repo.findByUserIdOrderByIdDesc(authUserId);
    }

    @PutMapping("/updateexpense/{id}")
    public String updateExpense(@PathVariable Long id, @RequestBody Expense updatedExpense,
            HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        Expense existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return "not found";
        }
        if (!existing.getUserId().equals(authUserId)) {
            throw new RuntimeException("Forbidden: not your expense");
        }
        existing.setExpense(updatedExpense.getExpense());
        existing.setCategory(updatedExpense.getCategory());
        existing.setPaymentMethod(updatedExpense.getPaymentMethod());
        existing.setAmount(updatedExpense.getAmount());
        existing.setDate(updatedExpense.getDate());
        existing.setNotes(updatedExpense.getNotes());

        repo.save(existing);
        return "updated";
    }

    @DeleteMapping("/deleteexpense/{id}")
    public String deleteExpense(@PathVariable Long id, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        Expense existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return "not found";
        }
        if (!existing.getUserId().equals(authUserId)) {
            throw new RuntimeException("Forbidden: not your expense");
        }
        repo.deleteById(id);
        return "deleted";
    }
}