import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { useAuth } from '../../hooks/useAuth';
import { fundRequestService } from '../../services/fundRequest.service';
import { RequestItem, CreateFundRequestInput } from '../../types/fundRequest.types';

export const FundRequestFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, token } = useAuth();
  const isEdit = !!id;

  const [formData, setFormData] = useState<CreateFundRequestInput>({
    prfNo: '',
    date: new Date().toISOString().split('T')[0],
    requestingDepartment: user?.department || '',
    requestedBy: user?.name || '',
    designation: user?.designation || '',
    purpose: '',
    justification: '',
    estimatedAmount: 0,
    priority: 'normal',
    budgetCode: '',
    projectCode: '',
    items: [
      {
        item: '',
        brand: '',
        description: '',
        supplier: '',
        qty: 1,
        unitPrice: 0,
        totalPrice: 0,
        remarks: '',
      },
    ],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [autoSaving, setAutoSaving] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [financeOfficer, setFinanceOfficer] = useState('Chairman Nelson Cheng');
  const [customFinanceOfficer, setCustomFinanceOfficer] = useState('');

  useEffect(() => {
    if (isEdit && token) {
      loadFundRequest();
    } else {
      // Load draft from local storage for new requests
      const savedDraft = localStorage.getItem('fundRequestDraft');
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft);
          setFormData(draft);
        } catch (e) {
          console.error('Failed to load draft');
        }
      }
    }
  }, [isEdit, id, token]);

  // Auto-save to local storage
  useEffect(() => {
    if (!isEdit && hasUnsavedChanges) {
      setAutoSaving(true);
      const timer = setTimeout(() => {
        localStorage.setItem('fundRequestDraft', JSON.stringify(formData));
        setAutoSaving(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [formData, hasUnsavedChanges, isEdit]);

  const loadFundRequest = async () => {
    try {
      const response = await fundRequestService.getById(id!, token!);
      if (response.success && response.data) {
        const request = response.data.fundRequest;
        setFormData({
          prfNo: request.prfNo,
          date: request.date.split('T')[0],
          requestingDepartment: request.requestingDepartment,
          requestedBy: request.requestedBy,
          designation: request.designation,
          purpose: request.purpose,
          justification: request.justification,
          estimatedAmount: request.estimatedAmount,
          items: request.items,
        });
      }
    } catch (error) {
      setError('Failed to load fund request');
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        {
          item: '',
          brand: '',
          description: '',
          supplier: '',
          qty: 1,
          unitPrice: 0,
          totalPrice: 0,
          remarks: '',
        },
      ],
    });
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const duplicateItem = (index: number) => {
    const itemToDuplicate = formData.items[index];
    const newItems = [
      ...formData.items.slice(0, index + 1),
      { ...itemToDuplicate },
      ...formData.items.slice(index + 1),
    ];
    setFormData({ ...formData, items: newItems });
  };

  const updateItem = (index: number, field: keyof RequestItem, value: any) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };

    // Auto-calculate total price
    if (field === 'qty' || field === 'unitPrice') {
      newItems[index].totalPrice = newItems[index].qty * newItems[index].unitPrice;
    }

    // Auto-calculate estimated amount
    const estimatedAmount = newItems.reduce((sum, item) => sum + item.totalPrice, 0);
    setFormData({ ...formData, items: newItems, estimatedAmount });
    setHasUnsavedChanges(true);

    // Clear validation error for this field
    if (validationErrors[`items.${index}.${field}`]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`items.${index}.${field}`];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.prfNo.trim()) errors.prfNo = 'PRF No is required';
    if (!/^\d+$/.test(formData.prfNo)) errors.prfNo = 'PRF No must be numeric';
    if (!formData.date) errors.date = 'Date is required';
    if (!formData.requestingDepartment.trim()) errors.requestingDepartment = 'Department is required';
    if (!formData.requestedBy.trim()) errors.requestedBy = 'Requested By is required';
    if (!formData.designation.trim()) errors.designation = 'Designation is required';
    if (!formData.purpose.trim()) errors.purpose = 'Purpose is required';
    if (!formData.justification.trim()) errors.justification = 'Justification is required';

    formData.items.forEach((item: any, index: number) => {
      if (!item.item.trim()) errors[`items.${index}.item`] = 'Item name is required';
      if (!item.description.trim()) errors[`items.${index}.description`] = 'Description is required';
      if (item.qty <= 0) errors[`items.${index}.qty`] = 'Quantity must be greater than 0';
      if (item.unitPrice <= 0) errors[`items.${index}.unitPrice`] = 'Unit price must be greater than 0';
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check for incomplete fields first
    const incompleteFields = [];
    if (!formData.prfNo.trim()) incompleteFields.push('PRF No');
    if (!/^\d+$/.test(formData.prfNo)) incompleteFields.push('PRF No must be numeric');
    if (!formData.date) incompleteFields.push('Date');
    if (!formData.requestingDepartment.trim()) incompleteFields.push('Requesting Department');
    if (!formData.requestedBy.trim()) incompleteFields.push('Requested By');
    if (!formData.designation.trim()) incompleteFields.push('Designation');
    if (!formData.purpose.trim()) incompleteFields.push('Purpose');
    if (!formData.justification.trim()) incompleteFields.push('Justification');
    
    formData.items.forEach((item, index) => {
      if (!item.item.trim()) incompleteFields.push(`Item ${index + 1} name`);
      if (!item.description.trim()) incompleteFields.push(`Item ${index + 1} description`);
      if (item.qty <= 0) incompleteFields.push(`Item ${index + 1} quantity`);
      if (item.unitPrice <= 0) incompleteFields.push(`Item ${index + 1} unit price`);
    });

    // If there are incomplete fields, show alert and stop
    if (incompleteFields.length > 0) {
      alert('Please complete the following fields before submitting:\n\n' + incompleteFields.join('\n'));
      return;
    }

    if (!validateForm()) {
      return;
    }

    const confirmMessage = isEdit 
      ? 'Are you sure you want to update this fund request?' 
      : 'Are you sure you want to submit this fund request?';

    if (!confirm(confirmMessage)) {
      return;
    }

    setLoading(true);

    try {
      const financeOfficerName = financeOfficer === 'Other' ? customFinanceOfficer : financeOfficer;
      const submitData = {
        ...formData,
        approvedBySignature1: financeOfficerName,
      };

      if (isEdit) {
        const response = await fundRequestService.update(id!, submitData, token!);
        if (response.success) {
          setHasUnsavedChanges(false);
          navigate('/dashboard');
        } else {
          setError(response.message || 'Failed to update fund request');
        }
      } else {
        const response = await fundRequestService.create(submitData, token!);
        if (response.success) {
          setHasUnsavedChanges(false);
          navigate('/dashboard');
        } else {
          setError(response.message || 'Failed to create fund request');
        }
      }
    } catch (error) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasUnsavedChanges && !confirm('You have unsaved changes. Are you sure you want to cancel?')) {
      return;
    }
    navigate('/dashboard');
  };

  const handleApprove = async () => {
    if (!id) return;
    if (!confirm('Are you sure you want to approve this fund request?')) return;

    try {
      setLoading(true);
      const financeOfficerName = financeOfficer === 'Other' ? customFinanceOfficer : financeOfficer;
      const response = await fundRequestService.update(
        id,
        {
          status: 'approved',
          approvedBySignature1: financeOfficerName || user?.name || 'Approved',
        },
        token!
      );
      if (response.success) {
        navigate('/dashboard');
      } else {
        setError(response.message || 'Failed to approve request');
      }
    } catch (error) {
      setError('Failed to approve request');
    } finally {
      setLoading(false);
    }
  };

  const calculateProgress = () => {
    let completed = 0;
    let total = 8; // Basic fields

    if (formData.prfNo.trim()) completed++;
    if (formData.date) completed++;
    if (formData.requestingDepartment.trim()) completed++;
    if (formData.requestedBy.trim()) completed++;
    if (formData.designation.trim()) completed++;
    if (formData.purpose.trim()) completed++;
    if (formData.justification.trim()) completed++;
    if (formData.items.length > 0 && formData.items.every(item => item.item.trim() && item.description.trim())) completed++;

    return Math.round((completed / total) * 100);
  };

 
  const itemTemplates = [
    { item: 'Office Supplies', brand: '', description: 'General office supplies (paper, pens, folders, etc.)', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Computer Equipment', brand: '', description: 'Laptop/PC hardware and accessories', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Printer Supplies', brand: '', description: 'Toner cartridges, ink, paper for printers', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Furniture', brand: '', description: 'Office furniture (chairs, desks, cabinets)', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Software License', brand: '', description: 'Software subscriptions and licenses', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Training Materials', brand: '', description: 'Books, manuals, training resources', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Communication Equipment', brand: '', description: 'Phones, headsets, communication devices', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
    { item: 'Maintenance/Repair', brand: '', description: 'Equipment maintenance and repair services', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' },
  ];

  const applyTemplate = (template: any) => {
    const newItem = { ...template };
    setFormData({ ...formData, items: [...formData.items, newItem] });
    setHasUnsavedChanges(true);
    setShowTemplates(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <img src="/app/assets/images/ftccLogo.jpg" alt="FTCC Logo" className="h-16 sm:h-20 md:h-24" />
          <Button variant="secondary" onClick={() => navigate('/dashboard')} size="sm">
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            {isEdit ? 'Edit Fund Request' : 'Create New Fund Request'}
          </h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            {autoSaving && <span className="text-sm text-gray-500">Auto-saving...</span>}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 hidden sm:block">Progress:</span>
              <div className="w-24 sm:w-32 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${calculateProgress()}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-800">{calculateProgress()}%</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-6 rounded-lg shadow space-y-6">
          {error && <p className="text-red-600">{error}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Input
                label="PRF No"
                value={formData.prfNo}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormData({ ...formData, prfNo: value });
                  }
                }}
                required
              />
              {validationErrors.prfNo && <p className="text-red-500 text-sm mt-1">{validationErrors.prfNo}</p>}
            </div>
            <div>
              <Input
                label="Date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              {validationErrors.date && <p className="text-red-500 text-sm mt-1">{validationErrors.date}</p>}
            </div>
            <div>
              <Input
                label="Requesting Department"
                value={formData.requestingDepartment}
                onChange={(e) => setFormData({ ...formData, requestingDepartment: e.target.value })}
                required
              />
              {validationErrors.requestingDepartment && <p className="text-red-500 text-sm mt-1">{validationErrors.requestingDepartment}</p>}
            </div>
            <div>
              <Input
                label="Requested By"
                value={formData.requestedBy}
                onChange={(e) => setFormData({ ...formData, requestedBy: e.target.value })}
                required
              />
              {validationErrors.requestedBy && <p className="text-red-500 text-sm mt-1">{validationErrors.requestedBy}</p>}
            </div>
            <div>
              <Input
                label="Designation"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required
              />
              {validationErrors.designation && <p className="text-red-500 text-sm mt-1">{validationErrors.designation}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                value={formData.priority || 'normal'}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget Code</label>
              <input
                type="text"
                value={formData.budgetCode || ''}
                onChange={(e) => setFormData({ ...formData, budgetCode: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="e.g., BUD-2024-001"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Code</label>
              <input
                type="text"
                value={formData.projectCode || ''}
                onChange={(e) => setFormData({ ...formData, projectCode: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="e.g., PRJ-2024-001"
              />
            </div>
          </div>

          <div>
            <TextArea
              label="Purpose of Request"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              rows={3}
              required
            />
            {validationErrors.purpose && <p className="text-red-500 text-sm mt-1">{validationErrors.purpose}</p>}
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Items/Services Requested</h3>
              <div className="relative">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowTemplates(!showTemplates)}
                >
                  📋 Use Template
                </Button>
                {showTemplates && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-10">
                    <div className="p-2 max-h-64 overflow-y-auto">
                      {itemTemplates.map((template, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => applyTemplate(template)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                        >
                          {template.item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="border rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Brand</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Qty</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Unit Price (₱)</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total (₱)</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remarks</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {formData.items.map((item, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={item.item}
                          onChange={(e) => updateItem(index, 'item', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-sm"
                          required
                        />
                        {validationErrors[`items.${index}.item`] && <p className="text-red-500 text-xs mt-1">{validationErrors[`items.${index}.item`]}</p>}
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={item.brand}
                          onChange={(e) => updateItem(index, 'brand', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(index, 'description', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-sm"
                          required
                        />
                        {validationErrors[`items.${index}.description`] && <p className="text-red-500 text-xs mt-1">{validationErrors[`items.${index}.description`]}</p>}
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={item.supplier || ''}
                          onChange={(e) => updateItem(index, 'supplier', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          value={item.qty}
                          onChange={(e) => updateItem(index, 'qty', parseInt(e.target.value) || 0)}
                          className="w-20 px-2 py-1 border rounded text-sm text-center"
                          required
                        />
                        {validationErrors[`items.${index}.qty`] && <p className="text-red-500 text-xs mt-1">{validationErrors[`items.${index}.qty`]}</p>}
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                          className="w-24 px-2 py-1 border rounded text-sm text-right"
                          required
                        />
                        {validationErrors[`items.${index}.unitPrice`] && <p className="text-red-500 text-xs mt-1">{validationErrors[`items.${index}.unitPrice`]}</p>}
                      </td>
                      <td className="px-4 py-2 text-right text-sm font-medium">
                        ₱{item.totalPrice.toFixed(2)}
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={item.remarks}
                          onChange={(e) => updateItem(index, 'remarks', e.target.value)}
                          className="w-full px-2 py-1 border rounded text-sm"
                        />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => duplicateItem(index)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                            title="Duplicate"
                          >
                            📋
                          </button>
                          {formData.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                              title="Remove"
                            >
                              🗑️
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button type="button" variant="secondary" onClick={addItem} className="mt-4">
              Add Item
            </Button>
          </div>

          <div className="border-t pt-4 dark:border-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">Estimated Amount</label>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">₱{formData.estimatedAmount.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div>
            <TextArea
              label="Justification for Purchase"
              value={formData.justification}
              onChange={(e) => setFormData({ ...formData, justification: e.target.value })}
              rows={4}
              required
            />
            {validationErrors.justification && <p className="text-red-500 text-sm mt-1">{validationErrors.justification}</p>}
          </div>


          <div className="border-t pt-4" >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Approval Signatures</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Approved By (Finance Officer)</label>
              <select
                value={financeOfficer}
                onChange={(e) => setFinanceOfficer(e.target.value)}
                className=" px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="Chairman Nelson Cheng">Chairman Nelson Cheng</option>
                <option value="Other">Other</option>
              </select>
              {financeOfficer === 'Other' && (
                <input
                  type="text"
                  value={customFinanceOfficer}
                  onChange={(e) => setCustomFinanceOfficer(e.target.value)}
                  placeholder="Enter name"
                  className="w-half px-3 py-2 border border-gray-300 rounded-md text-sm mt-2 ml-4"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            
            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading ? 'Saving...' : isEdit ? 'Update Request' : 'Submit Request'}
            </Button>
            {isEdit && (
              <Button
                type="button"
                onClick={handleApprove}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 w-full sm:w-auto"
              >
                Approve Request
              </Button>
            )}
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (confirm('Are you sure you want to clear the form? All data will be lost.')) {
                  setFormData({
                    prfNo: '',
                    date: new Date().toISOString().split('T')[0],
                    requestingDepartment:  '',
                    requestedBy: '',
                    designation: '',
                    purpose: '',
                    justification: '',
                    items: [{ item: '', brand: '', description: '', qty: 1, unitPrice: 0, totalPrice: 0, remarks: '' }],
                    estimatedAmount: 0,
                  });
                  setHasUnsavedChanges(false);
                }
              }}
              className="w-full sm:w-auto"
            >
              Clear Form
            </Button>
            
          </div>
        </form>
      </main>
    </div>
  );
};
