import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionTimestamp: {
      displayName: 'ActionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceTag: {
      displayName: 'ComplianceTag';
      multiplicity: false;
      nullable: true;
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
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Appends an immutable audit trail entry for any administrative action.
   */
  export interface Params {
    readonly actionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly complianceTag?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit trail entry for any administrative action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit trail entry for any administrative action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"string">} [complianceTag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditEntry extends ActionDefinition<recordAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditEntry';
    description: 'Appends an immutable audit trail entry for any administrative action.';
    displayName: 'Record Audit Entry';
    modifiedEntities: {
      AuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditEntry.ParamsDefinition;
    rid: 'ri.action.record-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-entry';

    signatures: recordAuditEntry.Signatures;
  };
  apiName: 'recordAuditEntry';
  type: 'action';
  unsanitizedApiName: 'record-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditEntry: recordAuditEntry = {
  apiName: 'recordAuditEntry',
  type: 'action',
  unsanitizedApiName: 'record-audit-entry',
  osdkMetadata: $osdkMetadata,
};
