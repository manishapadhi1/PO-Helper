package com.pohelper.api.generation;

import jakarta.validation.constraints.NotBlank;

public record GenerateRequest(@NotBlank String template, @NotBlank String prompt, String projectKey) {}
