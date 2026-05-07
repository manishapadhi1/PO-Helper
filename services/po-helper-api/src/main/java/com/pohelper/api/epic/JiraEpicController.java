package com.pohelper.api.epic;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/epics")
class JiraEpicController {
    private final JiraEpicRepository repository;

    JiraEpicController(JiraEpicRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    List<JiraEpic> list() {
        return repository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    JiraEpic create(@Valid @RequestBody JiraEpic epic) {
        return repository.save(epic);
    }
}
