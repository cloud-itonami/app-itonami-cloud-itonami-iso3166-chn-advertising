import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCampaignForReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advertiserEntityId: {
      displayName: 'AdvertiserEntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a new advertising campaign for pre-publication review, triggering the compliance governor evaluation pipeline.
   */
  export interface Params {
    readonly advertiserEntityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new advertising campaign for pre-publication review, triggering the compliance governor evaluation pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCampaignForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCampaignForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new advertising campaign for pre-publication review, triggering the compliance governor evaluation pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advertiserEntityId]
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCampaignForReview extends ActionDefinition<submitCampaignForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCampaignForReview';
    description: 'Submit a new advertising campaign for pre-publication review, triggering the compliance governor evaluation pipeline.';
    displayName: 'Submit Campaign for Review';
    modifiedEntities: {
      AdCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCampaignForReview.ParamsDefinition;
    rid: 'ri.action.submit-campaign-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-campaign-for-review';

    signatures: submitCampaignForReview.Signatures;
  };
  apiName: 'submitCampaignForReview';
  type: 'action';
  unsanitizedApiName: 'submit-campaign-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCampaignForReview: submitCampaignForReview = {
  apiName: 'submitCampaignForReview',
  type: 'action',
  unsanitizedApiName: 'submit-campaign-for-review',
  osdkMetadata: $osdkMetadata,
};
