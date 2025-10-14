import type { ApplicationProps } from '../../types/application.types';

export const TestApp = ({ windowId }: ApplicationProps) => {
  return (
    <div className="h-full p-6 bg-white">
      <h1 className="text-2xl font-bold mb-4">Test Application</h1>
      <p className="text-gray-600 mb-4">
        Window ID: <code className="bg-gray-100 px-2 py-1 rounded">{windowId}</code>
      </p>
      <p className="text-gray-700">
        This is a test application to validate the Window Manager system.
      </p>
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h2 className="font-semibold text-blue-900 mb-2">Features to test:</h2>
        <ul className="list-disc list-inside space-y-1 text-blue-800">
          <li>Drag the window around</li>
          <li>Minimize/Maximize/Restore</li>
          <li>Close the window</li>
          <li>Open multiple instances</li>
          <li>Focus management</li>
        </ul>
      </div>
    </div>
  );
};

