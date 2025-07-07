import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { NextRequest } from "next/server";
import { typeDefs } from "@/lib/graphql/schema";
import { resolvers } from "@/lib/graphql/resolvers";
import { getAuthContext, AuthContext } from "@/lib/auth";

const server = new ApolloServer<AuthContext>({
  typeDefs,
  resolvers,
  introspection: true,
  plugins: [
    {
      requestDidStart(requestContext) {
        return Promise.resolve({
          didResolveOperation(requestContext) {
            console.log(
              "GraphQL Operation:",
              requestContext.request.operationName
            );
            return Promise.resolve();
          },
          didEncounterErrors(requestContext) {
            console.log("GraphQL Errors:", requestContext.errors);
            return Promise.resolve();
          },
        });
      },
    },
  ],
});

const handler = startServerAndCreateNextHandler(server, {
  context: async (req: NextRequest): Promise<AuthContext> => {
    return await getAuthContext(req);
  },
});

export { handler as GET, handler as POST };
