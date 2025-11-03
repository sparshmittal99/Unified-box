import Link from 'next/link'
import { MessageSquare, BarChart3, Settings } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Unified Multi-Channel Inbox
        </h1>
        <p className="text-xl text-gray-600 mb-12">
          Manage SMS, WhatsApp, Email, and Social Media from one unified platform
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link href="/inbox" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <MessageSquare className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Inbox</h3>
              <p className="text-gray-600">View and manage all conversations</p>
            </div>
          </Link>
          
          <Link href="/analytics" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <BarChart3 className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Analytics</h3>
              <p className="text-gray-600">Track engagement and performance</p>
            </div>
          </Link>
          
          <Link href="/settings" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <Settings className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Settings</h3>
              <p className="text-gray-600">Configure integrations</p>
            </div>
          </Link>
        </div>
        
        <div className="space-x-4">
          <Link 
            href="/inbox" 
            className="inline-block bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Get Started
          </Link>
          <Link 
            href="/analytics" 
            className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors border border-gray-200"
          >
            View Demo
          </Link>
        </div>
      </div>
    </div>
  )
}
