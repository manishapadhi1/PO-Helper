package com.pohelper.api.generation;

import java.util.List;

public record EpicDraft(
        String title,
        String summary,
        String summaryWithWhy,
        List<String> goals,
        List<String> approach,
        List<String> kpis,
        List<String> definitionOfDone,
        String copyPasteText
) {}
