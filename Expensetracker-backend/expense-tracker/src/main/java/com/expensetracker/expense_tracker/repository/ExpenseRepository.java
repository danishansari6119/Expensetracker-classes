package com.expensetracker.expense_tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.expensetracker.expense_tracker.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    
    List<Expense> findByUserIdOrderByIdDesc(Long userId);
    

}
