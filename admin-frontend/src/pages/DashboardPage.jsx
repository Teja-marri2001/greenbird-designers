import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import dashboardService from '../services/dashboardService';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import StatCard from '../components/dashboard/StatCard';
import RequestStatusGrid from '../components/dashboard/RequestStatusGrid';
import RecentRequests from '../components/dashboard/RecentRequests';
import RecentCustomers from '../components/dashboard/RecentCustomers';
import RecentOrders from '../components/dashboard/RecentOrders';
import LoadingState from '../components/dashboard/LoadingState';
import ErrorState from '../components/dashboard/ErrorState';
import { ShoppingBag, Layers, Sparkles, Users, Scissors } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(null);

  const fetchDashboardData = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const res = await dashboardService.getDashboard();
      if (res && res.success && res.data) {
        setData(res.data);
        setLastRefreshed(new Date());
      } else {
        throw new Error(res?.message || 'Failed to retrieve dashboard metrics');
      }
    } catch (err) {
      console.error('Error loading dashboard metrics:', err);
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData(false);
  }, [fetchDashboardData]);

  if (loading) {
    return <LoadingState />;
  }

  if (error || !data) {
    return <ErrorState message={error} onRetry={() => fetchDashboardData(false)} />;
  }

  const {
    summary = {},
    requestStatus = {},
    recentRequests = [],
    recentCustomers = [],
    recentOrders = []
  } = data;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 1. Dashboard Header */}
      <DashboardHeader
        user={user}
        lastRefreshed={lastRefreshed}
        onRefresh={() => fetchDashboardData(true)}
        refreshing={refreshing}
      />

      {/* 2. Primary KPI Stat Cards (5 Luxury Atelier Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Products Catalog"
          value={summary.products?.total || 0}
          subtitle={`${summary.products?.published || 0} Published • ${summary.products?.featured || 0} Featured`}
          icon={ShoppingBag}
          variant="emerald"
        />

        <StatCard
          title="Categories"
          value={summary.categories?.total || 0}
          subtitle={`${summary.categories?.active || 0} Active Collections`}
          icon={Layers}
          variant="gold"
        />

        <StatCard
          title="Custom Requests"
          value={summary.customRequests?.total || 0}
          subtitle={`${summary.customRequests?.active || 0} In 11-Stage Pipeline`}
          icon={Sparkles}
          variant="sky"
        />

        <StatCard
          title="Atelier Orders"
          value={summary.orders?.total || 0}
          subtitle={`${summary.orders?.inProduction || 0} In Stitching / QC`}
          icon={Scissors}
          variant="gold"
        />

        <StatCard
          title="Clients & Patrons"
          value={summary.customers?.total || 0}
          subtitle="Registered Profiles"
          icon={Users}
          variant="purple"
        />
      </div>

      {/* 3. Bespoke Workflow Lifecycle Status Pipeline */}
      <RequestStatusGrid requestStatus={requestStatus} />

      {/* 4. Active Stitching Orders */}
      <RecentOrders orders={recentOrders} />

      {/* 5. Recent Activity: Custom Requests & Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentRequests requests={recentRequests} />
        </div>
        <div>
          <RecentCustomers customers={recentCustomers} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
