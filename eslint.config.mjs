import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '.angular/**', '.nuxt/**', '.output/**', 'root/**', 'src/app/infrastructure/adapters/content-manifest.ts', 'scripts/**', 'tests/**', 'domain/**', 'application/**', 'infrastructure/**', 'server/**', 'pages/**', 'components/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
)
