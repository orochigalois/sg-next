import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to SG-Next GraphQL API
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A powerful NextJS + GraphQL + Supabase backend solution
          </p>
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">API Endpoints</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">GraphQL Endpoint</h3>
                <code className="text-sm text-blue-700 bg-blue-100 px-2 py-1 rounded">
                  POST /api/graphql
                </code>
                <p className="text-sm text-blue-600 mt-2">
                  Main GraphQL endpoint for all queries and mutations
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">File Upload</h3>
                <code className="text-sm text-green-700 bg-green-100 px-2 py-1 rounded">
                  POST /api/upload/logo
                </code>
                <p className="text-sm text-green-600 mt-2">
                  Upload logo files to Supabase storage
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Features</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🚀</div>
                <h3 className="font-semibold text-gray-800">GraphQL API</h3>
                <p className="text-sm text-gray-600">Modern API with Apollo Server</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">🔐</div>
                <h3 className="font-semibold text-gray-800">Authentication</h3>
                <p className="text-sm text-gray-600">Secure with Supabase Auth</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📁</div>
                <h3 className="font-semibold text-gray-800">File Upload</h3>
                <p className="text-sm text-gray-600">Store files in Supabase Storage</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
