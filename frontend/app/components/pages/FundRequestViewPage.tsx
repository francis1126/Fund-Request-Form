import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { fundRequestService } from '../../services/fundRequest.service';
import { FundRequest } from '../../types/fundRequest.types';

export const FundRequestViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = useAuth();
  const [fundRequest, setFundRequest] = useState<FundRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = async () => {
    if (!fundRequest) return;
    
    if (!confirm('Are you sure you want to delete this fund request? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fundRequestService.delete(fundRequest.id, token!);
      if (response.success) {
        navigate('/dashboard');
      } else {
        setError(response.message || 'Failed to delete fund request');
      }
    } catch (error) {
      setError('An error occurred while deleting the fund request');
    }
  };

  useEffect(() => {
    if (id && token) {
      loadFundRequest();
    }
  }, [id, token]);

  const loadFundRequest = async () => {
    try {
      const response = await fundRequestService.getById(id!, token!);
      if (response.success && response.data) {
        setFundRequest(response.data.fundRequest);
      } else {
        setError(response.message || 'Failed to load fund request');
      }
    } catch (error) {
      setError('An error occurred while loading the fund request');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !fundRequest) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Fund request not found'}</p>
          <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow no-print">
        <div className="max-w-7xl mx-auto px-2 py-0 flex justify-between items-center">
          <img src="/app/assets/images/ftccLogo.jpg" alt="FTCC Logo" className="h-24" />
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Screen view */}
        <div className="bg-white rounded-xl shadow-sm p-8 no-print">
          <div className="mb-8 pb-6 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
              <div className="flex-1 sm:flex-1">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-1">Fund Request Details</h2>
                <p className="text-sm text-gray-500">PRF No: {fundRequest.prfNo}</p>
              </div>
              <div className="text-right sm:text-right">
                
                <p className="text-xs text-gray-500 uppercase tracking-wide">Estimated Amount: </p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-800">₱{fundRequest.estimatedAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Approval Workflow Visualization */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Approval Workflow</h3>
            <div className="bg-gray-50 rounded-lg p-5">
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center flex-1 sm:flex-row sm:items-start sm:gap-4">
                  <div className={`w-12 h-12 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${fundRequest.requestedBySignature ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
                    {fundRequest.requestedBySignature ? '✓' : '1'}
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <p className="text-xs font-medium text-gray-700">Requested By</p>
                    <p className="text-xs text-gray-500">{fundRequest.requestedBy}</p>
                  </div>
                </div>
                <div className="flex-1 h-1 bg-gray-300 mx-2 sm:mx-4">
                  <div className={`h-full ${fundRequest.approvedBySignature1 ? 'bg-green-500' : ''}`} style={{ width: fundRequest.approvedBySignature1 ? '100%' : '0%' }}></div>
                </div>
                <div className="flex flex-col items-center flex-1 sm:flex-row sm:items-start sm:gap-4">
                  <div className={`w-12 h-12 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${fundRequest.approvedBySignature1 ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
                    {fundRequest.approvedBySignature1 ? '✓' : '2'}
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <p className="text-xs font-medium text-gray-700">Approved By</p>
                    <p className="text-xs text-gray-500">Finance Officer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Request Information</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500">Date: </span>
                    <span className="text-sm font-medium text-gray-800">{new Date(fundRequest.date).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Department: </span>
                    <span className="text-sm font-medium text-gray-800">{fundRequest.requestingDepartment}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Requested by: </span>
                    <span className="text-sm font-medium text-gray-800">{fundRequest.requestedBy}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Designation: </span>
                    <span className="text-sm font-medium text-gray-800">{fundRequest.designation}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Approved by: </span>
                    <span className="text-sm font-medium text-gray-800">{fundRequest.approvedBySignature1 || 'Not yet approved'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Financial Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Estimated</span>
                  <span className="text-sm font-medium text-gray-800">₱{fundRequest.estimatedAmount.toFixed(2)}</span>
                </div>
                {fundRequest.receivedAmount && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Received</span>
                    <span className="text-sm font-medium text-gray-800">₱{fundRequest.receivedAmount.toFixed(2)}</span>
                  </div>
                )}
                {fundRequest.actualAmount && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Actual</span>
                    <span className="text-sm font-medium text-gray-800">₱{fundRequest.actualAmount.toFixed(2)}</span>
                  </div>
                )}
                {fundRequest.returnedAmount && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Returned</span>
                    <span className="text-sm font-medium text-gray-800">₱{fundRequest.returnedAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">Purpose</h3>
            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">{fundRequest.purpose}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">Justification</h3>
            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">{fundRequest.justification}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Items/Services Requested</h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Item</th>
                    <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase hidden sm:table-cell">Brand</th>
                    <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Description</th>
                    <th className="px-2 sm:px-4 py-3 text-center text-xs font-medium text-gray-600 uppercase">Qty</th>
                    <th className="px-2 sm:px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Unit Price</th>
                    <th className="px-2 sm:px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Total</th>
                    <th className="px-2 sm:px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {fundRequest.items.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-800">{item.item}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-600 hidden sm:table-cell">{item.brand || '-'}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-600">{item.description}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-800 text-center">{item.qty}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-800 text-right">₱{item.unitPrice.toFixed(2)}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-800 text-right">₱{item.totalPrice.toFixed(2)}</td>
                      <td className="px-2 sm:px-4 py-3 text-sm text-gray-600 hidden sm:table-cell">{item.remarks || '-'}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-medium">
                    <td colSpan={5} className="px-2 sm:px-4 py-3 text-right text-sm text-gray-600">Total</td>
                    <td className="px-2 sm:px-4 py-3 text-right text-sm text-gray-800">₱{fundRequest.estimatedAmount.toFixed(2)}</td>
                    <td className="px-2 sm:px-4 py-3"></td>
                  </tr>
                </tbody>
              </table>
            </div>
            </div>
          </div>

          {fundRequest.documents && fundRequest.documents.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Attached Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {fundRequest.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">📄</span>
                      <span className="text-sm text-gray-700">{doc.originalName}</span>
                    </div>
                    <span className="text-xs text-gray-500">{(doc.size / 1024).toFixed(2)} KB</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {fundRequest.approvals && fundRequest.approvals.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Approvals</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {fundRequest.approvals.map((approval) => (
                  <div key={approval.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-800">{approval.name}</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">{approval.approvalType}</span>
                    </div>
                    {approval.date && (
                      <p className="text-xs text-gray-500">Approved on: {new Date(approval.date).toLocaleDateString()}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-8 pt-6 border-t border-gray-100">
            <Button onClick={handlePrint} className="w-full sm:w-auto px-3 py-2 text-sm">
              Print
            </Button>
            <Button onClick={() => navigate(`/fund-request/edit/${fundRequest.id}`)} className="w-full sm:w-auto px-3 py-2 text-sm">
              Edit Request
            </Button>
            <Button variant="danger" onClick={handleDelete} className="w-full sm:w-auto px-3 py-2 text-sm">
              Delete Request
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard')} className="w-full sm:w-auto px-3 py-2 text-sm">
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Print view - elegant modern format */}
        <div className="hidden print:block bg-white p-10">
          <div className="text-center mb-6 pb-4 border-b border-gray-300">
            <h1 className="text-xl font-normal text-gray-800">Fund Request</h1>
            <p className="text-xs text-gray-500 mt-1">FTCC - Financial Management System</p>
          </div>

          <div className="mb-6">
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="flex">
                <span className="text-xs text-gray-500 w-32">PRF Number:</span>
                <span className="text-sm text-gray-800">{fundRequest.prfNo}</span>
              </div>
              <div className="flex">
                <span className="text-xs text-gray-500 w-32">Date:</span>
                <span className="text-sm text-gray-800">{new Date(fundRequest.date).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="flex">
                <span className="text-xs text-gray-500 w-32">Department:</span>
                <span className="text-sm text-gray-800">{fundRequest.requestingDepartment}</span>
              </div>
              <div className="flex">
                <span className="text-xs text-gray-500 w-32">Requested By:</span>
                <span className="text-sm text-gray-800">{fundRequest.requestedBy}</span>
              </div>
            </div>

            <div className="flex">
              <span className="text-xs text-gray-500 w-32">Designation:</span>
              <span className="text-sm text-gray-800">{fundRequest.designation}</span>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-500 mb-1">Purpose</p>
            <p className="text-sm text-gray-700 leading-relaxed">{fundRequest.purpose}</p>
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-500 mb-1">Justification</p>
            <p className="text-sm text-gray-700 leading-relaxed">{fundRequest.justification}</p>
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-500 mb-2">Items/Services Requested</p>
            <table className="w-full border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="px-2 sm:px-4 py-2 text-left text-gray-600">Item</th>
                  <th className="px-2 sm:px-4 py-2 text-left text-gray-600 hidden sm:table-cell">Brand</th>
                  <th className="px-2 sm:px-4 py-2 text-left text-gray-600 hidden sm:table-cell">Supplier</th>
                  <th className="px-2 sm:px-4 py-2 text-left text-gray-600">Description</th>
                  <th className="px-2 sm:px-4 py-2 text-center text-gray-600">Qty</th>
                  <th className="px-2 sm:px-4 py-2 text-right text-gray-600">Unit Price</th>
                  <th className="px-2 sm:px-4 py-2 text-right text-gray-600">Total</th>
                  <th className="px-2 sm:px-4 py-2 text-right text-gray-600 hidden sm:table-cell">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {fundRequest.items.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-700">{item.item}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-600 hidden sm:table-cell">{item.brand || '-'}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-600">{item.description}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-600">{item.supplier || '-'}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-700 text-center">{item.qty}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-700 text-right">₱{item.unitPrice.toFixed(2)}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-700 text-right">₱{item.totalPrice.toFixed(2)}</td>
                    <td className="px-2 sm:px-4 py-2 text-sm text-gray-600 hidden sm:table-cell">{item.remarks || '-'}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-gray-400">
                  <td colSpan={6} className="text-right text-xs text-gray-600 py-2">Total Estimated Amount:</td>
                  <td className="text-right text-sm font-medium text-gray-800 py-2">₱{fundRequest.estimatedAmount.toFixed(2)}</td>
                  <td className="py-2"></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-12 mt-10 pt-6 border-t border-gray-300">
            <div className="text-center">
              <div>
                <p className="text-xs text-gray-500 mb-1">Requested By</p>
                <p className="text-sm text-gray-800 mb-2">{fundRequest.requestedBy}</p>
              </div>
              <div className="h-10 border-b border-gray-300 mb-1"></div>
              <div>
                <p className="text-xs text-gray-600">{fundRequest.designation}</p>
              </div>
            </div>
            <div className="text-center">
              <div>
                <p className="text-xs text-gray-500 mb-1">Approved By</p>
                <p className="text-sm text-gray-800 mb-2">{fundRequest.approvedBySignature1 || 'Chairman Nelson Cheng'}</p>
              </div>
              <div className="h-10 border-b border-gray-300 mb-1"></div>
              <div>
                <p className="text-xs text-gray-600">Finance Officer</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
