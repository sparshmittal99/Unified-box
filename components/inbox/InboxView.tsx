'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { ContactList } from './ContactList';
import { MessageThread } from './MessageThread';

export function InboxView() {
  const [selectedContact, setSelectedContact] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data, isLoading } = useQuery({
    queryKey: ['contacts', searchQuery],
    queryFn: async () => {
      const res = await fetch(`/api/contacts?search=${searchQuery}`);
      return res.json();
    },
  });
  
  const contacts = data?.contacts || [];
  
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search contacts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <ContactList 
          contacts={contacts}
          selectedId={selectedContact}
          onSelect={setSelectedContact}
          isLoading={isLoading}
        />
      </div>
      
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <MessageThread contactId={selectedContact} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select a contact to view messages
          </div>
        )}
      </div>
    </div>
  );
}
