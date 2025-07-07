const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$' : '<rootDir>/src/$1',
    '^graphql-request$': '<rootDir>/__mocks__/graphql-request.js',
    '^graphql-tag$': '<rootDir>/__mocks__/graphql-tag.js',
    '^@/contexts/auth-context$': '<rootDir>/__mocks__/@/contexts/auth-context.tsx',
    '^@/contexts/posts-context$': '<rootDir>/__mocks__/@/contexts/posts-context.tsx',
    '^@/lib/supabase$': '<rootDir>/__mocks__/@/lib/supabase.ts',
    '^@/lib/graphql/client$': '<rootDir>/__mocks__/@/lib/graphql/client.ts',
    '^@/contexts/selected-post-context$': '<rootDir>/__mocks__/@/contexts/selected-post-context.tsx',
    '^sonner$': '<rootDir>/__mocks__/sonner.js',
    '^@/components/ui/(.*)$': '<rootDir>/__mocks__/@/components/ui/$1.tsx',
    '^lucide-react$': '<rootDir>/__mocks__/lucide-react.js',
  },
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);