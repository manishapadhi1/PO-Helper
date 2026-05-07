const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const fallbackInsights = [
  { id: 1, identifier: 'INS-1', tag: 'customer-signal', title: 'Users need a faster way to turn comments into epics', description: 'Repeated Jira comments indicate PMs copy feedback manually into epic drafts.', sourceEpicKey: 'IUVB-101', sourceCommentId: 'c-1001', status: 'TRACKED' },
  { id: 2, identifier: 'INS-2', tag: 'roadmap', title: 'Roadmap needs visibility into tracked epics', description: 'Stakeholders want a compact roadmap grouped by epic status.', sourceEpicKey: 'IUVB-102', sourceCommentId: 'c-1002', status: 'TRACKED' },
  { id: 3, identifier: 'INS-3', tag: 'jira-create', title: 'Epic generator should produce Jira-ready sections', description: 'Wireframes list title, summary, why, goals, approach, KPIs, and definition of done.', sourceEpicKey: 'IUVB-103', sourceCommentId: 'c-1003', status: 'TRACKED' },
  { id: 4, identifier: 'INS-4', tag: 'ux', title: 'Insight cards should expand inline', description: 'The list view shows an expand affordance on each row.', sourceEpicKey: 'IUVB-104', sourceCommentId: 'c-1004', status: 'TRACKED' }
];

const fallbackEpics = [
  { id: 1, jiraKey: 'IUVB-101', projectKey: 'IUVB INT', title: 'Automate Jira insight capture', status: 'Tracked', linkedInsightIds: 'INS-1,INS-3' },
  { id: 2, jiraKey: 'IUVB-102', projectKey: 'IUVB INT', title: 'Create PO roadmap overview', status: 'Discovery', linkedInsightIds: 'INS-2' }
];

async function getJson(path, fallback) {
  try {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch {
    return fallback;
  }
}

export function fetchInsights() { return getJson('/insights', fallbackInsights); }
export function fetchEpics() { return getJson('/epics', fallbackEpics); }

export async function generateEpic(payload) {
  try {
    const response = await fetch(`${API_BASE}/generate/epic`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch {
    const title = payload.prompt || 'New Jira epic';
    return {
      title,
      copyPasteText: `Title: ${title}\n\nSummary: Create an epic for ${title}.\n\nSummary with why: Turn tracked insights into a delivery-ready Jira epic.\n\nGoals:\n- Clarify outcome\n- Link insights\n\nApproach:\n- Review signals\n- Slice delivery\n\nKPIs:\n- Epic ready for grooming\n\nDefinition of done:\n- Acceptance criteria are ready`
    };
  }
}
