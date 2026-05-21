import Ajv, { JSONSchemaType } from 'ajv';

const ajv = new Ajv({ allErrors: true });

/**
 * Validate response body against a JSON schema.
 * Returns { valid: boolean, errors: string[] }
 */
export function validateSchema<T>(data: T, schema: JSONSchemaType<T>): { valid: boolean; errors: string[] } {
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid && validate.errors) {
    const errors = validate.errors.map(
      (err) => `${err.instancePath} ${err.message}`
    );
    return { valid: false, errors };
  }

  return { valid: true, errors: [] };
}
