import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import LeadsList from "./LeadsList";

async function getLeads() {
  return prisma.lead.findMany({
    include: {
      property: {
        select: {
          id: true,
          title: true,
          slug: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await getLeads();

  const newLeads = leads.filter((l) => !l.isContacted);
  const contactedLeads = leads.filter((l) => l.isContacted);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Leads</h1>
        <p className="text-gray-500 mt-1">
          Manage inquiries from potential buyers
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">{leads.length}</p>
          <p className="text-sm text-gray-500">Total Leads</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
          <p className="text-2xl font-bold text-yellow-700">{newLeads.length}</p>
          <p className="text-sm text-yellow-600">Needs Follow-up</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <p className="text-2xl font-bold text-green-700">
            {contactedLeads.length}
          </p>
          <p className="text-sm text-green-600">Contacted</p>
        </div>
      </div>

      {/* Leads List Component (Client) */}
      <LeadsList leads={leads} />
    </div>
  );
}
