export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8423" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-842-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.publicsafetyadminops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8423" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Safety Administrative Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8423 administrative back-office operations: incident intake, records requests, resource scheduling, anomaly flagging, and audit trail under governor-gated actor control." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/public-safety-admin-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncidentReport": "entityId",
  "RecordsRequest": "entityId",
  "ResourceSchedule": "entityId",
  "AnomalyFlag": "entityId",
  "AuditEntry": "entityId",
  "SafetyGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-incident-report": {
    "objectType": "IncidentReport",
    "primaryKey": "entityId"
  },
  "process-records-request": {
    "objectType": "RecordsRequest",
    "primaryKey": "entityId"
  },
  "allocate-resource": {
    "objectType": "ResourceSchedule",
    "primaryKey": "entityId"
  },
  "flag-statistical-anomaly": {
    "objectType": "AnomalyFlag",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditEntry",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "SafetyGovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
