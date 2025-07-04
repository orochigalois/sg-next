#!/usr/bin/env node

/**
 * Test script for SG-Next GraphQL API
 * 
 * This script tests all the API endpoints to ensure they're working correctly.
 * Note: This requires a running Next.js server and proper Supabase configuration.
 */

const BASE_URL = 'http://localhost:3000'

async function testHealthCheck() {
  console.log('🔍 Testing Health Check endpoint...')
  try {
    const response = await fetch(`${BASE_URL}/api/health`)
    const data = await response.json()
    
    if (response.ok && data.status === 'OK') {
      console.log('✅ Health Check passed')
      console.log(`   Routes available: ${data.routes.length}`)
      return true
    } else {
      console.log('❌ Health Check failed')
      return false
    }
  } catch (error) {
    console.log('❌ Health Check error:', error.message)
    return false
  }
}

async function testWelcomeQuery() {
  console.log('🔍 Testing Welcome GraphQL query...')
  try {
    const query = `
      query {
        welcome {
          message
          timestamp
        }
      }
    `
    
    const response = await fetch(`${BASE_URL}/api/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query })
    })
    
    const data = await response.json()
    
    if (response.ok && data.data && data.data.welcome) {
      console.log('✅ Welcome Query passed')
      console.log(`   Message: ${data.data.welcome.message}`)
      return true
    } else {
      console.log('❌ Welcome Query failed')
      console.log('   Response:', data)
      return false
    }
  } catch (error) {
    console.log('❌ Welcome Query error:', error.message)
    return false
  }
}

async function testHealthQuery() {
  console.log('🔍 Testing Health GraphQL query...')
  try {
    const query = `
      query {
        health {
          status
          timestamp
          routes
        }
      }
    `
    
    const response = await fetch(`${BASE_URL}/api/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query })
    })
    
    const data = await response.json()
    
    if (response.ok && data.data && data.data.health) {
      console.log('✅ Health GraphQL Query passed')
      console.log(`   Status: ${data.data.health.status}`)
      console.log(`   Routes: ${data.data.health.routes.length}`)
      return true
    } else {
      console.log('❌ Health GraphQL Query failed')
      console.log('   Response:', data)
      return false
    }
  } catch (error) {
    console.log('❌ Health GraphQL Query error:', error.message)
    return false
  }
}

async function testAuthenticatedEndpoint() {
  console.log('🔍 Testing authenticated endpoint (should fail without auth)...')
  try {
    const query = `
      query {
        posts(userId: "test-user-id") {
          id
          title
        }
      }
    `
    
    const response = await fetch(`${BASE_URL}/api/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query })
    })
    
    const data = await response.json()
    
    // This should fail with authentication error
    if (data.errors && data.errors.some(err => err.message.includes('Authentication required'))) {
      console.log('✅ Authentication protection working correctly')
      return true
    } else {
      console.log('❌ Authentication protection not working')
      console.log('   Response:', data)
      return false
    }
  } catch (error) {
    console.log('❌ Authentication test error:', error.message)
    return false
  }
}

async function testIntrospection() {
  console.log('🔍 Testing GraphQL introspection...')
  try {
    const query = `
      query {
        __schema {
          types {
            name
          }
        }
      }
    `
    
    const response = await fetch(`${BASE_URL}/api/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query })
    })
    
    const data = await response.json()
    
    if (response.ok && data.data && data.data.__schema) {
      console.log('✅ GraphQL introspection working')
      const typeNames = data.data.__schema.types.map(t => t.name).filter(name => 
        ['Post', 'User', 'HealthCheck', 'WelcomeMessage', 'UploadResponse'].includes(name)
      )
      console.log(`   Custom types found: ${typeNames.join(', ')}`)
      return true
    } else {
      console.log('❌ GraphQL introspection failed')
      return false
    }
  } catch (error) {
    console.log('❌ Introspection test error:', error.message)
    return false
  }
}

async function runTests() {
  console.log('🚀 Starting SG-Next GraphQL API Tests\n')
  
  const tests = [
    testHealthCheck,
    testWelcomeQuery,
    testHealthQuery,
    testAuthenticatedEndpoint,
    testIntrospection
  ]
  
  let passed = 0
  let total = tests.length
  
  for (const test of tests) {
    const result = await test()
    if (result) passed++
    console.log('')
  }
  
  console.log('📊 Test Results:')
  console.log(`   Passed: ${passed}/${total}`)
  console.log(`   Success Rate: ${Math.round((passed/total) * 100)}%`)
  
  if (passed === total) {
    console.log('🎉 All tests passed! API is working correctly.')
    console.log('')
    console.log('📋 Next Steps:')
    console.log('   1. Set up your Supabase project')
    console.log('   2. Update .env.local with your Supabase credentials')
    console.log('   3. Run the database setup script')
    console.log('   4. Test with authenticated requests')
    console.log('   5. Test file uploads')
  } else {
    console.log('⚠️  Some tests failed. Please check the configuration.')
  }
}

// Check if we're running this script directly
if (require.main === module) {
  runTests().catch(console.error)
}

module.exports = { runTests }
