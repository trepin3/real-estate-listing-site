import Link from "next/link";
import { ArrowRight, Building2, Users, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate, formatPrice } from "@/lib/utils";
import DashboardStats from "@/components/admin/DashboardStats";

async function getDashboardData() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalLeads,
    newLeadsThisMonth,
    activeProperties,
    soldThisMonth,
    recentLeads,
    recentProperties,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({
      where: { createdAt: { gte: startOfMonth } },
    }),
    prisma.property.count({
      where: { status: "ACTIVE" },
    }),
    prisma.property.count({
      where: {
        status: "SOLD",
        updatedAt: { gte: startOfMonth },
      },
    }),
    prisma.lead.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        property: {
          select: { title: true },
        },
      },
    }),
    prisma.property.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        status: true,
        price: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    stats: {
      totalLeads,
      newLeadsThisMonth,
      activeProperties,
      soldThisMonth,
    },
    recentLeads,
    recentProperties,
  };
}

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const { stats, recentLeads, recentProperties } = await getDashboardData();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back! Here&apos;s your overview.
          </p>
        </div>
        <Link
          href="/admin/properties/new"
          className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Property
        </Link>
      </div>

      {/* Stats Grid */}
      <DashboardStats stats={stats} />

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-primary-600" />
              <h2 className="font-semibold text-gray-900">Recent Leads</h2>
            </div>
            <Link
              href="/admin/leads"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentLeads.length > 0 ? (
              recentLeads.map((lead) => (
                <div key={lead.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {lead.name}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {lead.email}
                      </p>
                      {lead.property && (
                        <p className="text-sm text-primary-600 truncate mt-1">
                          {lead.property.title}
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          lead.isContacted
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {lead.isContacted ? "Contacted" : "New"}
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDate(lead.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-5 py-8 text-center text-gray-500">
                No leads yet
              </div>
            )}
          </div>
        </div>

        {/* Recent Properties */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-primary-600" />
              <h2 className="font-semibold text-gray-900">Recent Properties</h2>
            </div>
            <Link
              href="/admin/properties"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentProperties.length > 0 ? (
              recentProperties.map((property) => (
                <Link
                  key={property.id}
                  href={`/admin/properties/${property.id}/edit`}
                  className="block px-5 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {property.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatPrice(property.price.toString())}
                      </p>
                    </div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        property.status === "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : property.status === "SOLD"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {property.status}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="px-5 py-8 text-center text-gray-500">
                No properties yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
