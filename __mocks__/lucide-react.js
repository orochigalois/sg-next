const React = require('react');

const mockIcon = (props) => React.createElement('div', { ...props, 'data-testid': 'mock-icon' });

module.exports = {
  BookOpen: mockIcon,
  Calendar: mockIcon,
  FileText: mockIcon,
  Loader2: mockIcon,
  AlertCircle: mockIcon,
  Hash: mockIcon,
  RefreshCw: mockIcon,
  Trash: mockIcon,
  ChevronDown: mockIcon,
  ChevronUp: mockIcon,
};
