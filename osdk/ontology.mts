import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8423 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIncidentReport = defineObject({
  apiName: "IncidentReport",
  displayName: "Incident Report",
  pluralDisplayName: "Incident Reports",
  description: "Clerical intake record for a public safety incident, logged for administrative tracking only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    reportTimestamp: ts(),
    severityLevel: int(),
    isResolved: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecordsRequest = defineObject({
  apiName: "RecordsRequest",
  displayName: "Public Records Request",
  pluralDisplayName: "Public Records Requests",
  description: "A formal request for access to public safety administrative records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    requestDate: ts(),
    scopeDescription: str(),
    status: str(),
    processingDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceSchedule = defineObject({
  apiName: "ResourceSchedule",
  displayName: "Resource Schedule",
  pluralDisplayName: "Resource Schedules",
  description: "Non-tactical scheduling record for facilities and equipment allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceType: str(),
    allocationDate: ts(),
    durationHours: dbl(),
    isActive: bool(),
    assignedUnit: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyFlag = defineObject({
  apiName: "AnomalyFlag",
  displayName: "Statistical Anomaly Flag",
  pluralDisplayName: "Statistical Anomaly Flags",
  description: "Automatically generated flag for statistical outliers requiring human analyst review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagSource: str(),
    detectionTimestamp: ts(),
    confidenceScore: dbl(),
    isEscalated: bool(),
    anomalyCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "Immutable record of administrative actions for compliance and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentity: str(),
    actionTimestamp: ts(),
    actionType: str(),
    governorApproval: bool(),
    complianceTag: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernorPolicy = defineObject({
  apiName: "SafetyGovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "Policy definition governing what the administrative actor is permitted to do.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    allowedActions: str(),
    forbiddenActions: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidentHasAuditEntry = defineLink({
  apiName: "incidentHasAuditEntry",
  one: {
    object: objIncidentReport,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditEntry,
    metadata: {
      apiName: "incidentReport",
      displayName: "incidentReport",
      pluralDisplayName: "incidentReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsRequestReferencesIncident = defineLink({
  apiName: "recordsRequestReferencesIncident",
  one: {
    object: objRecordsRequest,
    metadata: {
      apiName: "referencedIncidents",
      displayName: "referencedIncidents",
      pluralDisplayName: "referencedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentReport,
    metadata: {
      apiName: "recordsRequest",
      displayName: "recordsRequest",
      pluralDisplayName: "recordsRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResourceScheduleLinkedToAnomaly = defineLink({
  apiName: "resourceScheduleLinkedToAnomaly",
  one: {
    object: objResourceSchedule,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "resourceSchedule",
      displayName: "resourceSchedule",
      pluralDisplayName: "resourceSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsAudit = defineLink({
  apiName: "governorPolicyGovernsAudit",
  one: {
    object: objSafetyGovernorPolicy,
    metadata: {
      apiName: "governedAuditEntries",
      displayName: "governedAuditEntries",
      pluralDisplayName: "governedAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnomalyFlagEscalatedToRecordsRequest = defineLink({
  apiName: "anomalyFlagEscalatedToRecordsRequest",
  one: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "escalationRequests",
      displayName: "escalationRequests",
      pluralDisplayName: "escalationRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecordsRequest,
    metadata: {
      apiName: "anomalyFlag",
      displayName: "anomalyFlag",
      pluralDisplayName: "anomalyFlag",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogIncidentReport = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "log-incident-report",
  displayName: "Log Incident Report",
  description: "Creates a new clerical incident report record under governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    reportTimestamp: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessRecordsRequest = defineCreateObjectAction({
  objectType: objRecordsRequest,
  apiName: "process-records-request",
  displayName: "Process Records Request",
  description: "Advances the processing status of a public records request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    requestDate: reqTs(),
    scopeDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateResource = defineCreateObjectAction({
  objectType: objResourceSchedule,
  apiName: "allocate-resource",
  displayName: "Allocate Resource",
  description: "Creates or updates a non-tactical resource scheduling entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceType: reqStr(),
    allocationDate: reqTs(),
    durationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStatisticalAnomaly = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "flag-statistical-anomaly",
  displayName: "Flag Statistical Anomaly",
  description: "Records a detected statistical anomaly for human analyst escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagSource: reqStr(),
    detectionTimestamp: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit trail entry for any administrative action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorIdentity: reqStr(),
    actionTimestamp: reqTs(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objSafetyGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies the allowed or forbidden action lists in a governor policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    allowedActions: reqStr(),
    forbiddenActions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
