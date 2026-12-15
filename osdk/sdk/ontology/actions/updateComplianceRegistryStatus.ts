import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateComplianceRegistryStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    hasOutstandingTax: {
      displayName: 'HasOutstandingTax';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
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
   * Updates the registration status and audit-ledger timestamp for an entity's compliance registry record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasOutstandingTax?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the registration status and audit-ledger timestamp for an entity's compliance registry record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateComplianceRegistryStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateComplianceRegistryStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the registration status and audit-ledger timestamp for an entity's compliance registry record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [documentCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasOutstandingTax]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditAt
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateComplianceRegistryStatus extends ActionDefinition<updateComplianceRegistryStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateComplianceRegistryStatus';
    description: "Updates the registration status and audit-ledger timestamp for an entity's compliance registry record.";
    displayName: 'Update Compliance Registry Status';
    modifiedEntities: {
      ComplianceRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateComplianceRegistryStatus.ParamsDefinition;
    rid: 'ri.action.update-compliance-registry-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-compliance-registry-status';

    signatures: updateComplianceRegistryStatus.Signatures;
  };
  apiName: 'updateComplianceRegistryStatus';
  type: 'action';
  unsanitizedApiName: 'update-compliance-registry-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateComplianceRegistryStatus: updateComplianceRegistryStatus = {
  apiName: 'updateComplianceRegistryStatus',
  type: 'action',
  unsanitizedApiName: 'update-compliance-registry-status',
  osdkMetadata: $osdkMetadata,
};
