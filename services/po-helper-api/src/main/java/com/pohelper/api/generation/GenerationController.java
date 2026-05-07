package com.pohelper.api.generation;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/generate")
class GenerationController {
    private final EpicDraftService service;

    GenerationController(EpicDraftService service) {
        this.service = service;
    }

    @PostMapping("/epic")
    EpicDraft generateEpic(@Valid @RequestBody GenerateRequest request) {
        return service.generate(request);
    }
}
