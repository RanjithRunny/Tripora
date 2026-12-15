import type { CodegenConfig } from '@graphql-codegen/cli';
export default {
  schema: '../api/src/schema.graphql',
  documents: 'src/graphql/*.graphql',
  generates: {
    'src/graphql/generated.ts': {
      plugins: ['typescript', 'typescript-operations', 'typed-document-node'],
      config: { enumsAsTypes: true, useTypeImports: true, defaultScalarType: 'unknown' },
    },
  },
} satisfies CodegenConfig;
