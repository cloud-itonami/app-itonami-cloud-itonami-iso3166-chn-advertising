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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-chn-advertising under ADR-2608130100 and ADR-0093.",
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

export const objAdCampaign = defineObject({
  apiName: "AdCampaign",
  displayName: "Advertising Campaign",
  pluralDisplayName: "Advertising Campaigns",
  description: "An advertising campaign submitted for pre-publication review under Chinese advertising regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    campaignName: str(),
    productCategory: str(),
    advertiserEntityId: str(),
    submissionTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Compliance Check",
  pluralDisplayName: "Compliance Checks",
  description: "A single regulatory compliance check evaluated by the ad-review compliance governor against advertising rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkId: str(),
    checkCode: str(),
    severity: str(),
    isPassed: bool(),
    evaluationTimestamp: ts(),
    detailMessage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRecord = defineObject({
  apiName: "ApprovalRecord",
  displayName: "Approval Record",
  pluralDisplayName: "Approval Records",
  description: "An approval or rejection decision made by a human approver on a campaign or compliance check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalId: str(),
    approverId: str(),
    decision: str(),
    decisionTimestamp: ts(),
    rationale: str(),
    isOverride: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRegistryEntry = defineObject({
  apiName: "RegulatoryRegistryEntry",
  displayName: "Regulatory Registry Entry",
  pluralDisplayName: "Regulatory Registry Entrys",
  description: "A registry entry mapping product categories to Chinese advertising regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    categoryCode: str(),
    regulationReference: str(),
    requiresPreApproval: bool(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewPhase = defineObject({
  apiName: "ReviewPhase",
  displayName: "Review Phase",
  pluralDisplayName: "Review Phases",
  description: "A phase in the advertising review workflow (e.g. intake, evaluation, approval, publication).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    enteredAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvertisingEntity = defineObject({
  apiName: "AdvertisingEntity",
  displayName: "Advertising Entity",
  pluralDisplayName: "Advertising Entitys",
  description: "An advertising operator, agency, or brand registered in the system for placing advertisements in the Chinese market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    registrationNumber: str(),
    jurisdictionCode: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasComplianceChecks = defineLink({
  apiName: "campaignHasComplianceChecks",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasApprovalRecords = defineLink({
  apiName: "campaignHasApprovalRecords",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalRecord,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceCheckMapsToRegistryEntry = defineLink({
  apiName: "complianceCheckMapsToRegistryEntry",
  one: {
    object: objComplianceCheck,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRegistryEntry,
    metadata: {
      apiName: "complianceCheck",
      displayName: "complianceCheck",
      pluralDisplayName: "complianceCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignTraversesPhases = defineLink({
  apiName: "campaignTraversesPhases",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewPhase,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvertisingEntityOwnsCampaigns = defineLink({
  apiName: "advertisingEntityOwnsCampaigns",
  one: {
    object: objAdvertisingEntity,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdCampaign,
    metadata: {
      apiName: "advertisingEntity",
      displayName: "advertisingEntity",
      pluralDisplayName: "advertisingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitCampaignForReview = defineCreateObjectAction({
  objectType: objAdCampaign,
  apiName: "submit-campaign-for-review",
  displayName: "Submit Campaign for Review",
  description: "Submit a new advertising campaign for pre-publication review, triggering the compliance governor evaluation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignName: reqStr(),
    productCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCampaign = defineCreateObjectAction({
  objectType: objAdCampaign,
  apiName: "approve-campaign",
  displayName: "Approve Campaign",
  description: "Record a human approval decision on a campaign. Cannot override HARD compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignName: reqStr(),
    productCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectCampaign = defineCreateObjectAction({
  objectType: objAdCampaign,
  apiName: "reject-campaign",
  displayName: "Reject Campaign",
  description: "Record a rejection decision on a campaign with mandatory rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignName: reqStr(),
    productCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRegistryEntry = defineCreateObjectAction({
  objectType: objRegulatoryRegistryEntry,
  apiName: "register-registry-entry",
  displayName: "Register Regulatory Entry",
  description: "Add or update a regulatory registry entry mapping a product category to advertising requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    categoryCode: reqStr(),
    regulationReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceReviewPhase = defineCreateObjectAction({
  objectType: objReviewPhase,
  apiName: "advance-review-phase",
  displayName: "Advance Review Phase",
  description: "Mark a review phase as completed and advance the campaign to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
