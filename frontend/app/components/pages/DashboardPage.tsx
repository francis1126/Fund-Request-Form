import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { fundRequestService } from '../../services/fundRequest.service';
import { FundRequest } from '../../types/fundRequest.types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [fundRequests, setFundRequests] = useState<FundRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    if (token) {
      loadFundRequests();
    }
  }, [token]);

  const loadFundRequests = async () => {
    try {
      const response = await fundRequestService.getMyRequests(token!);
      if (response.success && response.data) {
        setFundRequests(response.data.fundRequests);
      }
    } catch (error) {
      console.error('Failed to load fund requests');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAndSortedRequests = () => {
    let filtered = [...fundRequests];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (req) =>
          (req.prfNo && req.prfNo.toLowerCase().includes(query)) ||
          (req.purpose && req.purpose.toLowerCase().includes(query))
      );
    }

    // Filter by department
    if (filterDepartment !== 'all') {
      filtered = filtered.filter((req) => req.requestingDepartment === filterDepartment);
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        comparison = a.estimatedAmount - b.estimatedAmount;
      } else if (sortBy === 'prfNo') {
        comparison = a.prfNo.localeCompare(b.prfNo);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  };

  const getStatistics = () => {
    const total = fundRequests.length;
    const pending = fundRequests.filter((req) => req.status === 'pending').length;
    const approved = fundRequests.filter((req) => req.status === 'approved').length;
    const rejected = fundRequests.filter((req) => req.status === 'rejected').length;
    const totalAmount = fundRequests.reduce((sum, req) => sum + req.estimatedAmount, 0);
    const approvedAmount = fundRequests
      .filter((req) => req.status === 'approved')
      .reduce((sum, req) => sum + req.estimatedAmount, 0);

    return { total, pending, approved, rejected, totalAmount, approvedAmount };
  };

  const departments = Array.from(new Set(fundRequests.map((req) => req.requestingDepartment)));
  const stats = getStatistics();
  const displayRequests = getFilteredAndSortedRequests();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <img src="/app/assets/images/ftccLogo.jpg" alt="FTCC Logo" className="h-16 sm:h-20 md:h-24" />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-sm text-gray-600 hidden sm:block">
              Welcome, {user?.name}
            </span>
            <Button variant="secondary" onClick={handleLogout} size="sm">
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Total Requests</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1 sm:mt-2">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Pending</p>
            <p className="text-2xl sm:text-3xl font-bold text-yellow-600 mt-1 sm:mt-2">{stats.pending}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Approved</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-1 sm:mt-2">{stats.approved}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Total Amount</p>
            <p className="text-lg sm:text-3xl font-bold text-blue-600 mt-1 sm:mt-2">₱{stats.totalAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">My Fund Requests</h2>
          <Button onClick={() => navigate('/fund-request/new')}>
            Create New Request
          </Button>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-3 sm:p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                placeholder="Search by PRF No or Purpose..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="prfNo">PRF No</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading your fund requests...</p>
          </div>
        ) : fundRequests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Fund Requests Yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first fund request</p>
            <Button onClick={() => navigate('/fund-request/new')}>
              Create Your First Request
            </Button>
          </div>
        ) : (
          <>
          {/* Mobile Card View */}
          <div className="space-y-4 md:hidden">
            {displayRequests.map((request) => (
              <div key={request.id} className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{request.prfNo}</h3>
                    <p className="text-sm text-gray-500">{new Date(request.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    request.status === 'approved' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {request.status === 'approved' ? 'Approved' : 'Pending'}
                  </span>
                </div>
                <div className="space-y-2 mb-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Purpose:</span> {request.purpose.substring(0, 50)}...
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Department:</span> {request.requestingDepartment}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Amount:</span> ₱{request.estimatedAmount.toFixed(2)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/fund-request/${request.id}`)}
                    className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/fund-request/edit/${request.id}`)}
                    className="flex-1 px-3 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      PRF No:
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Purpose
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {displayRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                        {request.prfNo}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        {new Date(request.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                        {request.requestingDepartment}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">
                        {request.purpose.substring(0, 30)}...
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        ₱{request.estimatedAmount.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          request.status === 'approved' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {request.status === 'approved' ? 'Approved' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => navigate(`/fund-request/${request.id}`)}
                          className="text-blue-600 hover:text-blue-900 mr-2"
                        >
                          View
                        </button>
                        <button
                          onClick={() => navigate(`/fund-request/edit/${request.id}`)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </>
        )}
      </main>
    </div>
  );
};
