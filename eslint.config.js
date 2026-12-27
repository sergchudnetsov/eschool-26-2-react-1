import hooks from 'eslint-plugin-react-hooks'
import react from 'eslint-plugin-react'
import globals from 'globals'
export default [
  { ignores: ['dist/**'] },
  { files: ['src/**/*.{js,jsx}'], languageOptions: { globals: globals.browser,
    parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': hooks, react },
    rules: { ...hooks.configs.recommended.rules, 'react/jsx-uses-vars': 'error',
      'no-unused-vars': 'error', 'no-undef': 'error' } },
]
