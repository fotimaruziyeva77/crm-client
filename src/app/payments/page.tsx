import { CreditCard, Plus } from 'lucide-react';

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-2">Manage all payments and transactions</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Payment
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
        <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Management</h3>
        <p className="text-gray-600 mb-6">This page will contain payment management features including:</p>
        <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2">
          <li>• Payment tracking and history</li>
          <li>• Invoice generation</li>
          <li>• Payment methods management</li>
          <li>• Refund processing</li>
          <li>• Financial reporting</li>
        </ul>
      </div>
    </div>
  );
}
