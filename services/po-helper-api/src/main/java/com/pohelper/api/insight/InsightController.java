package com.pohelper.api.insight;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/insights")
class InsightController {
    private final InsightRepository repository;

    InsightController(InsightRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    List<Insight> list() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    Insight get(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Insight create(@Valid @RequestBody Insight insight) {
        if (insight.getIdentifier() == null || insight.getIdentifier().isBlank()) {
            insight.setIdentifier("INS-" + (repository.count() + 1));
        }
        return repository.save(insight);
    }
}
