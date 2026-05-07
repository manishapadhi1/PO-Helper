package com.pohelper.api.insight;

import org.springframework.data.jpa.repository.JpaRepository;

interface InsightRepository extends JpaRepository<Insight, Long> {
    long countByIdentifier(String identifier);
}
