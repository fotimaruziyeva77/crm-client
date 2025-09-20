import { BarChart3, Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-2">View analytics and generate reports</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
        <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics & Reports</h3>
        <p className="text-gray-600 mb-6">This page will contain reporting features including:</p>
        <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2">
          <li>• Student enrollment analytics</li>
          <li>• Course completion rates</li>
          <li>• Revenue and financial reports</li>
          <li>• Teacher performance metrics</li>
          <li>• Custom report generation</li>
        </ul>
      </div>
    </div>
  );
}
