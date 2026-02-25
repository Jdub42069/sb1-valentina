import React, { useState } from 'react';
import { AlertTriangle, Shield, MessageSquare, CheckCircle } from 'lucide-react';

const crisisTemplates = [
  {
    id: 1,
    title: 'Community Safety Response',
    template: "We hear you and we're on it. Your safety and wellbeing are our top priorities. Here's what we're doing immediately: [specific actions]. We'll keep you updated every step of the way. 💖",
    category: 'safety',
  },
  {
    id: 2,
    title: 'Platform Issue Acknowledgment',
    template: "Hunty, we see the issue and we're taking full responsibility. No excuses, just solutions. Here's our action plan: [action steps]. We'll have updates within [timeframe]. Thank you for your patience. ✨",
    category: 'technical',
  },
  {
    id: 3,
    title: 'Community Guidelines Violation',
    template: "This behavior doesn't align with our community values of respect and inclusion. We've taken immediate action and are reviewing our policies to prevent this in the future. Our community deserves better. 🏳️‍🌈",
    category: 'moderation',
  },
];

export default function CrisisCenter() {
  const [selectedTemplate, setSelectedTemplate] = useState(crisisTemplates[0]);
  const [customMessage, setCustomMessage] = useState(selectedTemplate.template);

  const handleTemplateSelect = (template: typeof crisisTemplates[0]) => {
    setSelectedTemplate(template);
    setCustomMessage(template.template);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Crisis Management Center</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Response Templates</h4>
          <div className="space-y-2">
            {crisisTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleTemplateSelect(template)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  selectedTemplate.id === template.id
                    ? 'border-red-300 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{template.title}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    template.category === 'safety' ? 'bg-red-100 text-red-700' :
                    template.category === 'technical' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {template.category}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <span className="font-medium text-yellow-800">Crisis Response Guidelines</span>
            </div>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Respond within 1 hour during business hours</li>
              <li>• Always acknowledge and take responsibility</li>
              <li>• Provide specific action steps</li>
              <li>• Follow up with progress updates</li>
            </ul>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Craft Response</h4>
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            placeholder="Customize your crisis response message..."
          />

          <div className="flex space-x-3 mt-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <MessageSquare className="h-4 w-4" />
              <span>Send Response</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <CheckCircle className="h-4 w-4" />
              <span>Save Template</span>
            </button>
          </div>

          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h5 className="font-medium text-green-800 mb-2">Recent Crisis Responses</h5>
            <div className="space-y-2">
              <div className="text-sm text-green-700">
                <span className="font-medium">Platform outage:</span> Resolved in 45 minutes ✅
              </div>
              <div className="text-sm text-green-700">
                <span className="font-medium">Community issue:</span> Policy updated, user reinstated ✅
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}