export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-chn-advertising" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chnadvertisingreview" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166ChnAdve" as const;
export const ONTOLOGY_DISPLAY_NAME = "China Advertising Pre-Publication Review" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166 CHN advertising pre-publication review and internet-advertising conformance governance, covering campaigns, compliance checks, approvals, and regulatory registry entries." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chn-advertising-review-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdCampaign": "entityId",
  "ComplianceCheck": "entityId",
  "ApprovalRecord": "entityId",
  "RegulatoryRegistryEntry": "entityId",
  "ReviewPhase": "entityId",
  "AdvertisingEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-campaign-for-review": {
    "objectType": "AdCampaign",
    "primaryKey": "entityId"
  },
  "approve-campaign": {
    "objectType": "AdCampaign",
    "primaryKey": "entityId"
  },
  "reject-campaign": {
    "objectType": "AdCampaign",
    "primaryKey": "entityId"
  },
  "register-registry-entry": {
    "objectType": "RegulatoryRegistryEntry",
    "primaryKey": "entityId"
  },
  "advance-review-phase": {
    "objectType": "ReviewPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
