import { Settings as SettingsIcon, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Configure your learning center settings</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
        <SettingsIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">System Settings</h3>
        <p className="text-gray-600 mb-6">This page will contain system configuration features including:</p>
        <ul className="text-left max-w-md mx-auto text-gray-600 space-y-2">
          <li>• General system preferences</li>
          <li>• User management and permissions</li>
          <li>• Email and notification settings</li>
          <li>• Payment gateway configuration</li>
          <li>• Backup and security settings</li>
        </ul>
      </div>
    </div>
  );
}
