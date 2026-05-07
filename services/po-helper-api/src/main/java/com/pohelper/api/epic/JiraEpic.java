package com.pohelper.api.epic;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
public class JiraEpic {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String jiraKey;
    @NotBlank
    private String projectKey;
    @NotBlank
    private String title;
    private String status;
    @Column(length = 2000)
    private String linkedInsightIds;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getJiraKey() { return jiraKey; }
    public void setJiraKey(String jiraKey) { this.jiraKey = jiraKey; }
    public String getProjectKey() { return projectKey; }
    public void setProjectKey(String projectKey) { this.projectKey = projectKey; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getLinkedInsightIds() { return linkedInsightIds; }
    public void setLinkedInsightIds(String linkedInsightIds) { this.linkedInsightIds = linkedInsightIds; }
}
