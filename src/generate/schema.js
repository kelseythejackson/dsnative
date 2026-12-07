// The JSON every adapter's model output follows: code plus a status, gaps and notes. Shared
// so the generation loop and the studio read results the same way for any framework.
export const OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['complete', 'partial', 'unsupported'] },
    code: { type: 'string' },
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          missing: { type: 'string' },
          kind: { type: 'string', enum: ['component', 'variant', 'prop', 'icon', 'token', 'pattern'] },
          neededFor: { type: 'string' },
          instead: { type: 'string' },
        },
        required: ['missing', 'kind', 'neededFor', 'instead'],
        additionalProperties: false,
      },
    },
    notes: { type: 'string' },
  },
  required: ['status', 'code', 'gaps', 'notes'],
  additionalProperties: false,
}
