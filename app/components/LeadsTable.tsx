'use client';

import { FormSubmission } from '../lib/api';
import { useState } from 'react';
import LeadDetailsModal from './LeadDetailsModal';

interface LeadsTableProps {
  leads: FormSubmission[];
}

export default function LeadsTable({ leads }: LeadsTableProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<FormSubmission | null>(null);

  const openModal = (lead: FormSubmission) => {
    setSelected(lead);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelected(null);
  };
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        {leads.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg">No leads found</p>
          </div>
        ) : (
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Name
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Email
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Contact Number
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Description
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Source
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b whitespace-nowrap">
                  Submitted At
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {leads.map((lead) => (
                <tr
                  key={lead._id || lead.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => openModal(lead)}
                >
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {lead.name || 'N/A'}
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <a
                      href={`mailto:${lead.email}`}
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {lead.email || lead.customerEmail}
                    </a>
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <a
                      href={`tel:${lead.contactNumber}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {lead.contactNumber}
                    </a>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-sm text-gray-500 max-w-md">
                    <p className="truncate" title={lead.description}>
                      {lead.description || lead.body}
                    </p>
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                    {lead.source || 'N/A'}
                  </td>
                  <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(lead.submittedAt || lead.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {leads.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg">No leads found</p>
          </div>
        ) : (
          leads.map((lead) => (
            <div
              key={lead._id || lead.id}
              className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm"
              role="button"
              onClick={() => openModal(lead)}
            >
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{lead.name}</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24 flex-shrink-0">Email:</span>
                    <a
                      href={`mailto:${lead.email}`}
                      className="text-blue-600 hover:text-blue-800 underline break-all"
                    >
                      {lead.email || lead.customerEmail}
                    </a>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24 flex-shrink-0">Phone:</span>
                    <a
                      href={`tel:${lead.contactNumber}`}
                      className="text-blue-600 hover:text-blue-800 break-all"
                    >
                      {lead.contactNumber}
                    </a>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24 flex-shrink-0">Description:</span>
                    <p className="text-gray-600 flex-1 break-words">
                      {lead.description || lead.body}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24 flex-shrink-0">Source:</span>
                    <span className="text-gray-600 capitalize">{lead.source || 'N/A'}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24 flex-shrink-0">Submitted:</span>
                    <span className="text-gray-600">{formatDate(lead.submittedAt || lead.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <LeadDetailsModal open={open} onClose={closeModal} lead={selected} />
    </>
  );
}

