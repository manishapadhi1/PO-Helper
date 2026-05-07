package com.pohelper.api.generation;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EpicDraftService {
    public EpicDraft generate(GenerateRequest request) {
        String project = request.projectKey() == null || request.projectKey().isBlank() ? "IUVB INT" : request.projectKey();
        String normalized = request.prompt().trim().replaceAll("\\s+", " ");
        String title = normalized.length() > 72 ? normalized.substring(0, 69) + "..." : normalized;
        String summary = "Create an epic for " + normalized + " in project " + project + ".";
        String why = "This epic captures customer/product insight and turns it into a trackable Jira delivery item.";
        List<String> goals = List.of("Clarify the user and business outcome", "Link supporting insights", "Make delivery scope testable");
        List<String> approach = List.of("Review tracked insights", "Agree MVP boundaries", "Slice implementation into incremental stories");
        List<String> kpis = List.of("Epic ready for grooming", "All acceptance criteria reviewed", "Linked insights have identifiers");
        List<String> dod = List.of("Title and summary are approved", "Goals and KPIs are documented", "Stories can be created from the epic");
        String text = "Title: " + title + "\n\nSummary: " + summary + "\n\nSummary with why: " + why +
                "\n\nGoals:\n- " + String.join("\n- ", goals) +
                "\n\nApproach:\n- " + String.join("\n- ", approach) +
                "\n\nKPIs:\n- " + String.join("\n- ", kpis) +
                "\n\nDefinition of done:\n- " + String.join("\n- ", dod);
        return new EpicDraft(title, summary, why, goals, approach, kpis, dod, text);
    }
}
