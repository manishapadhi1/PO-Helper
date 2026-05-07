package com.pohelper.api.epic;

import org.springframework.data.jpa.repository.JpaRepository;

interface JiraEpicRepository extends JpaRepository<JiraEpic, Long> {
}
