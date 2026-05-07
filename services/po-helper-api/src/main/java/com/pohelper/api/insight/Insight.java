package com.pohelper.api.insight;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
public class Insight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String identifier;
    @NotBlank
    private String tag;
    @NotBlank
    private String title;
    @Column(length = 4000)
    private String description;
    private String sourceEpicKey;
    private String sourceCommentId;
    private String status = "NEW";
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();

    @PreUpdate
    void markUpdated() { this.updatedAt = Instant.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getIdentifier() { return identifier; }
    public void setIdentifier(String identifier) { this.identifier = identifier; }
    public String getTag() { return tag; }
    public void setTag(String tag) { this.tag = tag; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSourceEpicKey() { return sourceEpicKey; }
    public void setSourceEpicKey(String sourceEpicKey) { this.sourceEpicKey = sourceEpicKey; }
    public String getSourceCommentId() { return sourceCommentId; }
    public void setSourceCommentId(String sourceCommentId) { this.sourceCommentId = sourceCommentId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
