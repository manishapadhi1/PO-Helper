package com.pohelper.api;

import com.pohelper.api.generation.EpicDraftService;
import com.pohelper.api.generation.GenerateRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:sqlite:file:memdb1?mode=memory&cache=shared",
        "spring.jpa.hibernate.ddl-auto=create-drop"
})
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PoHelperApiApplicationTests {
    @Autowired MockMvc mockMvc;
    @Autowired EpicDraftService draftService;

    @Test
    void listsSeededInsights() throws Exception {
        mockMvc.perform(get("/api/insights"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].identifier").value("INS-1"));
    }

    @Test
    void generatesEpicDraft() throws Exception {
        mockMvc.perform(post("/api/generate/epic")
                        .contentType("application/json")
                        .content("{\"template\":\"standard\",\"prompt\":\"Improve onboarding\",\"projectKey\":\"IUVB INT\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.copyPasteText").exists())
                .andExpect(jsonPath("$.title").value("Improve onboarding"));
    }

    @Test
    void serviceIncludesDefinitionOfDone() {
        var draft = draftService.generate(new GenerateRequest("standard", "Reduce manual Jira work", "IUVB INT"));
        assertThat(draft.definitionOfDone()).isNotEmpty();
        assertThat(draft.copyPasteText()).contains("Definition of done");
    }
}
