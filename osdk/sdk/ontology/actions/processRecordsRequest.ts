import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processRecordsRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    processingDays: {
      displayName: 'ProcessingDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requesterName: {
      displayName: 'RequesterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeDescription: {
      displayName: 'ScopeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Advances the processing status of a public records request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly processingDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly scopeDescription: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the processing status of a public records request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processRecordsRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processRecordsRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the processing status of a public records request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [processingDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"string">} scopeDescription
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processRecordsRequest extends ActionDefinition<processRecordsRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processRecordsRequest';
    description: 'Advances the processing status of a public records request.';
    displayName: 'Process Records Request';
    modifiedEntities: {
      RecordsRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: processRecordsRequest.ParamsDefinition;
    rid: 'ri.action.process-records-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-records-request';

    signatures: processRecordsRequest.Signatures;
  };
  apiName: 'processRecordsRequest';
  type: 'action';
  unsanitizedApiName: 'process-records-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const processRecordsRequest: processRecordsRequest = {
  apiName: 'processRecordsRequest',
  type: 'action',
  unsanitizedApiName: 'process-records-request',
  osdkMetadata: $osdkMetadata,
};
