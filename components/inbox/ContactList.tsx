'use client';

import { Contact } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';

interface ContactListProps {
  contacts: Contact[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isLoading: boolean;
}

export function ContactList({ contacts, selectedId, onSelect, isLoading }: ContactListProps) {
  if (isLoading) {
    return <div className="p-4 text-center text-gray-500">Loading...</div>;
  }
  
  return (
    <div className="flex-1 overflow-y-auto">
      {contacts.map((contact) => (
        <button
          key={contact.id}
          onClick={() => onSelect(contact.id)}
          className={`w-full p-4 border-b border-gray-100 text-left hover:bg-gray-50 transition-colors ${
            selectedId === contact.id ? 'bg-blue-50' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">
                {contact.name || contact.phone || contact.email}
              </h3>
              {contact.messages && contact.messages[0] && (
                <p className="text-sm text-gray-600 truncate mt-1">
                  {contact.messages[0].content}
                </p>
              )}
            </div>
            {contact.messages && contact.messages[0] && (
              <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                {formatRelativeTime(new Date(contact.messages[0].createdAt))}
              </span>
            )}
          </div>
          {contact._count && (
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                {contact._count.messages} messages
              </span>
              {contact._count.notes > 0 && (
                <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                  {contact._count.notes} notes
                </span>
              )}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
