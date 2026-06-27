package com.expensetracker.expense_tracker.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.expensetracker.expense_tracker.entity.users;

public interface UserRepository extends JpaRepository<users, Long> {

    users findByEmail(String email);

}