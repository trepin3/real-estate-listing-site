"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  Building2,
  CheckCircle,
  Clock,
  MessageSquare,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  isContacted: boolean;
  notes: string | null;
  createdAt: Date;
  property: {
    id: string;
    title: string;
    slug: string;
  } | null;
}

interface LeadsListProps {
  leads: Lead[];
}

export default function LeadsList({ leads: initialLeads }: LeadsListProps) {
  const [leads, setLeads] = useState(initialLeads);
  const [expandedLead, setExpandedLead] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "new" | "contacted">("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredLeads = leads.filter((lead) => {
    if (filter === "new") return !lead.isContacted;
    if (filter === "contacted") return lead.isContacted;
    return true;
  });

  const toggleContacted = async (leadId: string, currentStatus: boolean) => {
    setUpdatingId(leadId);
    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isContacted: !currentStatus }),
      });

      if (response.ok) {
        setLeads((prev) =>
          prev.map((lead) =>
            lead.id === leadId ? { ...lead, isContacted: !currentStatus } : lead
          )
        );
      }
    } catch (error) {
      console.error("Failed to update lead:", error);
    }
    setUpdatingId(null);
  };

  return (
    <div className="space-y-4">
      {/* Filter Tabs - Very Clear */}
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg w-fit">
        {[
          { key: "all", label: "All Leads" },
          { key: "new", label: "New" },
          { key: "contacted", label: "Contacted" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as typeof filter)}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition-colors",
              filter === tab.key
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Leads List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredLeads.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {filteredLeads.map((lead) => (
              <div key={lead.id} className="p-4 sm:p-5">
                {/* Main Row */}
                <div className="flex items-start gap-4">
                  {/* Status Indicator */}
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full mt-1.5 flex-shrink-0",
                      lead.isContacted ? "bg-green-500" : "bg-yellow-500"
                    )}
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {lead.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {formatDate(lead.createdAt)}
                        </p>
                      </div>

                      {/* Status Badge + Toggle */}
                      <button
                        onClick={() =>
                          toggleContacted(lead.id, lead.isContacted)
                        }
                        disabled={updatingId === lead.id}
                        className={cn(
                          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                          lead.isContacted
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                        )}
                      >
                        {lead.isContacted ? (
                          <>
                            <CheckCircle className="h-4 w-4" />
                            Contacted
                          </>
                        ) : (
                          <>
                            <Clock className="h-4 w-4" />
                            Tap when contacted
                          </>
                        )}
                      </button>
                    </div>

                    {/* Contact Info - Clickable */}
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${lead.email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
                      >
                        <Mail className="h-4 w-4 text-gray-500" />
                        {lead.email}
                      </a>
                      {lead.phone && (
                        <a
                          href={`tel:${lead.phone.replace(/\D/g, "")}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg text-sm text-primary-700 font-medium transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          {lead.phone}
                        </a>
                      )}
                    </div>

                    {/* Property Link */}
                    {lead.property && (
                      <Link
                        href={`/properties/${lead.property.slug}`}
                        target="_blank"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700"
                      >
                        <Building2 className="h-4 w-4" />
                        {lead.property.title}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    )}

                    {/* Message Preview */}
                    {lead.message && (
                      <button
                        onClick={() =>
                          setExpandedLead(
                            expandedLead === lead.id ? null : lead.id
                          )
                        }
                        className="mt-3 w-full text-left"
                      >
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MessageSquare className="h-4 w-4" />
                          <span className="font-medium">Message</span>
                          {expandedLead === lead.id ? (
                            <ChevronUp className="h-4 w-4 ml-auto" />
                          ) : (
                            <ChevronDown className="h-4 w-4 ml-auto" />
                          )}
                        </div>
                        {expandedLead === lead.id && (
                          <p className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 whitespace-pre-wrap">
                            {lead.message}
                          </p>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="p-8 sm:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Mail className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {filter === "all"
                ? "No Leads Yet"
                : filter === "new"
                  ? "No New Leads"
                  : "No Contacted Leads"}
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {filter === "all"
                ? "When visitors inquire about your properties, they'll appear here."
                : filter === "new"
                  ? "Great job! You've followed up with all your leads."
                  : "Leads you've marked as contacted will appear here."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
