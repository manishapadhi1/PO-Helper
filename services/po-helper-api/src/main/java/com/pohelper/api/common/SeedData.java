package com.pohelper.api.common;

import com.pohelper.api.epic.JiraEpic;
import com.pohelper.api.insight.Insight;
import jakarta.persistence.EntityManager;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
class SeedData implements CommandLineRunner {
    private final EntityManager entityManager;

    SeedData(EntityManager entityManager) { this.entityManager = entityManager; }

    @Override
    @Transactional
    public void run(String... args) {
        Long insights = entityManager.createQuery("select count(i) from Insight i", Long.class).getSingleResult();
        if (insights == 0) {
            seedInsight("INS-1", "customer-signal", "Users need a faster way to turn comments into epics", "Repeated Jira comments indicate PMs copy feedback manually into epic drafts.", "IUVB-101", "c-1001");
            seedInsight("INS-2", "roadmap", "Roadmap needs visibility into tracked epics", "Stakeholders want a compact roadmap grouped by epic status.", "IUVB-102", "c-1002");
            seedInsight("INS-3", "jira-create", "Epic generator should produce Jira-ready sections", "Wireframes list title, summary, why, goals, approach, KPIs, and definition of done.", "IUVB-103", "c-1003");
            seedInsight("INS-4", "ux", "Insight cards should expand inline", "The list view shows an expand affordance on each row.", "IUVB-104", "c-1004");
        }
        Long epics = entityManager.createQuery("select count(e) from JiraEpic e", Long.class).getSingleResult();
        if (epics == 0) {
            seedEpic("IUVB-101", "IUVB INT", "Automate Jira insight capture", "Tracked", "INS-1,INS-3");
            seedEpic("IUVB-102", "IUVB INT", "Create PO roadmap overview", "Discovery", "INS-2");
        }
    }

    private void seedInsight(String identifier, String tag, String title, String description, String epic, String comment) {
        Insight insight = new Insight();
        insight.setIdentifier(identifier); insight.setTag(tag); insight.setTitle(title); insight.setDescription(description);
        insight.setSourceEpicKey(epic); insight.setSourceCommentId(comment); insight.setStatus("TRACKED");
        entityManager.persist(insight);
    }

    private void seedEpic(String key, String project, String title, String status, String linked) {
        JiraEpic epic = new JiraEpic();
        epic.setJiraKey(key); epic.setProjectKey(project); epic.setTitle(title); epic.setStatus(status); epic.setLinkedInsightIds(linked);
        entityManager.persist(epic);
    }
}
