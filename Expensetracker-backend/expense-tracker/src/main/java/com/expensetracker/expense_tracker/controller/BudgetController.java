package com.expensetracker.expense_tracker.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.expensetracker.expense_tracker.entity.Budget;
import com.expensetracker.expense_tracker.repository.BudgetRepository;
import com.expensetracker.expense_tracker.repository.UserRepository;
import java.util.List;

@RestController
@RequestMapping("/api")
public class BudgetController {

    @Autowired
    BudgetRepository repo;

    @Autowired
    UserRepository userRepo;

    @PostMapping("/addbudget")
    public String addBudget(@RequestBody Budget budget, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        budget.setUserId(authUserId);
        repo.save(budget);
        return "added";
    }

    @GetMapping("/getallbudgets/{userId}")
    public List<Budget> getAllBudgets(@PathVariable Long userId, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        if (!authUserId.equals(userId)) {
            throw new RuntimeException("Forbidden: cannot access another user's data");
        }
        return repo.findByUserIdOrderByIdDesc(authUserId);
    }

    @PutMapping("/updatebudget/{id}")
    public String updateBudget(@PathVariable Long id, @RequestBody Budget updatedBudget, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        Budget existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return "not found";
        }
        if (!existing.getUserId().equals(authUserId)) {
            throw new RuntimeException("Forbidden: not your budget");
        }
        existing.setCategory(updatedBudget.getCategory());
        existing.setAmount(updatedBudget.getAmount());
        existing.setMonth(updatedBudget.getMonth());
        existing.setYear(updatedBudget.getYear());

        repo.save(existing);
        return "updated";
    }

    @DeleteMapping("/deletebudget/{id}")
    public String deleteBudget(@PathVariable Long id, HttpServletRequest request) {
        Long authUserId = (Long) request.getAttribute("authUserId");
        Budget existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return "not found";
        }
        if (!existing.getUserId().equals(authUserId)) {
            throw new RuntimeException("Forbidden: not your budget");
        }
        repo.deleteById(id);
        return "deleted";
    }
}