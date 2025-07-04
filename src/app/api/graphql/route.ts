import { ApolloServer } from '@apollo/server'
import { startServerAndCreateNextHandler } from '@as-integrations/next'
import { NextRequest } from 'next/server'
import { typeDefs } from '@/lib/graphql/schema'
import { resolvers } from '@/lib/graphql/resolvers'
import { getAuthContext, AuthContext } from '@/lib/auth'

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
  plugins: [
    {
      requestDidStart() {
        return {
          didResolveOperation(requestContext) {
            console.log('GraphQL Operation:', requestContext.request.operationName)
          },
          didEncounterErrors(requestContext) {
            console.log('GraphQL Errors:', requestContext.errors)
          }
        }
      }
    }
  ]
})

const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req): Promise<AuthContext> => {
    return await getAuthContext(req)
  }
})

export { handler as GET, handler as POST }
