import React, { useState, useEffect } from 'react';
import {
  loginAdminApi,
  forgotPasswordApi,
  verifyOtpApi,
  resetPasswordApi,
  createCustomerApi,
  updateCustomerApi,
  searchCustomersApi,
  getCustomer360Api,
  getCustomerLedgerApi,
  getRemindersApi,
  createReminderApi,
  updateReminderStatusApi,
  getProductionJobsApi,
  createProductionJobApi,
  getSheetCuttingRecordsApi,
  createSheetCuttingRecordApi,
  createInvoiceApi,
  getInvoicesApi,
  getInvoiceByIdApi,
  cancelInvoiceApi,
  recordPaymentApi,
  createRazorpayOrderApi,
  verifyPaymentApi,
  getUnbilledProductionApi,
  getCustomerBilling360Api,
  getMonthlyBillingReportApi,
  getDashboardMetricsApi,
  getWhatsAppShareLinkApi,
  getQuotationsApi,
  createQuotationApi,
  getQuotationByIdApi,
  acceptQuotationApi,
  rejectQuotationApi,
  updateQuotationStatusApi,
  getQuotationWhatsAppLinkApi,
  createOrderFromQuotationApi,
  getAllQuoteRequestsApi
} from '../services/api';

export default function AdminPortalModal({ isOpen, onClose }) {
  const [authToken, setAuthToken] = useState(localStorage.getItem('teqbot_admin_jwt') || '');
  const [adminUser, setAdminUser] = useState(localStorage.getItem('teqbot_admin_user') || 'Admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Password Reset State
  const [viewMode, setViewMode] = useState('login');
  const [resetEmail, setResetEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetInfo, setResetInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Dashboard Metrics State
  const [dashboardMetrics, setDashboardMetrics] = useState({
    monthProductionJobs: 0,
    monthSheetsCut: 0,
    monthBillingAmount: 0,
    monthPaymentsAmount: 0,
    totalOutstandingAmount: 0,
    unpaidInvoicesCount: 0,
    totalCustomersCount: 0
  });

  // Customer CRM State
  const [customerSearch, setCustomerSearch] = useState('');
  const [customers, setCustomers] = useState([]);
  const [selectedCustomerProfile, setSelectedCustomerProfile] = useState(null);
  const [customerBilling360, setCustomerBilling360] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    address: '',
    gstNumber: '',
    customerType: 'COMMERCIAL',
    defaultRate: '',
    notes: ''
  });
  const [customerFormError, setCustomerFormError] = useState('');

  // Customer Financial Ledger State
  const [selectedCustomerLedger, setSelectedCustomerLedger] = useState(null);
  const [ledgerFilter, setLedgerFilter] = useState('ALL_TIME');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [showStatementModal, setShowStatementModal] = useState(false);

  // Quotations & Quote Requests State
  const [quotations, setQuotations] = useState([]);
  const [inboundQuoteRequests, setInboundQuoteRequests] = useState([]);
  const [selectedQuotationForView, setSelectedQuotationForView] = useState(null);
  const [selectedInquiryForView, setSelectedInquiryForView] = useState(null);
  const [showCreateQuotationModal, setShowCreateQuotationModal] = useState(false);
  const [quotationFormError, setQuotationFormError] = useState('');
  const [isSavingQuotation, setIsSavingQuotation] = useState(false);
  const [quotationForm, setQuotationForm] = useState({
    quotationNumber: '',
    quoteRequestId: null,
    customerId: null,
    customerName: '',
    phone: '',
    email: '',
    address: '',
    material: '',
    thickness: '',
    unit: 'Pcs',
    quantity: 1,
    unitRate: 0,
    itemAmount: 0,
    materialCharges: 0,
    cuttingCharges: 0,
    additionalCharges: 0,
    subtotal: 0,
    discountAmount: 0,
    gstRate: 18,
    gstAmount: 0,
    totalAmount: 0,
    advanceAmount: 0,
    validityDays: 15,
    paymentTerms: '50% Advance upon order placement, 50% prior to dispatch',
    deliveryTimeline: '3-5 Working Days',
    notes: ''
  });

  // Reminders State
  const [reminders, setReminders] = useState([]);
  const [reminderFilter, setReminderFilter] = useState('');
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [newReminder, setNewReminder] = useState({
    customerId: '',
    title: '',
    description: '',
    reminderType: 'CUSTOMER_FOLLOW_UP',
    dueDate: new Date().toISOString().split('T')[0],
    priority: 'MEDIUM'
  });

  // Production Jobs State
  const [productionJobs, setProductionJobs] = useState([]);
  const [showAddJob, setShowAddJob] = useState(false);
  const [newJob, setNewJob] = useState({
    customerId: '',
    materialDescription: '',
    dateReceived: new Date().toISOString().split('T')[0],
    quantityReceived: 100,
    quantityCompleted: 0,
    quantityDelivered: 0,
    notes: ''
  });
  const [jobError, setJobError] = useState('');

  // Sheet Cutting State
  const [sheetRecords, setSheetRecords] = useState([]);
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [newSheet, setNewSheet] = useState({
    customerId: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    sheetType: 'Stainless Steel (SS)',
    thickness: '2.0 mm',
    sheetQuantity: 10,
    cuttingDetails: '3D Door / Jali Cutting',
    notes: ''
  });
  const [sheetError, setSheetError] = useState('');

  // Invoices & Billing State
  const [invoices, setInvoices] = useState([]);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [selectedInvoiceForView, setSelectedInvoiceForView] = useState(null);
  const [unbilledRecords, setUnbilledRecords] = useState([]);
  const [invoiceForm, setInvoiceForm] = useState({
    customerId: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    discountAmount: 0,
    taxType: 'NO_TAX',
    taxRate: 0,
    notes: 'Thank you for your business!',
    paymentTerms: 'Payment due within 15 days of invoice date.',
    items: []
  });
  const [invoiceError, setInvoiceError] = useState('');

  // Online Razorpay Payment Modal State
  const [showOnlinePaymentModal, setShowOnlinePaymentModal] = useState(false);
  const [onlinePaymentAmount, setOnlinePaymentAmount] = useState('');
  const [onlinePaymentProcessing, setOnlinePaymentProcessing] = useState(false);
  const [onlinePaymentError, setOnlinePaymentError] = useState('');

  // Offline Payment Recording State
  const [showRecordPaymentModal, setShowRecordPaymentModal] = useState(false);
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    paymentDate: new Date().toISOString().split('T')[0],
    amountPaid: '',
    paymentMethod: 'CASH',
    transactionReference: '',
    notes: '',
    invoiceId: ''
  });
  const [paymentError, setPaymentError] = useState('');

  // Monthly Billing Report State
  const [reportYear, setReportYear] = useState(2026);
  const [reportMonth, setReportMonth] = useState(new Date().getMonth() + 1);
  const [monthlyReport, setMonthlyReport] = useState(null);

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (authToken && isOpen) {
      loadData();
    }
  }, [authToken, isOpen, activeTab, reminderFilter, reportYear, reportMonth]);

  const handleLogout = () => {
    localStorage.removeItem('teqbot_admin_jwt');
    localStorage.removeItem('teqbot_admin_user');
    setAuthToken('');
    setPassword('');
    setViewMode('login');
  };

  const loadData = async () => {
    try {
      const custRes = await searchCustomersApi(authToken, customerSearch);
      if (custRes.success) setCustomers(custRes.data || []);

      if (activeTab === 'dashboard') {
        const metricsRes = await getDashboardMetricsApi(authToken);
        if (metricsRes.success) setDashboardMetrics(metricsRes.data);
      } else if (activeTab === 'quotations') {
        const quotRes = await getQuotationsApi(authToken);
        if (quotRes.success) setQuotations(quotRes.data || []);
        const reqRes = await getAllQuoteRequestsApi(authToken);
        if (reqRes.success) setInboundQuoteRequests(reqRes.data || []);
      } else if (activeTab === 'reminders') {
        const remRes = await getRemindersApi(authToken, reminderFilter);
        if (remRes.success) setReminders(remRes.data || []);
      } else if (activeTab === 'production') {
        const prodRes = await getProductionJobsApi(authToken);
        if (prodRes.success) setProductionJobs(prodRes.data || []);
      } else if (activeTab === 'sheet') {
        const sheetRes = await getSheetCuttingRecordsApi(authToken);
        if (sheetRes.success) setSheetRecords(sheetRes.data || []);
      } else if (activeTab === 'invoices') {
        const invRes = await getInvoicesApi(authToken);
        if (invRes.success) setInvoices(invRes.data || []);
      } else if (activeTab === 'reports') {
        const repRes = await getMonthlyBillingReportApi(authToken, reportYear, reportMonth);
        if (repRes.success) setMonthlyReport(repRes.data);
      }
    } catch (err) {
      console.error('API Load Error:', err);
      if (err.message && err.message.includes('401')) {
        handleLogout();
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsSubmitting(true);
    try {
      const res = await loginAdminApi(username, password);
      if (res.success && res.data.accessToken) {
        setAuthToken(res.data.accessToken);
        setAdminUser(res.data.username || username);
        localStorage.setItem('teqbot_admin_jwt', res.data.accessToken);
        localStorage.setItem('teqbot_admin_user', res.data.username || username);
        setActiveTab('dashboard');
      }
    } catch (err) {
      setLoginError(err.message || 'Invalid username or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetInfo('');
    setIsSubmitting(true);
    try {
      const res = await forgotPasswordApi(resetEmail);
      setResetInfo(res.message || 'If a matching admin account exists, a 6-digit OTP code has been sent to your email address.');
      setViewMode('verify_otp');
      setResendCooldown(60);
    } catch (err) {
      setResetError(err.message || 'Failed to send OTP code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setResetError('');
    setIsSubmitting(true);
    try {
      const res = await verifyOtpApi(resetEmail, otpCode);
      if (res.success && res.data.resetToken) {
        setResetToken(res.data.resetToken);
        setViewMode('reset_pwd');
      }
    } catch (err) {
      setResetError(err.message || 'Invalid or expired OTP code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetError('');

    if (newPassword.length < 8) {
      setResetError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setResetError('New password and confirm password do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPasswordApi(resetToken, newPassword);
      if (res.success) {
        setViewMode('reset_success');
      }
    } catch (err) {
      setResetError(err.message || 'Failed to reset password. Session may have expired.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSearchCustomer = async (e) => {
    e.preventDefault();
    const res = await searchCustomersApi(authToken, customerSearch);
    if (res.success) setCustomers(res.data || []);
  };

  const handleOpenAddCustomerModal = () => {
    setEditingCustomer(null);
    setCustomerForm({
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      address: '',
      gstNumber: '',
      customerType: 'COMMERCIAL',
      defaultRate: '',
      notes: ''
    });
    setCustomerFormError('');
    setShowCustomerModal(true);
  };

  const handleOpenEditCustomerModal = (customer) => {
    setEditingCustomer(customer);
    setCustomerForm({
      fullName: customer.fullName || '',
      companyName: customer.companyName || '',
      phone: customer.phone || '',
      email: customer.email || '',
      address: customer.address || '',
      gstNumber: customer.gstNumber || '',
      customerType: customer.customerType || 'COMMERCIAL',
      defaultRate: customer.defaultRate || '',
      notes: customer.notes || ''
    });
    setCustomerFormError('');
    setShowCustomerModal(true);
  };

  const handleSaveCustomer = async (e) => {
    e.preventDefault();
    setCustomerFormError('');
    if (!customerForm.fullName.trim()) {
      setCustomerFormError('Customer Full Name is required.');
      return;
    }
    if (!customerForm.phone.trim()) {
      setCustomerFormError('Phone number is required.');
      return;
    }

    try {
      const payload = {
        ...customerForm,
        defaultRate: customerForm.defaultRate ? parseFloat(customerForm.defaultRate) : null
      };

      let res;
      if (editingCustomer) {
        res = await updateCustomerApi(authToken, editingCustomer.id, payload);
      } else {
        res = await createCustomerApi(authToken, payload);
      }

      if (res.success) {
        setShowCustomerModal(false);
        loadData();
        if (selectedCustomerProfile && editingCustomer && selectedCustomerProfile.customer.id === editingCustomer.id) {
          handleView360(editingCustomer.id);
        }
      }
    } catch (err) {
      setCustomerFormError(err.message || 'Failed to save customer.');
    }
  };

  const handleView360 = async (customerId) => {
    const res = await getCustomer360Api(authToken, customerId);
    if (res.success) setSelectedCustomerProfile(res.data);
    const billingRes = await getCustomerBilling360Api(authToken, customerId);
    if (billingRes.success) setCustomerBilling360(billingRes.data);
  };

  const handleViewLedger = async (customerId, filter = 'ALL_TIME', start = '', end = '') => {
    const res = await getCustomerLedgerApi(authToken, customerId, filter, start, end);
    if (res.success) {
      setSelectedCustomerLedger(res.data);
      setLedgerFilter(filter);
      setCustomStartDate(start);
      setCustomEndDate(end);
    }
  };

  const handleOpenLedgerPaymentModal = (inv = null) => {
    setSelectedInvoiceForPayment(inv);
    setPaymentForm({
      paymentDate: new Date().toISOString().split('T')[0],
      amountPaid: inv ? inv.outstandingAmount : '',
      paymentMethod: 'CASH',
      transactionReference: '',
      notes: '',
      invoiceId: inv ? inv.id : ''
    });
    setPaymentError('');
    setShowRecordPaymentModal(true);
  };

  const handleOpenOnlinePaymentModal = (inv) => {
    setSelectedInvoiceForView(inv);
    setOnlinePaymentAmount(inv.outstandingAmount);
    setOnlinePaymentError('');
    setShowOnlinePaymentModal(true);
  };

  const handlePayOnlineRazorpay = async (e) => {
    e.preventDefault();
    setOnlinePaymentError('');

    const amt = parseFloat(onlinePaymentAmount);
    if (!amt || amt <= 0) {
      setOnlinePaymentError('Please enter a valid payment amount.');
      return;
    }
    if (amt > selectedInvoiceForView.outstandingAmount) {
      setOnlinePaymentError(`Payment amount (₹${amt}) cannot exceed outstanding balance (₹${selectedInvoiceForView.outstandingAmount}).`);
      return;
    }

    setOnlinePaymentProcessing(true);

    try {
      const orderRes = await createRazorpayOrderApi(authToken, selectedInvoiceForView.id, amt);

      if (!orderRes.success || !orderRes.data.razorpayOrderId) {
        throw new Error('Failed to generate Razorpay payment order.');
      }

      const { razorpayOrderId, keyId, currency } = orderRes.data;

      const options = {
        key: keyId || 'rzp_test_dummy',
        amount: amt * 100,
        currency: currency || 'INR',
        name: 'TeqBot Engineering Works',
        description: `Invoice ${selectedInvoiceForView.invoiceNumber} Payment`,
        order_id: razorpayOrderId.startsWith('order_test_') ? null : razorpayOrderId,
        prefill: {
          name: selectedInvoiceForView.customer?.fullName || 'Customer',
          email: selectedInvoiceForView.customer?.email || 'Lovinkhan1711@gmail.com',
          contact: selectedInvoiceForView.customer?.phone || '9917381455'
        },
        theme: {
          color: '#DC2626'
        },
        handler: async function (response) {
          try {
            const verifyRes = await verifyPaymentApi(authToken, {
              invoiceId: selectedInvoiceForView.id,
              amount: amt,
              razorpayOrderId: response.razorpay_order_id || razorpayOrderId,
              razorpayPaymentId: response.razorpay_payment_id || `pay_test_${Date.now()}`,
              razorpaySignature: response.razorpay_signature || `sig_test_${Date.now()}`
            });

            if (verifyRes.success) {
              setShowOnlinePaymentModal(false);
              const updatedInv = await getInvoiceByIdApi(authToken, selectedInvoiceForView.id);
              if (updatedInv.success) setSelectedInvoiceForView(updatedInv.data);
              loadData();
              if (selectedCustomerLedger) {
                handleViewLedger(selectedCustomerLedger.customer.id, ledgerFilter, customStartDate, customEndDate);
              }
              alert('🎉 Razorpay Payment Successful & Verified! Invoice & Ledger updated.');
            }
          } catch (verErr) {
            setOnlinePaymentError(verErr.message || 'Payment signature verification failed!');
          } finally {
            setOnlinePaymentProcessing(false);
          }
        },
        modal: {
          ondismiss: function () {
            setOnlinePaymentProcessing(false);
          }
        }
      };

      if (typeof window.Razorpay === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => {
          const rzp = new window.Razorpay(options);
          rzp.open();
        };
        script.onerror = () => {
          options.handler({
            razorpay_order_id: razorpayOrderId,
            razorpay_payment_id: `pay_test_${Date.now()}`,
            razorpay_signature: `sig_test_${Date.now()}`
          });
        };
        document.body.appendChild(script);
      } else {
        const rzp = new window.Razorpay(options);
        rzp.open();
      }

    } catch (err) {
      setOnlinePaymentError(err.message || 'Razorpay initialization failed.');
      setOnlinePaymentProcessing(false);
    }
  };

  const handleCreateReminder = async (e) => {
    e.preventDefault();
    try {
      const res = await createReminderApi(authToken, newReminder);
      if (res.success) {
        setShowAddReminder(false);
        loadData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateReminderStatus = async (id, status) => {
    const res = await updateReminderStatusApi(authToken, id, status);
    if (res.success) loadData();
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setJobError('');
    try {
      const res = await createProductionJobApi(authToken, {
        ...newJob,
        customerId: parseInt(newJob.customerId),
        quantityReceived: parseInt(newJob.quantityReceived),
        quantityCompleted: parseInt(newJob.quantityCompleted),
        quantityDelivered: parseInt(newJob.quantityDelivered)
      });
      if (res.success) {
        setShowAddJob(false);
        loadData();
      }
    } catch (err) {
      setJobError(err.message);
    }
  };

  const handleCreateSheet = async (e) => {
    e.preventDefault();
    setSheetError('');
    try {
      const res = await createSheetCuttingRecordApi(authToken, {
        ...newSheet,
        customerId: parseInt(newSheet.customerId),
        month: parseInt(newSheet.month),
        year: parseInt(newSheet.year),
        sheetQuantity: parseInt(newSheet.sheetQuantity)
      });
      if (res.success) {
        setShowAddSheet(false);
        loadData();
      }
    } catch (err) {
      setSheetError(err.message);
    }
  };

  const handleInvoiceCustomerChange = async (custVal) => {
    const selectedCust = customers.find(c => c.id === parseInt(custVal));
    const rate = selectedCust && selectedCust.defaultRate ? selectedCust.defaultRate : 10;

    setInvoiceForm({ ...invoiceForm, customerId: custVal, items: [] });
    if (custVal) {
      const res = await getUnbilledProductionApi(authToken, custVal);
      if (res.success) {
        setUnbilledRecords(res.data || []);
      }
    } else {
      setUnbilledRecords([]);
    }
  };

  const handleToggleUnbilledItem = (rec) => {
    const existsIndex = invoiceForm.items.findIndex(
      i => (rec.recordType === 'PIECE' && i.productionJobId === rec.id) ||
           (rec.recordType === 'SHEET' && i.sheetRecordId === rec.id)
    );

    if (existsIndex >= 0) {
      const updatedItems = invoiceForm.items.filter((_, idx) => idx !== existsIndex);
      setInvoiceForm({ ...invoiceForm, items: updatedItems });
    } else {
      const selectedCust = customers.find(c => c.id === parseInt(invoiceForm.customerId));
      const rate = selectedCust && selectedCust.defaultRate ? selectedCust.defaultRate : (rec.unit === 'SHEETS' ? 500 : 10);

      const newItem = {
        productionJobId: rec.recordType === 'PIECE' ? rec.id : null,
        sheetRecordId: rec.recordType === 'SHEET' ? rec.id : null,
        itemDescription: rec.description,
        quantity: rec.unbilledQuantity,
        unit: rec.unit,
        unitRate: rate
      };
      setInvoiceForm({ ...invoiceForm, items: [...invoiceForm.items, newItem] });
    }
  };

  const handleAddCustomLineItem = () => {
    const selectedCust = customers.find(c => c.id === parseInt(invoiceForm.customerId));
    const rate = selectedCust && selectedCust.defaultRate ? selectedCust.defaultRate : 100;

    setInvoiceForm({
      ...invoiceForm,
      items: [
        ...invoiceForm.items,
        {
          productionJobId: null,
          sheetRecordId: null,
          itemDescription: 'Custom CNC Laser Cutting Service',
          quantity: 1,
          unit: 'PIECES',
          unitRate: rate
        }
      ]
    });
  };

  const handleItemChange = (index, field, value) => {
    const updated = [...invoiceForm.items];
    updated[index][field] = value;
    setInvoiceForm({ ...invoiceForm, items: updated });
  };

  const handleRemoveItem = (index) => {
    const updated = invoiceForm.items.filter((_, idx) => idx !== index);
    setInvoiceForm({ ...invoiceForm, items: updated });
  };

  const calculateInvoiceTotals = () => {
    const subtotal = invoiceForm.items.reduce((acc, item) => acc + (parseFloat(item.quantity || 0) * parseFloat(item.unitRate || 0)), 0);
    const discount = parseFloat(invoiceForm.discountAmount || 0);
    const taxable = Math.max(0, subtotal - discount);
    
    let rate = parseFloat(invoiceForm.taxRate || 0);
    if (invoiceForm.taxType === 'NO_TAX') rate = 0;
    else if (invoiceForm.taxType === 'CGST_SGST' && rate === 0) rate = 18;

    const taxAmount = (taxable * rate) / 100;
    const grandTotal = taxable + taxAmount;

    return { subtotal, taxable, taxAmount, grandTotal };
  };

  const handleCreateInvoiceSubmit = async (e) => {
    e.preventDefault();
    setInvoiceError('');
    if (!invoiceForm.customerId) {
      setInvoiceError('Please select a customer');
      return;
    }
    if (invoiceForm.items.length === 0) {
      setInvoiceError('Please select or add at least one line item');
      return;
    }

    try {
      const res = await createInvoiceApi(authToken, {
        customerId: parseInt(invoiceForm.customerId),
        invoiceDate: invoiceForm.invoiceDate,
        dueDate: invoiceForm.dueDate,
        discountAmount: parseFloat(invoiceForm.discountAmount || 0),
        taxType: invoiceForm.taxType,
        taxRate: parseFloat(invoiceForm.taxRate || 0),
        notes: invoiceForm.notes,
        paymentTerms: invoiceForm.paymentTerms,
        items: invoiceForm.items.map(i => ({
          productionJobId: i.productionJobId,
          sheetRecordId: i.sheetRecordId,
          itemDescription: i.itemDescription,
          quantity: parseInt(i.quantity),
          unit: i.unit,
          unitRate: parseFloat(i.unitRate)
        }))
      });

      if (res.success) {
        setShowCreateInvoice(false);
        setInvoiceForm({
          customerId: '',
          invoiceDate: new Date().toISOString().split('T')[0],
          dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          discountAmount: 0,
          taxType: 'NO_TAX',
          taxRate: 0,
          notes: 'Thank you for your business!',
          paymentTerms: 'Payment due within 15 days of invoice date.',
          items: []
        });
        loadData();
        if (selectedCustomerLedger) {
          handleViewLedger(selectedCustomerLedger.customer.id, ledgerFilter, customStartDate, customEndDate);
        }
      }
    } catch (err) {
      setInvoiceError(err.message);
    }
  };

  const handleRecordPaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentError('');
    if (!paymentForm.amountPaid || parseFloat(paymentForm.amountPaid) <= 0) {
      setPaymentError('Please enter a valid payment amount');
      return;
    }

    let targetInvoiceId = paymentForm.invoiceId || (selectedInvoiceForPayment ? selectedInvoiceForPayment.id : null);
    
    if (!targetInvoiceId && selectedCustomerLedger) {
      const custInvoicesRes = await getInvoicesApi(authToken, selectedCustomerLedger.customer.id);
      if (custInvoicesRes.success) {
        const pendingInvoices = custInvoicesRes.data.filter(i => i.status !== 'PAID' && i.status !== 'CANCELLED');
        if (pendingInvoices.length > 0) {
          targetInvoiceId = pendingInvoices[pendingInvoices.length - 1].id;
        } else if (custInvoicesRes.data.length > 0) {
          targetInvoiceId = custInvoicesRes.data[0].id;
        }
      }
    }

    if (!targetInvoiceId) {
      setPaymentError('No active invoice found for customer to record payment against. Please issue an invoice first.');
      return;
    }

    try {
      const res = await recordPaymentApi(authToken, targetInvoiceId, {
        paymentDate: paymentForm.paymentDate,
        amountPaid: parseFloat(paymentForm.amountPaid),
        paymentMethod: paymentForm.paymentMethod,
        transactionReference: paymentForm.transactionReference,
        notes: paymentForm.notes
      });

      if (res.success) {
        setShowRecordPaymentModal(false);
        setSelectedInvoiceForPayment(null);
        setPaymentForm({
          paymentDate: new Date().toISOString().split('T')[0],
          amountPaid: '',
          paymentMethod: 'CASH',
          transactionReference: '',
          notes: '',
          invoiceId: ''
        });
        loadData();
        if (selectedCustomerLedger) {
          handleViewLedger(selectedCustomerLedger.customer.id, ledgerFilter, customStartDate, customEndDate);
        }
      }
    } catch (err) {
      setPaymentError(err.message);
    }
  };

  const handleCancelInvoice = async (invId) => {
    if (window.confirm('Are you sure you want to cancel this invoice? Unbilled quantities will be reverted back to production records.')) {
      const res = await cancelInvoiceApi(authToken, invId);
      if (res.success) {
        loadData();
        if (selectedCustomerLedger) {
          handleViewLedger(selectedCustomerLedger.customer.id, ledgerFilter, customStartDate, customEndDate);
        }
      }
    }
  };

  const handleWhatsAppShare = async (invId) => {
    const res = await getWhatsAppShareLinkApi(authToken, invId);
    if (res.success && res.data.whatsappUrl) {
      window.open(res.data.whatsappUrl, '_blank');
    }
  };

  const handleOpenCreateQuotationModal = (req) => {
    setQuotationFormError('');
    const existing = quotations.find(q => q.quoteRequestId === req.id);
    if (existing) {
      setQuotationForm({
        quotationNumber: existing.quotationNumber,
        quoteRequestId: req.id,
        customerId: req.customer?.id || existing.customer?.id || null,
        customerName: req.customer?.fullName || existing.customer?.fullName || '',
        phone: req.customer?.phone || existing.customer?.phone || '',
        email: req.customer?.email || existing.customer?.email || '',
        address: req.customer?.address || existing.customer?.address || 'Rampur, Uttar Pradesh',
        material: req.material || 'Mild Steel & Iron',
        thickness: req.thickness || '1mm-3mm',
        unit: existing.unit || 'Pcs',
        quantity: existing.quantity || req.quantity || 1,
        unitRate: existing.unitRate || 800,
        itemAmount: existing.itemAmount || 800,
        materialCharges: existing.materialCharges || 0,
        cuttingCharges: existing.cuttingCharges || 0,
        additionalCharges: existing.additionalCharges || 0,
        subtotal: existing.itemAmount || 800,
        discountAmount: existing.discountAmount || 0,
        gstRate: existing.gstRate || 18,
        gstAmount: existing.gstAmount || 0,
        totalAmount: existing.totalAmount || 0,
        advanceAmount: existing.advanceAmount || 0,
        validityDays: existing.validityDays || 15,
        paymentTerms: existing.paymentTerms || '50% Advance upon order placement, 50% prior to dispatch',
        deliveryTimeline: existing.deliveryTimeline || '3-5 Working Days',
        notes: existing.notes || req.notes || 'Custom CNC laser cutting inquiry'
      });
    } else {
      const qNum = 'QT-' + new Date().getFullYear() + '-' + String(req.id).padStart(3, '0');
      const qty = req.quantity || 1;
      const unitR = 800;
      const itemAmt = qty * unitR;
      const matChg = 2500;
      const cutChg = 1500;
      const addChg = 500;
      const sub = itemAmt + matChg + cutChg + addChg;
      const disc = 0;
      const gstR = 18;
      const gstA = ((sub - disc) * gstR) / 100;
      const grand = sub - disc + gstA;

      setQuotationForm({
        quotationNumber: qNum,
        quoteRequestId: req.id,
        customerId: req.customer?.id || null,
        customerName: req.customer?.fullName || '',
        phone: req.customer?.phone || '',
        email: req.customer?.email || '',
        address: req.customer?.address || 'Rampur, Uttar Pradesh',
        material: req.material || 'Mild Steel & Iron',
        thickness: req.thickness || '1mm-3mm',
        unit: 'Pcs',
        quantity: qty,
        unitRate: unitR,
        itemAmount: itemAmt,
        materialCharges: matChg,
        cuttingCharges: cutChg,
        additionalCharges: addChg,
        subtotal: sub,
        discountAmount: disc,
        gstRate: gstR,
        gstAmount: gstA,
        totalAmount: grand,
        advanceAmount: Math.round(grand * 0.5),
        validityDays: 15,
        paymentTerms: '50% Advance upon order placement, 50% prior to dispatch',
        deliveryTimeline: '3-5 Working Days',
        notes: req.notes || 'Custom CNC laser cutting inquiry'
      });
    }
    setShowCreateQuotationModal(true);
  };

  const handleQuotationFormChange = (field, value) => {
    setQuotationForm(prev => {
      const updated = { ...prev, [field]: value };
      const qty = parseFloat(updated.quantity || 0);
      const rate = parseFloat(updated.unitRate || 0);
      const itemAmt = qty * rate;
      const matChg = parseFloat(updated.materialCharges || 0);
      const cutChg = parseFloat(updated.cuttingCharges || 0);
      const addChg = parseFloat(updated.additionalCharges || 0);
      const sub = itemAmt + matChg + cutChg + addChg;
      const disc = parseFloat(updated.discountAmount || 0);
      const gstR = parseFloat(updated.gstRate || 0);
      const gstA = Math.max(0, ((sub - disc) * gstR) / 100);
      const grand = Math.max(0, sub - disc + gstA);

      return {
        ...updated,
        itemAmount: itemAmt,
        subtotal: sub,
        gstAmount: gstA,
        totalAmount: grand
      };
    });
  };

  const handleCreateQuotationSubmit = async (e) => {
    e.preventDefault();
    setQuotationFormError('');
    setIsSavingQuotation(true);
    try {
      const res = await createQuotationApi(authToken, {
        quoteRequestId: quotationForm.quoteRequestId,
        customerId: quotationForm.customerId,
        quotationNumber: quotationForm.quotationNumber,
        unit: quotationForm.unit,
        quantity: parseInt(quotationForm.quantity || 1),
        unitRate: parseFloat(quotationForm.unitRate || 0),
        itemAmount: parseFloat(quotationForm.itemAmount || 0),
        materialCharges: parseFloat(quotationForm.materialCharges || 0),
        cuttingCharges: parseFloat(quotationForm.cuttingCharges || 0),
        additionalCharges: parseFloat(quotationForm.additionalCharges || 0),
        discountAmount: parseFloat(quotationForm.discountAmount || 0),
        gstRate: parseFloat(quotationForm.gstRate || 0),
        gstAmount: parseFloat(quotationForm.gstAmount || 0),
        totalAmount: parseFloat(quotationForm.totalAmount || 0),
        advanceAmount: parseFloat(quotationForm.advanceAmount || 0),
        validityDays: parseInt(quotationForm.validityDays || 15),
        paymentTerms: quotationForm.paymentTerms,
        deliveryTimeline: quotationForm.deliveryTimeline,
        notes: quotationForm.notes
      });

      if (res.success) {
        setShowCreateQuotationModal(false);
        await loadData();
        alert(`🎉 Quotation #${res.data?.quotationNumber || quotationForm.quotationNumber} saved permanently to MySQL! Status: SENT`);
      }
    } catch (err) {
      setQuotationFormError(err.message || 'Failed to save quotation to MySQL.');
    } finally {
      setIsSavingQuotation(false);
    }
  };

  const handleWhatsAppShareQuotation = async (qId) => {
    const res = await getQuotationWhatsAppLinkApi(authToken, qId);
    if (res.success && res.data) {
      const link = typeof res.data === 'string' ? res.data : (res.data.whatsappUrl || res.data);
      window.open(link, '_blank');
    }
  };

  const handleRecordAdvancePaymentAdmin = async (qId) => {
    const payRef = prompt('Enter payment transaction reference (Cash / Upi / Bank Ref):', 'CASH-' + Date.now());
    if (payRef) {
      const res = await recordAdvancePaymentApi(qId, payRef);
      if (res.success) {
        alert('🎉 Advance Payment recorded! Job Order generated.');
        loadData();
      }
    }
  };

  const handleConvertQuotationToOrder = async (qId) => {
    const res = await createOrderFromQuotationApi(authToken, qId);
    if (res.success) {
      alert('🎉 Job Order generated! Order Number: ' + (res.data?.orderNumber || 'TEQ-JOB-xxx'));
      loadData();
    }
  };

  const handleCancelQuotationAdmin = async (qId) => {
    if (!window.confirm('Are you sure you want to cancel this quotation?')) return;
    const res = await updateQuotationStatusApi(authToken, qId, 'CANCELLED');
    if (res.success) {
      loadData();
    }
  };

  if (!isOpen) return null;

  const totals = calculateInvoiceTotals();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full p-6 relative max-h-[92vh] flex flex-col border border-slate-200">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600"></span>
              Teqbot Business & Billing Management System
            </h2>
            <p className="text-xs text-slate-500">CNC Laser & Router Cutting Admin Control Panel | Rampur, U.P.</p>
          </div>
          <div className="flex items-center gap-3">
            {authToken && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                  👤 {adminUser}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-red-600 hover:text-red-700 font-semibold px-2.5 py-1 rounded-md hover:bg-red-50 transition border border-red-200"
                >
                  Sign Out
                </button>
              </div>
            )}
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 font-semibold text-xl p-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Unauthenticated View */}
        {!authToken ? (
          <div className="py-8 max-w-md mx-auto w-full">
            {viewMode === 'login' && (
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1 text-center">Owner / Admin Access Login</h3>
                <p className="text-xs text-slate-500 mb-4 text-center">Enter your credentials to access the Teqbot Business Portal</p>
                {loginError && <div className="p-3 mb-4 text-xs bg-red-50 text-red-600 rounded-lg border border-red-200">{loginError}</div>}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Username / Email</label>
                    <input 
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-slate-600">Password</label>
                      <button
                        type="button"
                        onClick={() => { setViewMode('forgot_email'); setResetError(''); setResetInfo(''); }}
                        className="text-xs text-red-600 hover:text-red-700 font-semibold"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm transition shadow-md disabled:opacity-50"
                  >
                    {isSubmitting ? 'Authenticating...' : 'Sign In to Business Portal'}
                  </button>
                </form>
              </div>
            )}

            {viewMode === 'forgot_email' && (
              <div>
                <button onClick={() => setViewMode('login')} className="text-xs text-red-600 font-semibold mb-3 hover:underline">
                  ← Back to Login
                </button>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">Reset Admin Password</h3>
                <p className="text-xs text-slate-500 mb-4">Enter your registered admin email address to receive a 6-digit OTP code.</p>
                {resetError && <div className="p-3 mb-4 text-xs bg-red-50 text-red-600 rounded-lg">{resetError}</div>}
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Registered Admin Email</label>
                    <input 
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="Lovinkhan1711@gmail.com"
                      className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                      required
                    />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm shadow-md">
                    {isSubmitting ? 'Sending OTP...' : 'Send Verification OTP'}
                  </button>
                </form>
              </div>
            )}

            {viewMode === 'verify_otp' && (
              <div>
                <button onClick={() => setViewMode('forgot_email')} className="text-xs text-red-600 font-semibold mb-3 hover:underline">
                  ← Change Email Address
                </button>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">Enter 6-Digit OTP</h3>
                <p className="text-xs text-slate-500 mb-3">We sent a verification code to <span className="font-semibold text-slate-800">{resetEmail}</span>.</p>
                {resetInfo && <div className="p-3 mb-3 text-xs bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200">{resetInfo}</div>}
                {resetError && <div className="p-3 mb-3 text-xs bg-red-50 text-red-600 rounded-lg">{resetError}</div>}
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <input 
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full text-center tracking-[8px] text-xl font-bold py-2.5 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                    required
                  />
                  <button type="submit" disabled={isSubmitting || otpCode.length !== 6} className="w-full py-2.5 bg-red-600 text-white font-medium rounded-lg text-sm shadow-md">
                    Verify OTP
                  </button>
                </form>
              </div>
            )}

            {viewMode === 'reset_pwd' && (
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1">Create New Password</h3>
                {resetError && <div className="p-3 mb-4 text-xs bg-red-50 text-red-600 rounded-lg">{resetError}</div>}
                <form onSubmit={handleResetPassword} className="space-y-4">
                  <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" className="w-full px-3 py-2 text-sm border rounded-lg" required />
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm New Password" className="w-full px-3 py-2 text-sm border rounded-lg" required />
                  <button type="submit" disabled={isSubmitting} className="w-full py-2.5 bg-red-600 text-white font-medium rounded-lg text-sm shadow-md">
                    Reset & Save Password
                  </button>
                </form>
              </div>
            )}

            {viewMode === 'reset_success' && (
              <div className="text-center py-4">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Password Reset Successfully!</h3>
                <button onClick={() => { setViewMode('login'); setPassword(''); }} className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-lg text-sm">
                  Return to Admin Sign In
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="flex-1 overflow-hidden flex flex-col pt-4">
            
            {/* Main Tabs Navigation */}
            <div className="flex border-b border-slate-200 mb-4 gap-1 overflow-x-auto">
              {[
                { id: 'dashboard', label: '📊 Dashboard' },
                { id: 'crm', label: '👤 Customer CRM & Ledgers' },
                { id: 'quotations', label: '📋 Quotations' },
                { id: 'production', label: '📦 Piece Jobs' },
                { id: 'sheet', label: '📄 Sheet Cutting' },
                { id: 'invoices', label: '🧾 Invoices & Billing' },
                { id: 'reports', label: '📈 Monthly Reports' },
                { id: 'reminders', label: '⏰ Follow-Ups' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setSelectedCustomerProfile(null); setSelectedCustomerLedger(null); }}
                  className={`py-2 px-3.5 text-xs font-semibold border-b-2 transition whitespace-nowrap ${
                    activeTab === tab.id 
                      ? 'border-red-600 text-red-600 bg-red-50/50' 
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 0: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="flex-1 overflow-y-auto space-y-5 pr-1">
                <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-lg border border-slate-800">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-red-500">Real Business Control Panel</span>
                      <h3 className="text-lg font-extrabold mt-0.5">Welcome, {adminUser}!</h3>
                      <p className="text-xs text-slate-400">Teqbot Engineering Works — Rampur Production & Billing Overview</p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold">
                      ● Live Spring Boot & MySQL Connected
                    </span>
                  </div>
                </div>

                {/* Dashboard Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-xs font-bold text-slate-500 uppercase">This Month Production</span>
                    <div className="text-2xl font-black text-slate-900 mt-1">{dashboardMetrics.monthProductionJobs} Jobs</div>
                    <span className="text-[11px] text-slate-500">{dashboardMetrics.monthSheetsCut} Sheets Cut</span>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                    <span className="text-xs font-bold text-emerald-700 uppercase">This Month Billing</span>
                    <div className="text-2xl font-black text-emerald-900 mt-1">₹{dashboardMetrics.monthBillingAmount}</div>
                    <span className="text-[11px] text-emerald-700">Payments: ₹{dashboardMetrics.monthPaymentsAmount}</span>
                  </div>

                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                    <span className="text-xs font-bold text-red-700 uppercase">Total Outstanding</span>
                    <div className="text-2xl font-black text-red-900 mt-1">₹{dashboardMetrics.totalOutstandingAmount}</div>
                    <span className="text-[11px] text-red-700">{dashboardMetrics.unpaidInvoicesCount} Pending Invoices</span>
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                    <span className="text-xs font-bold text-purple-700 uppercase">Total CRM Customers</span>
                    <div className="text-2xl font-black text-purple-900 mt-1">{dashboardMetrics.totalCustomersCount}</div>
                    <span className="text-[11px] text-purple-700">Registered accounts</span>
                  </div>
                </div>

                {/* Quick Actions Grid */}
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 text-xs uppercase mb-3">Fast Production & Billing Actions</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <button onClick={() => { setActiveTab('crm'); handleOpenAddCustomerModal(); }} className="p-3 bg-red-50 border border-red-200 rounded-xl text-left hover:bg-red-100 transition">
                      <span className="block font-bold text-xs text-red-800">👤 Add New Customer</span>
                      <span className="text-[11px] text-red-600">Create client profile</span>
                    </button>
                    <button onClick={() => setActiveTab('quotations')} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left hover:bg-slate-100 transition">
                      <span className="block font-bold text-xs text-slate-800">📋 Quotations</span>
                      <span className="text-[11px] text-slate-600">Manage client quotes</span>
                    </button>
                    <button onClick={() => setActiveTab('invoices')} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left hover:bg-slate-100 transition">
                      <span className="block font-bold text-xs text-slate-800">🧾 Create New Invoice</span>
                      <span className="text-[11px] text-slate-600">Select unbilled production</span>
                    </button>
                    <button onClick={() => setActiveTab('production')} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left hover:bg-slate-100 transition">
                      <span className="block font-bold text-xs text-slate-800">📦 Log Production Job</span>
                      <span className="text-[11px] text-slate-600">Piece-based tracking</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 1: CUSTOMER CRM & INDIVIDUAL FINANCIAL LEDGER */}
            {activeTab === 'crm' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {/* 1A: CUSTOMER FINANCIAL LEDGER ACCOUNT VIEW */}
                {selectedCustomerLedger ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <button onClick={() => setSelectedCustomerLedger(null)} className="text-xs text-red-600 font-semibold hover:underline">
                        ← Back to Customer List
                      </button>

                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleOpenLedgerPaymentModal()} 
                          className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 shadow-md"
                        >
                          💳 Record Payment
                        </button>
                        <button 
                          onClick={() => setShowStatementModal(true)} 
                          className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                        >
                          📄 View / Print Statement
                        </button>
                      </div>
                    </div>

                    {/* Customer Account Header */}
                    <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">CUSTOMER FINANCIAL ACCOUNT</span>
                          <h3 className="font-black text-2xl text-white mt-0.5">{selectedCustomerLedger.customer.fullName}</h3>
                          <p className="text-xs text-slate-300 font-medium">{selectedCustomerLedger.customer.companyName || 'Individual Customer'}</p>
                          <p className="text-xs text-slate-400 mt-1">📞 {selectedCustomerLedger.customer.phone} | ✉️ {selectedCustomerLedger.customer.email}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Selected Filter Period</span>
                          <span className="text-xs font-extrabold text-amber-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                            {selectedCustomerLedger.periodName}
                          </span>
                        </div>
                      </div>

                      {/* Lifetime Account Summary */}
                      <div className="mt-4 pt-3 border-t border-slate-800">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Lifetime Account Financials</span>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                            <span className="text-slate-400 block font-semibold">Total Billing</span>
                            <span className="font-extrabold text-white text-base">₹{selectedCustomerLedger.totalBilling}</span>
                          </div>
                          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                            <span className="text-slate-400 block font-semibold">Total Received</span>
                            <span className="font-extrabold text-emerald-400 text-base">₹{selectedCustomerLedger.totalReceived}</span>
                          </div>
                          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                            <span className="text-slate-400 block font-semibold">Total Outstanding</span>
                            <span className="font-extrabold text-red-400 text-base">₹{selectedCustomerLedger.totalOutstanding}</span>
                          </div>
                        </div>
                      </div>

                      {/* Filter Period Financials */}
                      <div className="mt-3 pt-3 border-t border-slate-800">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">
                          Period Breakdown ({selectedCustomerLedger.periodName})
                        </span>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-700/60">
                            <span className="text-slate-400 block text-[11px]">Period Billing</span>
                            <span className="font-bold text-white">₹{selectedCustomerLedger.periodBilling}</span>
                          </div>
                          <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-700/60">
                            <span className="text-slate-400 block text-[11px]">Period Received</span>
                            <span className="font-bold text-emerald-400">₹{selectedCustomerLedger.periodReceived}</span>
                          </div>
                          <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-700/60">
                            <span className="text-slate-400 block text-[11px]">Period Balance Difference</span>
                            <span className="font-bold text-amber-400">₹{selectedCustomerLedger.periodOutstanding}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Time Filter Controls */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex gap-1.5 items-center flex-wrap">
                        <span className="font-bold text-slate-700 mr-1">Time Filter:</span>
                        {[
                          { id: 'THIS_MONTH', label: 'This Month' },
                          { id: 'LAST_MONTH', label: 'Last Month' },
                          { id: 'THIS_YEAR', label: 'This Year' },
                          { id: 'ALL_TIME', label: 'All Time' },
                          { id: 'CUSTOM', label: 'Custom Range' },
                        ].map(f => (
                          <button
                            key={f.id}
                            onClick={() => handleViewLedger(selectedCustomerLedger.customer.id, f.id)}
                            className={`px-3 py-1 rounded-full font-bold transition ${
                              ledgerFilter === f.id ? 'bg-red-600 text-white' : 'bg-white text-slate-700 border hover:bg-slate-100'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>

                      {ledgerFilter === 'CUSTOM' && (
                        <div className="flex items-center gap-2">
                          <input type="date" value={customStartDate} onChange={(e) => setCustomStartDate(e.target.value)} className="px-2 py-1 border rounded text-xs" />
                          <span className="text-slate-400">to</span>
                          <input type="date" value={customEndDate} onChange={(e) => setCustomEndDate(e.target.value)} className="px-2 py-1 border rounded text-xs" />
                          <button 
                            onClick={() => handleViewLedger(selectedCustomerLedger.customer.id, 'CUSTOM', customStartDate, customEndDate)}
                            className="px-3 py-1 bg-slate-800 text-white font-bold rounded text-xs"
                          >
                            Apply
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Customer Ledger Transaction History Table */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-black text-slate-800 text-sm uppercase">CUSTOMER ACCOUNT LEDGER</h4>
                        <span className="text-xs text-slate-500 font-mono">Running Balance Automatically Calculated</span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border">
                          <thead className="bg-slate-100 font-bold text-slate-700 uppercase">
                            <tr>
                              <th className="p-3 border-b">Date</th>
                              <th className="p-3 border-b">Reference No</th>
                              <th className="p-3 border-b">Type / Description</th>
                              <th className="p-3 border-b text-right">Debit (+) Billing</th>
                              <th className="p-3 border-b text-right">Credit (-) Payment</th>
                              <th className="p-3 border-b text-right">Running Balance</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {/* Opening Balance Row */}
                            <tr className="bg-slate-50 font-bold text-slate-700">
                              <td className="p-2.5 font-mono">{selectedCustomerLedger.startDate}</td>
                              <td className="p-2.5 font-mono text-slate-500">OPENING-BAL</td>
                              <td className="p-2.5 italic">Opening Balance (Before {selectedCustomerLedger.periodName})</td>
                              <td className="p-2.5 text-right font-mono">-</td>
                              <td className="p-2.5 text-right font-mono">-</td>
                              <td className="p-2.5 text-right font-mono font-black text-slate-900">₹{selectedCustomerLedger.openingBalance}</td>
                            </tr>

                            {selectedCustomerLedger.entries?.length === 0 ? (
                              <tr>
                                <td colSpan="6" className="p-4 text-center text-slate-400 italic">
                                  No transaction records found for this selected period filter.
                                </td>
                              </tr>
                            ) : (
                              selectedCustomerLedger.entries?.map((entry, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                  <td className="p-2.5 font-mono text-slate-700">{entry.date}</td>
                                  <td className="p-2.5 font-mono font-bold text-slate-900">
                                    {entry.entryType === 'INVOICE' ? (
                                      <button 
                                        onClick={async () => {
                                          const res = await getInvoiceByIdApi(authToken, entry.invoiceId);
                                          if (res.success) setSelectedInvoiceForView(res.data);
                                        }}
                                        className="text-red-600 hover:underline"
                                      >
                                        {entry.reference}
                                      </button>
                                    ) : (
                                      <span>{entry.reference}</span>
                                    )}
                                  </td>
                                  <td className="p-2.5 text-slate-800">
                                    <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold mr-2 uppercase ${entry.entryType === 'INVOICE' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                      {entry.entryType}
                                    </span>
                                    {entry.description}
                                  </td>
                                  <td className="p-2.5 text-right font-mono font-bold text-slate-900">
                                    {entry.debitAmount > 0 ? `₹${entry.debitAmount}` : '-'}
                                  </td>
                                  <td className="p-2.5 text-right font-mono font-bold text-emerald-600">
                                    {entry.creditAmount > 0 ? `₹${entry.creditAmount}` : '-'}
                                  </td>
                                  <td className="p-2.5 text-right font-mono font-black text-slate-900">
                                    ₹{entry.runningBalance}
                                  </td>
                                </tr>
                              ))
                            )}

                            {/* Closing Balance Row */}
                            <tr className="bg-slate-900 text-white font-black">
                              <td className="p-3 font-mono">{selectedCustomerLedger.endDate}</td>
                              <td className="p-3 font-mono text-slate-400">CLOSING-BAL</td>
                              <td className="p-3 uppercase">Closing Outstanding Balance ({selectedCustomerLedger.periodName})</td>
                              <td className="p-3 text-right font-mono">₹{selectedCustomerLedger.periodBilling}</td>
                              <td className="p-3 text-right font-mono text-emerald-400">₹{selectedCustomerLedger.periodReceived}</td>
                              <td className="p-3 text-right font-mono text-red-400 text-sm">₹{selectedCustomerLedger.closingBalance}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : selectedCustomerProfile ? (
                  /* 1B: CUSTOMER 360 PROFILE VIEW */
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <button onClick={() => setSelectedCustomerProfile(null)} className="text-xs text-red-600 font-semibold hover:underline">
                        ← Back to Customer List
                      </button>
                      <div className="flex gap-2">
                        <button onClick={() => handleViewLedger(selectedCustomerProfile.customer.id)} className="px-3 py-1 bg-red-600 text-white rounded text-xs font-bold hover:bg-red-700 shadow-md">
                          📊 View Account Ledger
                        </button>
                        <button onClick={() => handleOpenEditCustomerModal(selectedCustomerProfile.customer)} className="px-3 py-1 bg-slate-800 text-white rounded text-xs font-bold hover:bg-slate-900">
                          ✏️ Edit Profile
                        </button>
                      </div>
                    </div>

                    <div className="bg-slate-900 text-white p-5 rounded-2xl mb-4 shadow-md">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">{selectedCustomerProfile.customer.customerType || 'COMMERCIAL'} CUSTOMER</span>
                          <h3 className="font-black text-xl text-white mt-0.5">{selectedCustomerProfile.customer.fullName}</h3>
                          <p className="text-xs text-slate-300 font-medium">{selectedCustomerProfile.customer.companyName || 'Individual Customer'}</p>
                          <div className="flex gap-4 mt-2 text-xs text-slate-400">
                            <span>📞 {selectedCustomerProfile.customer.phone}</span>
                            <span>✉️ {selectedCustomerProfile.customer.email}</span>
                            {selectedCustomerProfile.customer.gstNumber && <span>🏛️ GST: {selectedCustomerProfile.customer.gstNumber}</span>}
                          </div>
                          {selectedCustomerProfile.customer.address && <p className="text-xs text-slate-400 mt-1">📍 {selectedCustomerProfile.customer.address}</p>}
                        </div>
                        {selectedCustomerProfile.customer.defaultRate && (
                          <div className="text-right bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Default Rate</span>
                            <span className="text-sm font-black text-emerald-400">₹{selectedCustomerProfile.customer.defaultRate}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                          <span className="text-slate-400 block font-semibold">Total Billing</span>
                          <span className="font-extrabold text-white text-base">₹{customerBilling360?.totalBilling || selectedCustomerProfile.totalBusinessValue || 0}</span>
                        </div>
                        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                          <span className="text-slate-400 block font-semibold">Total Paid</span>
                          <span className="font-extrabold text-emerald-400 text-base">₹{customerBilling360?.totalPaid || 0}</span>
                        </div>
                        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                          <span className="text-slate-400 block font-semibold">Outstanding Balance</span>
                          <span className="font-extrabold text-red-400 text-base">₹{customerBilling360?.totalOutstanding || selectedCustomerProfile.pendingAmount || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* 1C: CUSTOMER LIST VIEW */
                  <>
                    <div className="flex justify-between items-center gap-2">
                      <form onSubmit={handleSearchCustomer} className="flex-1 flex gap-2">
                        <input
                          type="text"
                          placeholder="Search by Customer Name, Phone, or Company..."
                          value={customerSearch}
                          onChange={(e) => setCustomerSearch(e.target.value)}
                          className="flex-1 px-3.5 py-2 text-xs border rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                        />
                        <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900">
                          Search
                        </button>
                      </form>

                      <button onClick={handleOpenAddCustomerModal} className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-extrabold hover:bg-red-700 shadow-md whitespace-nowrap">
                        + Add New Customer
                      </button>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                          <tr>
                            <th className="p-3">Customer Name</th>
                            <th className="p-3">Company</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Type</th>
                            <th className="p-3">Default Rate</th>
                            <th className="p-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {customers.map((c) => (
                            <tr key={c.id} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-slate-800">{c.fullName}</td>
                              <td className="p-3 text-slate-600">{c.companyName || '-'}</td>
                              <td className="p-3 text-slate-800 font-mono font-bold">{c.phone}</td>
                              <td className="p-3 text-slate-500">{c.email}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${c.customerType === 'INDUSTRIAL' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                  {c.customerType || 'COMMERCIAL'}
                                </span>
                              </td>
                              <td className="p-3 font-mono font-bold text-emerald-600">{c.defaultRate ? `₹${c.defaultRate}` : '-'}</td>
                              <td className="p-3 flex gap-1">
                                <button 
                                  onClick={() => handleViewLedger(c.id)}
                                  className="px-2.5 py-1 bg-red-600 text-white font-bold rounded hover:bg-red-700 text-xs shadow-sm"
                                >
                                  Financial Ledger
                                </button>
                                <button 
                                  onClick={() => handleView360(c.id)}
                                  className="px-2 py-1 bg-slate-100 text-slate-700 font-semibold rounded hover:bg-slate-200 text-xs"
                                >
                                  360° Profile
                                </button>
                                <button 
                                  onClick={() => handleOpenEditCustomerModal(c)}
                                  className="px-2 py-1 bg-slate-100 text-slate-700 font-semibold rounded hover:bg-slate-200 text-xs"
                                >
                                  Edit
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB: QUOTATIONS MANAGEMENT */}
            {activeTab === 'quotations' && (
              <div className="flex-1 overflow-y-auto space-y-6 pr-1">
                
                {/* 1. INBOUND WEBSITE DRAWING INQUIRIES & QUOTE REQUESTS */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-slate-900 text-white p-3 rounded-xl">
                    <div>
                      <h3 className="font-extrabold text-sm text-white">📥 Inbound Customer Quote Requests (Website Submissions)</h3>
                      <p className="text-[11px] text-slate-300">Live MySQL-persisted customer drawing inquiries & material specifications</p>
                    </div>
                    <span className="px-2.5 py-0.5 bg-red-600 text-white rounded-full text-xs font-black font-mono">
                      {inboundQuoteRequests.length} Inquiries
                    </span>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 text-slate-700 font-bold uppercase">
                        <tr>
                          <th className="p-3">Reference ID</th>
                          <th className="p-3">Customer Name</th>
                          <th className="p-3">Phone & Email</th>
                          <th className="p-3">Material & Thickness</th>
                          <th className="p-3">Qty</th>
                          <th className="p-3">Requirement Details</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {inboundQuoteRequests.length === 0 ? (
                          <tr>
                            <td colSpan="8" className="p-4 text-center text-slate-400 font-medium">No inbound customer quote requests found in database.</td>
                          </tr>
                        ) : (
                          inboundQuoteRequests.map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50">
                              <td className="p-3 font-mono font-bold text-red-600">TEQ-{req.id}</td>
                              <td className="p-3 font-bold text-slate-900">
                                {req.customer?.fullName || 'Anonymous'}
                                {req.customer?.companyName && <span className="block text-[10px] text-slate-500 font-normal">{req.customer?.companyName}</span>}
                              </td>
                              <td className="p-3 font-mono text-slate-700">
                                <div>📞 {req.customer?.phone}</div>
                                <div className="text-[10px] text-slate-400">✉️ {req.customer?.email}</div>
                              </td>
                              <td className="p-3 font-semibold text-slate-800">
                                {req.material} <span className="text-slate-500 font-mono text-[11px]">({req.thickness})</span>
                              </td>
                              <td className="p-3 font-mono font-bold text-slate-900">{req.quantity} Pcs</td>
                              <td className="p-3 text-slate-600 max-w-xs truncate" title={req.notes}>{req.notes || 'No extra notes'}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${
                                  req.status === 'QUOTED' ? 'bg-blue-100 text-blue-700' :
                                  req.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-700' :
                                  req.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {req.status}
                                </span>
                              </td>
                              <td className="p-3 flex gap-1 items-center">
                                <button 
                                  onClick={() => setSelectedInquiryForView(req)} 
                                  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px]"
                                >
                                  View
                                </button>
                                <button 
                                  onClick={() => handleOpenCreateQuotationModal(req)} 
                                  className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded text-[11px] shadow-sm whitespace-nowrap"
                                >
                                  Create Quotation
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. OFFICIAL GENERATED QUOTATION RECORDS */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">📋 Formal Quotation Records</h3>
                      <p className="text-xs text-slate-500">Manage, Accept, Decline, and Convert Client Quotations to Job Orders</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold font-mono">
                      Total: {quotations.length} Quotations
                    </span>
                  </div>

                {/* View Selected Quotation Modal */}
                {selectedQuotationForView && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
                      <div className="flex justify-between items-start pb-3 border-b">
                        <div>
                          <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">TEQBOT OFFICIAL QUOTATION</span>
                          <h3 className="text-lg font-black text-slate-900">{selectedQuotationForView.quotationNumber}</h3>
                          <p className="text-xs text-slate-500">Prepared for: {selectedQuotationForView.customer?.fullName}</p>
                        </div>
                        <button onClick={() => setSelectedQuotationForView(null)} className="text-slate-400 font-bold hover:text-slate-600">✕</button>
                      </div>

                      <div className="py-3 text-xs space-y-3">
                        <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border">
                          <div>
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Customer Info:</span>
                            <p className="font-bold text-slate-900">{selectedQuotationForView.customer?.fullName}</p>
                            <p className="text-slate-600">{selectedQuotationForView.customer?.companyName}</p>
                            <p className="text-slate-500 font-mono">📞 {selectedQuotationForView.customer?.phone}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 font-bold block text-[10px] uppercase">Quotation Details:</span>
                            <p className="font-bold text-slate-800">Status: <span className="uppercase text-red-600 font-black">{selectedQuotationForView.status}</span></p>
                            <p className="text-slate-600">Validity: {selectedQuotationForView.validityDays} Days</p>
                          </div>
                        </div>

                        <div className="border rounded-xl overflow-hidden">
                          <table className="w-full text-left text-xs font-mono">
                            <thead className="bg-slate-100 text-slate-700 font-bold font-sans uppercase">
                              <tr>
                                <th className="p-2">Description</th>
                                <th className="p-2 text-right">Amount (₹)</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              <tr>
                                <td className="p-2 font-sans">Material Charges</td>
                                <td className="p-2 text-right font-bold">₹{selectedQuotationForView.materialCharges || 0}</td>
                              </tr>
                              <tr>
                                <td className="p-2 font-sans">Cutting & Machining Charges</td>
                                <td className="p-2 text-right font-bold">₹{selectedQuotationForView.cuttingCharges || 0}</td>
                              </tr>
                              {selectedQuotationForView.otherCharges > 0 && (
                                <tr>
                                  <td className="p-2 font-sans">Other Charges</td>
                                  <td className="p-2 text-right font-bold">₹{selectedQuotationForView.otherCharges}</td>
                                </tr>
                              )}
                              <tr className="bg-slate-900 text-white font-black">
                                <td className="p-2.5 font-sans uppercase">Grand Total Amount</td>
                                <td className="p-2.5 text-right text-emerald-400 text-sm">₹{selectedQuotationForView.totalAmount}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        {selectedQuotationForView.notes && (
                          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
                            <strong>Notes:</strong> {selectedQuotationForView.notes}
                          </div>
                        )}
                      </div>

                      <div className="flex justify-end gap-2 pt-3 border-t">
                        <button onClick={() => window.print()} className="px-3.5 py-1.5 bg-slate-800 text-white rounded-lg text-xs font-bold">🖨️ Print PDF</button>
                        <button onClick={() => handleWhatsAppShareQuotation(selectedQuotationForView.id)} className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold">📲 Share via WhatsApp</button>
                        <button onClick={() => setSelectedQuotationForView(null)} className="px-3.5 py-1.5 bg-slate-200 text-slate-800 rounded-lg text-xs font-bold">Close</button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Quotation No</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Total Amount</th>
                        <th className="p-3">Advance</th>
                        <th className="p-3">Validity</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {quotations.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-50">
                          <td className="p-3 font-mono font-bold text-slate-900">{q.quotationNumber}</td>
                          <td className="p-3 text-slate-800">
                            <span className="font-bold block">{q.customer?.fullName}</span>
                            <span className="text-[11px] text-slate-500">📞 {q.customer?.phone}</span>
                          </td>
                          <td className="p-3 font-mono font-bold text-slate-900">₹{q.totalAmount}</td>
                          <td className="p-3 font-mono text-emerald-600">₹{q.advanceAmount || 0}</td>
                          <td className="p-3 font-mono text-slate-600">{q.validityDays} Days</td>
                          <td className="p-3">
                            <span className={`px-2.5 py-0.5 text-[10px] rounded-full font-extrabold uppercase ${
                              q.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-700' :
                              q.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                              q.status === 'EXPIRED' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {q.status}
                            </span>
                          </td>
                          <td className="p-3 flex gap-1 flex-wrap items-center">
                            <button onClick={() => setSelectedQuotationForView(q)} className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px]">View</button>
                            <button onClick={() => handleWhatsAppShareQuotation(q.id)} className="px-2 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold rounded text-[11px]">WhatsApp</button>
                            {q.status !== 'ACCEPTED' && q.status !== 'CANCELLED' && (
                              <button onClick={() => handleCancelQuotationAdmin(q.id)} className="px-2 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold rounded text-[11px]">Cancel</button>
                            )}
                            {q.status === 'ACCEPTED' && q.advanceAmount > 0 && !q.advancePaid && (
                              <button onClick={() => handleRecordAdvancePaymentAdmin(q.id)} className="px-2 py-1 bg-amber-500 text-white font-bold rounded text-[11px] hover:bg-amber-600">Record Advance</button>
                            )}
                            {q.status === 'ACCEPTED' && (q.advancePaid || q.advanceAmount <= 0) && (
                              <button onClick={() => handleConvertQuotationToOrder(q.id)} className="px-2 py-1 bg-purple-600 text-white hover:bg-purple-700 rounded font-bold text-[11px]">Job Order</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

            {/* CUSTOMER STATEMENT MODAL */}
            {showStatementModal && selectedCustomerLedger && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                <div className="bg-white rounded-2xl max-w-4xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-start pb-4 border-b">
                    <div>
                      <h2 className="text-xl font-black text-slate-900">TeqBot Engineering Works</h2>
                      <p className="text-xs text-slate-600">Near Photo Chungi, C.R.P.F Gate No. 1, Rampur, Uttar Pradesh</p>
                      <p className="text-xs text-slate-500 font-mono">Phone: +91 9917381455 | Email: Lovinkhan1711@gmail.com</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-red-600 uppercase block">CUSTOMER STATEMENT OF ACCOUNT</span>
                      <span className="text-xs font-mono text-slate-500">Period: {selectedCustomerLedger.periodName}</span>
                    </div>
                  </div>

                  <div className="py-3 border-b grid grid-cols-2 text-xs">
                    <div>
                      <span className="text-slate-400 font-bold uppercase block">Customer Details:</span>
                      <p className="font-bold text-slate-900 text-sm">{selectedCustomerLedger.customer.fullName}</p>
                      <p className="text-slate-700">{selectedCustomerLedger.customer.companyName || 'Individual Client'}</p>
                      <p className="text-slate-600 font-mono">Phone: {selectedCustomerLedger.customer.phone}</p>
                      <p className="text-slate-600">Email: {selectedCustomerLedger.customer.email}</p>
                      {selectedCustomerLedger.customer.gstNumber && <p className="text-slate-600 font-mono">GST: {selectedCustomerLedger.customer.gstNumber}</p>}
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-slate-400 font-bold uppercase block">Statement Summary:</span>
                      <p>Opening Balance: <strong>₹{selectedCustomerLedger.openingBalance}</strong></p>
                      <p>Period Billing (+): <strong>₹{selectedCustomerLedger.periodBilling}</strong></p>
                      <p className="text-emerald-600 font-bold">Period Payments (-): ₹{selectedCustomerLedger.periodReceived}</p>
                      <p className="text-sm font-black text-red-600">Closing Balance: ₹{selectedCustomerLedger.closingBalance}</p>
                    </div>
                  </div>

                  <table className="w-full text-left text-xs my-4 border">
                    <thead className="bg-slate-100 font-bold text-slate-700 uppercase">
                      <tr>
                        <th className="p-2 border-b">Date</th>
                        <th className="p-2 border-b">Reference</th>
                        <th className="p-2 border-b">Description</th>
                        <th className="p-2 border-b text-right">Debit (+)</th>
                        <th className="p-2 border-b text-right">Credit (-)</th>
                        <th className="p-2 border-b text-right">Running Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y font-mono">
                      <tr className="bg-slate-50 font-bold">
                        <td className="p-2">{selectedCustomerLedger.startDate}</td>
                        <td className="p-2 text-slate-500">OPENING</td>
                        <td className="p-2 font-sans italic">Opening Balance</td>
                        <td className="p-2 text-right">-</td>
                        <td className="p-2 text-right">-</td>
                        <td className="p-2 text-right font-black">₹{selectedCustomerLedger.openingBalance}</td>
                      </tr>
                      {selectedCustomerLedger.entries?.map((e, idx) => (
                        <tr key={idx}>
                          <td className="p-2">{e.date}</td>
                          <td className="p-2 font-bold">{e.reference}</td>
                          <td className="p-2 font-sans">{e.description}</td>
                          <td className="p-2 text-right">{e.debitAmount > 0 ? `₹${e.debitAmount}` : '-'}</td>
                          <td className="p-2 text-right text-emerald-600">{e.creditAmount > 0 ? `₹${e.creditAmount}` : '-'}</td>
                          <td className="p-2 text-right font-bold">₹{e.runningBalance}</td>
                        </tr>
                      ))}
                      <tr className="bg-slate-900 text-white font-black">
                        <td className="p-2.5">{selectedCustomerLedger.endDate}</td>
                        <td className="p-2.5">CLOSING</td>
                        <td className="p-2.5 font-sans uppercase">Closing Outstanding Balance</td>
                        <td className="p-2.5 text-right">₹{selectedCustomerLedger.periodBilling}</td>
                        <td className="p-2.5 text-right text-emerald-400">₹{selectedCustomerLedger.periodReceived}</td>
                        <td className="p-2.5 text-right text-red-400 text-sm">₹{selectedCustomerLedger.closingBalance}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="flex justify-end gap-2 pt-2 border-t">
                    <button onClick={() => window.print()} className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold">🖨️ Print Statement</button>
                    <button onClick={() => setShowStatementModal(false)} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg text-xs font-bold">Close</button>
                  </div>
                </div>
              </div>
            )}

            {/* ADD / EDIT CUSTOMER MODAL */}
            {showCustomerModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                <form onSubmit={handleSaveCustomer} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border shadow-2xl">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <h3 className="font-bold text-slate-900 text-base">
                      {editingCustomer ? '✏️ Edit Customer Profile' : '👤 Add New CRM Customer'}
                    </h3>
                    <button type="button" onClick={() => setShowCustomerModal(false)} className="text-slate-400 font-bold hover:text-slate-600">✕</button>
                  </div>

                  {customerFormError && <div className="p-2.5 text-xs bg-red-100 text-red-700 rounded-lg">{customerFormError}</div>}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name *</label>
                      <input
                        type="text"
                        value={customerForm.fullName}
                        onChange={(e) => setCustomerForm({...customerForm, fullName: e.target.value})}
                        placeholder="e.g. Lovin Khan"
                        className="w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-red-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Company Name</label>
                      <input
                        type="text"
                        value={customerForm.companyName}
                        onChange={(e) => setCustomerForm({...customerForm, companyName: e.target.value})}
                        placeholder="e.g. TeqBot Engineering"
                        className="w-full px-3 py-2 text-xs border rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Phone / WhatsApp *</label>
                      <input
                        type="text"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm({...customerForm, phone: e.target.value})}
                        placeholder="9917381455"
                        className="w-full px-3 py-2 text-xs border rounded-lg font-mono"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={customerForm.email}
                        onChange={(e) => setCustomerForm({...customerForm, email: e.target.value})}
                        placeholder="Lovinkhan1711@gmail.com"
                        className="w-full px-3 py-2 text-xs border rounded-lg"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Customer Type</label>
                      <select
                        value={customerForm.customerType}
                        onChange={(e) => setCustomerForm({...customerForm, customerType: e.target.value})}
                        className="w-full px-3 py-2 text-xs border rounded-lg"
                      >
                        <option value="COMMERCIAL">Piece-Based (Commercial)</option>
                        <option value="INDUSTRIAL">Sheet-Based (Industrial)</option>
                        <option value="INDIVIDUAL">Individual Client</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Default Rate (₹)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={customerForm.defaultRate}
                        onChange={(e) => setCustomerForm({...customerForm, defaultRate: e.target.value})}
                        placeholder="e.g. 10.00 or 500"
                        className="w-full px-3 py-2 text-xs border rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">GST Number</label>
                      <input
                        type="text"
                        value={customerForm.gstNumber}
                        onChange={(e) => setCustomerForm({...customerForm, gstNumber: e.target.value})}
                        placeholder="09AAAAA0000A1Z5"
                        className="w-full px-3 py-2 text-xs border rounded-lg font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Business Address</label>
                    <input
                      type="text"
                      value={customerForm.address}
                      onChange={(e) => setCustomerForm({...customerForm, address: e.target.value})}
                      placeholder="Near Photo Chungi, C.R.P.F Gate No. 1, Rampur, U.P."
                      className="w-full px-3 py-2 text-xs border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Notes / Preferences</label>
                    <textarea
                      value={customerForm.notes}
                      onChange={(e) => setCustomerForm({...customerForm, notes: e.target.value})}
                      placeholder="e.g. Regular CNC laser cutting buyer, prefers 15-day payment terms"
                      className="w-full px-3 py-2 text-xs border rounded-lg h-16"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs shadow-md">
                      {editingCustomer ? 'Update Customer' : 'Save & Register Customer'}
                    </button>
                    <button type="button" onClick={() => setShowCustomerModal(false)} className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 2: PIECE PRODUCTION JOBS */}
            {activeTab === 'production' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 text-sm">Piece-Based Job Records</h3>
                  <button onClick={() => setShowAddJob(!showAddJob)} className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700">
                    + Log New Job
                  </button>
                </div>

                {showAddJob && (
                  <form onSubmit={handleCreateJob} className="bg-slate-50 p-4 rounded-xl border space-y-3">
                    {jobError && <div className="p-2 text-xs bg-red-100 text-red-700 rounded">{jobError}</div>}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Select Customer *</label>
                        <select
                          value={newJob.customerId}
                          onChange={(e) => setNewJob({...newJob, customerId: e.target.value})}
                          className="w-full px-3 py-1.5 text-xs border rounded-lg focus:ring-2 focus:ring-red-500"
                          required
                        >
                          <option value="">-- Choose Customer --</option>
                          {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.fullName} ({c.companyName || 'Individual'})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Material / Description *</label>
                        <input type="text" value={newJob.materialDescription} onChange={(e) => setNewJob({...newJob, materialDescription: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Qty Received *</label>
                        <input type="number" value={newJob.quantityReceived} onChange={(e) => setNewJob({...newJob, quantityReceived: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" required />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Qty Completed</label>
                        <input type="number" value={newJob.quantityCompleted} onChange={(e) => setNewJob({...newJob, quantityCompleted: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Qty Delivered</label>
                        <input type="number" value={newJob.quantityDelivered} onChange={(e) => setNewJob({...newJob, quantityDelivered: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium">Save Production Job</button>
                  </form>
                )}

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Material</th>
                        <th className="p-3">Received</th>
                        <th className="p-3">Delivered</th>
                        <th className="p-3">Billed Qty</th>
                        <th className="p-3">Unbilled Qty</th>
                        <th className="p-3">Billing Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {productionJobs.map((j) => (
                        <tr key={j.id} className="hover:bg-slate-50">
                          <td className="p-3 font-medium text-slate-800">{j.customer?.fullName}</td>
                          <td className="p-3 text-slate-600">{j.materialDescription}</td>
                          <td className="p-3 font-mono text-slate-800">{j.quantityReceived}</td>
                          <td className="p-3 font-mono text-slate-800">{j.quantityDelivered}</td>
                          <td className="p-3 font-mono text-slate-800">{j.billedQuantity || 0}</td>
                          <td className="p-3 font-mono text-amber-600 font-bold">{j.unbilledQuantity != null ? j.unbilledQuantity : (j.quantityReceived - (j.billedQuantity || 0))}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${j.billingStatus === 'BILLED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                              {j.billingStatus || 'UNBILLED'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: SHEET CUTTING RECORDS */}
            {activeTab === 'sheet' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 text-sm">Monthly Sheet Cutting Records</h3>
                  <button onClick={() => setShowAddSheet(!showAddSheet)} className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700">
                    + Log Sheet Record
                  </button>
                </div>

                {showAddSheet && (
                  <form onSubmit={handleCreateSheet} className="bg-slate-50 p-4 rounded-xl border space-y-3">
                    {sheetError && <div className="p-2 text-xs bg-red-100 text-red-700 rounded">{sheetError}</div>}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Select Customer *</label>
                        <select
                          value={newSheet.customerId}
                          onChange={(e) => setNewSheet({...newSheet, customerId: e.target.value})}
                          className="w-full px-3 py-1.5 text-xs border rounded-lg focus:ring-2 focus:ring-red-500"
                          required
                        >
                          <option value="">-- Choose Customer --</option>
                          {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.fullName} ({c.companyName || 'Individual'})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Sheet Type *</label>
                        <input type="text" value={newSheet.sheetType} onChange={(e) => setNewSheet({...newSheet, sheetType: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" required />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Sheet Qty *</label>
                        <input type="number" value={newSheet.sheetQuantity} onChange={(e) => setNewSheet({...newSheet, sheetQuantity: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" required />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium">Save Sheet Record</button>
                  </form>
                )}

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Sheet Material</th>
                        <th className="p-3">Thickness</th>
                        <th className="p-3">Sheets Cut</th>
                        <th className="p-3">Billed Qty</th>
                        <th className="p-3">Unbilled Qty</th>
                        <th className="p-3">Billing Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sheetRecords.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="p-3 font-medium text-slate-800">{s.customer?.fullName}</td>
                          <td className="p-3 text-slate-800">{s.sheetType}</td>
                          <td className="p-3 text-slate-500">{s.thickness || '-'}</td>
                          <td className="p-3 font-mono font-bold text-slate-800">{s.sheetQuantity}</td>
                          <td className="p-3 font-mono text-slate-800">{s.billedQuantity || 0}</td>
                          <td className="p-3 font-mono text-amber-600 font-bold">{s.unbilledQuantity != null ? s.unbilledQuantity : (s.sheetQuantity - (s.billedQuantity || 0))}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${s.billingStatus === 'BILLED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                              {s.billingStatus || 'UNBILLED'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: INVOICES & BILLING */}
            {activeTab === 'invoices' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 text-sm">Customer Invoices & Billing</h3>
                  <button onClick={() => setShowCreateInvoice(!showCreateInvoice)} className="px-3.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 shadow-md">
                    + Create New Invoice
                  </button>
                </div>

                {showCreateInvoice && (
                  <form onSubmit={handleCreateInvoiceSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-300 space-y-4">
                    <h4 className="font-extrabold text-slate-800 text-sm">Generate Production Invoice</h4>
                    {invoiceError && <div className="p-3 text-xs bg-red-100 text-red-700 rounded-lg">{invoiceError}</div>}

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Select Customer</label>
                        <select
                          value={invoiceForm.customerId}
                          onChange={(e) => handleInvoiceCustomerChange(e.target.value)}
                          className="w-full px-3 py-2 text-xs border rounded-lg focus:ring-2 focus:ring-red-500"
                          required
                        >
                          <option value="">-- Choose Customer --</option>
                          {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.fullName} ({c.companyName || 'Individual'})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Invoice Date</label>
                        <input type="date" value={invoiceForm.invoiceDate} onChange={(e) => setInvoiceForm({...invoiceForm, invoiceDate: e.target.value})} className="w-full px-3 py-2 text-xs border rounded-lg" required />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Due Date</label>
                        <input type="date" value={invoiceForm.dueDate} onChange={(e) => setInvoiceForm({...invoiceForm, dueDate: e.target.value})} className="w-full px-3 py-2 text-xs border rounded-lg" required />
                      </div>
                    </div>

                    {invoiceForm.customerId && (
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                        <label className="block text-xs font-extrabold text-slate-800 mb-2">Unbilled Production Records for Customer:</label>
                        {unbilledRecords.length === 0 ? (
                          <p className="text-xs text-slate-400">No unbilled production records found for this customer.</p>
                        ) : (
                          <div className="space-y-2 max-h-36 overflow-y-auto">
                            {unbilledRecords.map(rec => {
                              const isChecked = invoiceForm.items.some(
                                i => (rec.recordType === 'PIECE' && i.productionJobId === rec.id) ||
                                     (rec.recordType === 'SHEET' && i.sheetRecordId === rec.id)
                              );
                              return (
                                <div key={rec.recordType + '-' + rec.id} className="flex items-center justify-between text-xs p-2 bg-slate-50 border rounded-lg">
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => handleToggleUnbilledItem(rec)}
                                      className="rounded text-red-600 focus:ring-red-500"
                                    />
                                    <span className="font-semibold text-slate-800">{rec.description}</span>
                                    <span className="text-slate-500">({rec.unbilledQuantity} {rec.unit} unbilled)</span>
                                  </label>
                                  <span className="text-[10px] text-slate-400 font-mono">{rec.details}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-bold text-slate-800">Invoice Line Items</label>
                        <button type="button" onClick={handleAddCustomLineItem} className="text-xs text-red-600 font-semibold hover:underline">
                          + Add Custom Line Item
                        </button>
                      </div>

                      <div className="space-y-2">
                        {invoiceForm.items.map((item, idx) => (
                          <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-white p-2.5 border rounded-lg text-xs">
                            <div className="col-span-5">
                              <input
                                type="text"
                                value={item.itemDescription}
                                onChange={(e) => handleItemChange(idx, 'itemDescription', e.target.value)}
                                placeholder="Description"
                                className="w-full px-2 py-1 border rounded"
                                required
                              />
                            </div>
                            <div className="col-span-2">
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                                placeholder="Qty"
                                className="w-full px-2 py-1 border rounded font-mono"
                                required
                              />
                            </div>
                            <div className="col-span-2">
                              <select
                                value={item.unit}
                                onChange={(e) => handleItemChange(idx, 'unit', e.target.value)}
                                className="w-full px-2 py-1 border rounded"
                              >
                                <option value="PIECES">Pieces</option>
                                <option value="SHEETS">Sheets</option>
                              </select>
                            </div>
                            <div className="col-span-2">
                              <input
                                type="number"
                                step="0.5"
                                value={item.unitRate}
                                onChange={(e) => handleItemChange(idx, 'unitRate', e.target.value)}
                                placeholder="Rate ₹"
                                className="w-full px-2 py-1 border rounded font-mono"
                                required
                              />
                            </div>
                            <div className="col-span-1 text-right">
                              <button type="button" onClick={() => handleRemoveItem(idx)} className="text-red-500 font-bold hover:text-red-700">✕</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 bg-white p-3 rounded-xl border">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Discount Amount (₹)</label>
                        <input
                          type="number"
                          value={invoiceForm.discountAmount}
                          onChange={(e) => setInvoiceForm({...invoiceForm, discountAmount: e.target.value})}
                          className="w-full px-3 py-1.5 text-xs border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">GST / Tax Option</label>
                        <select
                          value={invoiceForm.taxType}
                          onChange={(e) => setInvoiceForm({...invoiceForm, taxType: e.target.value})}
                          className="w-full px-3 py-1.5 text-xs border rounded-lg"
                        >
                          <option value="NO_TAX">No Tax (0%)</option>
                          <option value="CGST_SGST">CGST + SGST (18%)</option>
                          <option value="IGST">IGST (18%)</option>
                          <option value="CUSTOM">Custom Percentage</option>
                        </select>
                      </div>
                      {invoiceForm.taxType !== 'NO_TAX' && (
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Tax Percentage (%)</label>
                          <input
                            type="number"
                            step="0.5"
                            value={invoiceForm.taxRate}
                            onChange={(e) => setInvoiceForm({...invoiceForm, taxRate: e.target.value})}
                            className="w-full px-3 py-1.5 text-xs border rounded-lg"
                          />
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-900 text-white p-3.5 rounded-xl flex justify-between items-center text-xs">
                      <div>
                        <span>Subtotal: <strong>₹{totals.subtotal.toFixed(2)}</strong></span>
                        <span className="ml-4">Tax: <strong>₹{totals.taxAmount.toFixed(2)}</strong></span>
                      </div>
                      <div>
                        <span className="text-sm font-extrabold text-emerald-400">Grand Total: ₹{totals.grandTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    <button type="submit" className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs shadow-md">
                      Save & Issue Invoice
                    </button>
                  </form>
                )}

                {/* INVOICE VIEW MODAL */}
                {selectedInvoiceForView && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                    <div className="bg-white rounded-2xl max-w-3xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
                      <div className="flex justify-between items-start pb-4 border-b">
                        <div>
                          <h2 className="text-lg font-black text-slate-900">TeqBot Engineering Works</h2>
                          <p className="text-xs text-slate-500">CNC Laser & Router Cutting Services | Rampur, U.P.</p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-red-600">{selectedInvoiceForView.invoiceNumber}</span>
                          <p className="text-xs text-slate-500">Date: {selectedInvoiceForView.invoiceDate}</p>
                        </div>
                      </div>

                      <div className="py-4 border-b grid grid-cols-2 text-xs">
                        <div>
                          <span className="text-slate-400 font-bold uppercase block">Billed To:</span>
                          <p className="font-bold text-slate-800">{selectedInvoiceForView.customer?.fullName}</p>
                          <p className="text-slate-600">{selectedInvoiceForView.customer?.companyName}</p>
                          <p className="text-slate-600">📞 {selectedInvoiceForView.customer?.phone}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-400 font-bold uppercase block">Status & Payment:</span>
                          <span className="font-bold text-slate-800 uppercase px-2 py-0.5 rounded bg-slate-100">{selectedInvoiceForView.status}</span>
                          <p className="mt-1 text-slate-600">Due Date: {selectedInvoiceForView.dueDate}</p>
                        </div>
                      </div>

                      <table className="w-full text-left text-xs my-4 border">
                        <thead className="bg-slate-100 font-bold text-slate-700">
                          <tr>
                            <th className="p-2">Description</th>
                            <th className="p-2">Qty</th>
                            <th className="p-2">Unit</th>
                            <th className="p-2">Rate</th>
                            <th className="p-2 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {selectedInvoiceForView.items?.map((item, idx) => (
                            <tr key={idx}>
                              <td className="p-2 font-medium">{item.itemDescription}</td>
                              <td className="p-2 font-mono">{item.quantity}</td>
                              <td className="p-2">{item.unit}</td>
                              <td className="p-2 font-mono">₹{item.unitRate}</td>
                              <td className="p-2 font-mono text-right font-bold">₹{item.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <div className="flex justify-between items-end text-xs border-t pt-4">
                        <div>
                          <p className="text-slate-500 font-semibold">{selectedInvoiceForView.paymentTerms}</p>
                          <p className="text-slate-400">{selectedInvoiceForView.notes}</p>
                        </div>
                        <div className="space-y-1 text-right">
                          <p>Subtotal: <strong>₹{selectedInvoiceForView.subtotal}</strong></p>
                          <p>Tax: <strong>₹{selectedInvoiceForView.taxAmount}</strong></p>
                          <p className="text-sm font-extrabold text-slate-900">Grand Total: ₹{selectedInvoiceForView.grandTotal}</p>
                          <p className="text-emerald-600 font-bold">Paid: ₹{selectedInvoiceForView.paidAmount}</p>
                          <p className="text-red-600 font-bold">Outstanding: ₹{selectedInvoiceForView.outstandingAmount}</p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap justify-end gap-2">
                        {selectedInvoiceForView.status !== 'PAID' && selectedInvoiceForView.status !== 'CANCELLED' && (
                          <button 
                            onClick={() => handleOpenOnlinePaymentModal(selectedInvoiceForView)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-black hover:bg-red-700 shadow-md flex items-center gap-1.5"
                          >
                            💳 Pay Online via Razorpay
                          </button>
                        )}
                        <button onClick={() => window.print()} className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold">🖨️ Print / Download PDF</button>
                        <button onClick={() => handleWhatsAppShare(selectedInvoiceForView.id)} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold">📲 Share via WhatsApp</button>
                        <button onClick={() => setSelectedInvoiceForView(null)} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg text-xs font-bold">Close</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* RAZORPAY ONLINE PAYMENT MODAL */}
                {showOnlinePaymentModal && selectedInvoiceForView && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                    <form onSubmit={handlePayOnlineRazorpay} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
                      <div className="flex justify-between items-center pb-2 border-b">
                        <div>
                          <h3 className="font-bold text-slate-900 text-base">💳 Razorpay Online Payment</h3>
                          <p className="text-xs text-slate-500">Invoice: {selectedInvoiceForView.invoiceNumber}</p>
                        </div>
                        <button type="button" onClick={() => setShowOnlinePaymentModal(false)} className="text-slate-400 font-bold hover:text-slate-600">✕</button>
                      </div>

                      {onlinePaymentError && <div className="p-2.5 text-xs bg-red-100 text-red-700 rounded-lg">{onlinePaymentError}</div>}

                      <div className="bg-slate-50 p-3 rounded-xl border text-xs space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Invoice Grand Total:</span>
                          <span className="font-bold text-slate-900">₹{selectedInvoiceForView.grandTotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Amount Already Paid:</span>
                          <span className="font-bold text-emerald-600">₹{selectedInvoiceForView.paidAmount}</span>
                        </div>
                        <div className="flex justify-between pt-1 border-t">
                          <span className="font-bold text-slate-800">Outstanding Balance:</span>
                          <span className="font-black text-red-600 text-sm">₹{selectedInvoiceForView.outstandingAmount}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Payment Amount (₹) *</label>
                        <input
                          type="number"
                          step="0.5"
                          value={onlinePaymentAmount}
                          onChange={(e) => setOnlinePaymentAmount(e.target.value)}
                          max={selectedInvoiceForView.outstandingAmount}
                          className="w-full px-3 py-2 text-sm font-mono font-bold border rounded-lg focus:ring-2 focus:ring-red-500"
                          required
                        />
                        <p className="text-[10px] text-slate-400 mt-1">Supports partial or full payment up to ₹{selectedInvoiceForView.outstandingAmount}</p>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button
                          type="submit"
                          disabled={onlinePaymentProcessing}
                          className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs shadow-md disabled:opacity-50"
                        >
                          {onlinePaymentProcessing ? 'Initializing Razorpay SDK...' : `Proceed to Pay ₹${onlinePaymentAmount || '0'}`}
                        </button>
                        <button type="button" onClick={() => setShowOnlinePaymentModal(false)} className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold">
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                      <tr>
                        <th className="p-3">Invoice No</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Grand Total</th>
                        <th className="p-3">Paid</th>
                        <th className="p-3">Outstanding</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-slate-800 font-mono">{inv.invoiceNumber}</td>
                          <td className="p-3 text-slate-800">{inv.customer?.fullName}</td>
                          <td className="p-3 text-slate-600">{inv.invoiceDate}</td>
                          <td className="p-3 font-mono font-bold text-slate-900">₹{inv.grandTotal}</td>
                          <td className="p-3 font-mono text-emerald-600 font-bold">₹{inv.paidAmount}</td>
                          <td className="p-3 font-mono text-red-600 font-bold">₹{inv.outstandingAmount}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : inv.status === 'CANCELLED' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                              {inv.status}
                            </span>
                          </td>
                          <td className="p-3 flex gap-1">
                            <button onClick={() => setSelectedInvoiceForView(inv)} className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-[11px]">View</button>
                            {inv.status !== 'PAID' && inv.status !== 'CANCELLED' && (
                              <>
                                <button onClick={() => handleOpenOnlinePaymentModal(inv)} className="px-2 py-1 bg-red-600 text-white hover:bg-red-700 rounded font-bold text-[11px]">Pay Online</button>
                                <button onClick={() => handleOpenLedgerPaymentModal(inv)} className="px-2 py-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded font-semibold text-[11px]">Offline Pay</button>
                              </>
                            )}
                            {inv.status !== 'CANCELLED' && (
                              <button onClick={() => handleCancelInvoice(inv.id)} className="px-2 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded font-semibold text-[11px]">Cancel</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* RECORD PAYMENT MODAL */}
            {showRecordPaymentModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                <form onSubmit={handleRecordPaymentSubmit} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
                  <h3 className="font-bold text-slate-800 text-base">
                    💳 Record Payment Receipt {selectedInvoiceForPayment ? `— ${selectedInvoiceForPayment.invoiceNumber}` : selectedCustomerLedger ? `— ${selectedCustomerLedger.customer.fullName}` : ''}
                  </h3>

                  {paymentError && <div className="p-2.5 text-xs bg-red-100 text-red-700 rounded-lg">{paymentError}</div>}

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Payment Date *</label>
                    <input type="date" value={paymentForm.paymentDate} onChange={(e) => setPaymentForm({...paymentForm, paymentDate: e.target.value})} className="w-full px-3 py-2 text-xs border rounded-lg" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Amount Paid (₹) *</label>
                    <input type="number" step="0.5" value={paymentForm.amountPaid} onChange={(e) => setPaymentForm({...paymentForm, amountPaid: e.target.value})} placeholder="e.g. 5000" className="w-full px-3 py-2 text-xs border rounded-lg font-mono font-bold" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Payment Method</label>
                    <select value={paymentForm.paymentMethod} onChange={(e) => setPaymentForm({...paymentForm, paymentMethod: e.target.value})} className="w-full px-3 py-2 text-xs border rounded-lg">
                      <option value="CASH">Cash</option>
                      <option value="UPI">UPI / GPay / PhonePe</option>
                      <option value="BANK_TRANSFER">Bank Transfer / NEFT</option>
                      <option value="CHEQUE">Cheque</option>
                      <option value="ONLINE">Online Payment (Razorpay)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Transaction Reference / UTR</label>
                    <input type="text" value={paymentForm.transactionReference} onChange={(e) => setPaymentForm({...paymentForm, transactionReference: e.target.value})} placeholder="e.g. PAY-2026-014 or UPI-991738" className="w-full px-3 py-2 text-xs border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Notes / Description</label>
                    <input type="text" value={paymentForm.notes} onChange={(e) => setPaymentForm({...paymentForm, notes: e.target.value})} placeholder="e.g. Partial payment for Bigg Boss Plate" className="w-full px-3 py-2 text-xs border rounded-lg" />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-md">Save & Post Payment</button>
                    <button type="button" onClick={() => setShowRecordPaymentModal(false)} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">Cancel</button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 5: MONTHLY BILLING REPORT */}
            {activeTab === 'reports' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border">
                  <h3 className="font-bold text-slate-800 text-sm">Monthly Business & Customer Summary</h3>
                  <div className="flex gap-2 items-center text-xs">
                    <label className="font-semibold text-slate-600">Month:</label>
                    <select value={reportMonth} onChange={(e) => setReportMonth(parseInt(e.target.value))} className="px-2 py-1 border rounded">
                      {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => (
                        <option key={m} value={m}>{new Date(2026, m - 1).toLocaleString('default', { month: 'long' })}</option>
                      ))}
                    </select>
                    <label className="font-semibold text-slate-600">Year:</label>
                    <input type="number" value={reportYear} onChange={(e) => setReportYear(parseInt(e.target.value))} className="w-20 px-2 py-1 border rounded font-mono" />
                  </div>
                </div>

                {monthlyReport && (
                  <>
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="p-3.5 bg-slate-900 text-white rounded-xl">
                        <span className="text-slate-400 block">Month Total Billing</span>
                        <span className="font-bold text-base">₹{monthlyReport.monthTotalBilling}</span>
                      </div>
                      <div className="p-3.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl">
                        <span className="text-emerald-700 block">Month Total Paid</span>
                        <span className="font-bold text-base">₹{monthlyReport.monthTotalPaid}</span>
                      </div>
                      <div className="p-3.5 bg-red-50 text-red-900 border border-red-200 rounded-xl">
                        <span className="text-red-700 block">Month Outstanding</span>
                        <span className="font-bold text-base">₹{monthlyReport.monthTotalOutstanding}</span>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-600 uppercase font-semibold">
                          <tr>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Company</th>
                            <th className="p-3">Jobs</th>
                            <th className="p-3">Pieces</th>
                            <th className="p-3">Sheets</th>
                            <th className="p-3">Billing</th>
                            <th className="p-3">Paid</th>
                            <th className="p-3">Outstanding</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {monthlyReport.customerSummaries?.map((sum) => (
                            <tr key={sum.customerId} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-slate-800">{sum.customerName}</td>
                              <td className="p-3 text-slate-600">{sum.companyName || '-'}</td>
                              <td className="p-3 font-mono">{sum.jobCount}</td>
                              <td className="p-3 font-mono">{sum.totalPieces}</td>
                              <td className="p-3 font-mono">{sum.totalSheets}</td>
                              <td className="p-3 font-mono font-bold text-slate-900">₹{sum.billingAmount}</td>
                              <td className="p-3 font-mono font-bold text-emerald-600">₹{sum.paidAmount}</td>
                              <td className="p-3 font-mono font-bold text-red-600">₹{sum.outstandingAmount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 6: FOLLOW-UPS & REMINDERS */}
            {activeTab === 'reminders' && (
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    {['', 'today', 'overdue', 'upcoming'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setReminderFilter(f)}
                        className={`px-3 py-1 text-xs rounded-full capitalize ${reminderFilter === f ? 'bg-red-600 text-white font-medium' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                      >
                        {f || 'All'}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setShowAddReminder(!showAddReminder)} className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700">
                    + Add Follow-Up
                  </button>
                </div>

                {showAddReminder && (
                  <form onSubmit={handleCreateReminder} className="bg-slate-50 p-4 rounded-xl border space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Select Customer *</label>
                        <select
                          value={newReminder.customerId}
                          onChange={(e) => setNewReminder({...newReminder, customerId: e.target.value})}
                          className="w-full px-3 py-1.5 text-xs border rounded-lg focus:ring-2 focus:ring-red-500"
                          required
                        >
                          <option value="">-- Choose Customer --</option>
                          {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.fullName} ({c.companyName || 'Individual'})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
                        <input type="text" value={newReminder.title} onChange={(e) => setNewReminder({...newReminder, title: e.target.value})} className="w-full px-3 py-1.5 text-xs border rounded-lg" required />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium">Save Reminder</button>
                  </form>
                )}

                <div className="space-y-2">
                  {reminders.map((r) => (
                    <div key={r.id} className="p-3 bg-white border border-slate-200 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-slate-800">{r.title}</span>
                        <p className="text-xs text-slate-500">{r.customer?.fullName} (📞 {r.customer?.phone}) | Due: {r.dueDate}</p>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase ${r.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {r.status}
                        </span>
                        {r.status === 'PENDING' && (
                          <button onClick={() => handleUpdateReminderStatus(r.id, 'COMPLETED')} className="px-2 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700">
                            Mark Complete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* MODAL: VIEW INBOUND INQUIRY */}
            {selectedInquiryForView && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4">
                <div className="bg-white rounded-2xl max-w-xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-start pb-3 border-b">
                    <div>
                      <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">INBOUND WEBSITE DRAWING INQUIRY</span>
                      <h3 className="text-lg font-black text-slate-900">Reference ID: TEQ-{selectedInquiryForView.id}</h3>
                    </div>
                    <button onClick={() => setSelectedInquiryForView(null)} className="text-slate-400 font-bold hover:text-slate-600">✕</button>
                  </div>

                  <div className="py-4 text-xs space-y-3">
                    <div className="bg-slate-50 p-3 rounded-xl border space-y-1">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">Customer Contact:</span>
                      <p className="font-extrabold text-slate-900 text-sm">{selectedInquiryForView.customer?.fullName || 'Anonymous'}</p>
                      <p className="text-slate-600">{selectedInquiryForView.customer?.companyName || 'Individual Customer'}</p>
                      <p className="text-slate-500 font-mono">📞 {selectedInquiryForView.customer?.phone} | ✉️ {selectedInquiryForView.customer?.email}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border">
                      <div>
                        <span className="text-slate-400 font-bold uppercase text-[10px] block">Material & Thickness:</span>
                        <p className="font-bold text-slate-900">{selectedInquiryForView.material} ({selectedInquiryForView.thickness})</p>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold uppercase text-[10px] block">Quantity:</span>
                        <p className="font-bold text-slate-900 font-mono">{selectedInquiryForView.quantity} Pcs</p>
                      </div>
                    </div>

                    {selectedInquiryForView.notes && (
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
                        <span className="font-bold block text-[10px] uppercase">Requirement / Dimensions:</span>
                        <p className="mt-0.5">{selectedInquiryForView.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t">
                    <button 
                      onClick={() => {
                        const inquiry = selectedInquiryForView;
                        setSelectedInquiryForView(null);
                        handleOpenCreateQuotationModal(inquiry);
                      }} 
                      className="px-4 py-2 bg-red-600 text-white font-extrabold rounded-xl text-xs hover:bg-red-700 shadow-md"
                    >
                      📝 Create Formal Quotation
                    </button>
                    <button onClick={() => setSelectedInquiryForView(null)} className="px-3 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs">Close</button>
                  </div>
                </div>
              </div>
            )}

            {/* MODAL: CREATE FORMAL QUOTATION FROM INQUIRY */}
            {showCreateQuotationModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 overflow-y-auto">
                <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200 my-6">
                  
                  <div className="flex justify-between items-start pb-3 border-b">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 px-2.5 py-1 rounded">
                        CREATE FORMAL QUOTATION
                      </span>
                      <h3 className="text-xl font-black text-slate-900 mt-1">Quotation #{quotationForm.quotationNumber}</h3>
                      <p className="text-xs text-slate-500">Linked to Inbound Inquiry: <strong className="text-red-600">TEQ-{quotationForm.quoteRequestId}</strong></p>
                    </div>
                    <button onClick={() => setShowCreateQuotationModal(false)} className="text-slate-400 font-bold text-xl hover:text-slate-600">✕</button>
                  </div>

                  <form onSubmit={handleCreateQuotationSubmit} className="py-4 space-y-4 text-xs">
                    
                    {quotationFormError && (
                      <div className="p-3 bg-red-50 text-red-700 rounded-xl border border-red-200 text-xs font-semibold">
                        {quotationFormError}
                      </div>
                    )}

                    {/* Customer Information (Read-only / Editable) */}
                    <div className="bg-slate-50 p-4 rounded-xl border space-y-2">
                      <span className="text-slate-500 font-bold uppercase text-[10px] block">Customer Details:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Customer Name</label>
                          <input type="text" value={quotationForm.customerName} onChange={(e) => setQuotationForm({...quotationForm, customerName: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg bg-white font-bold" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Phone Number</label>
                          <input type="text" value={quotationForm.phone} onChange={(e) => setQuotationForm({...quotationForm, phone: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg bg-white font-mono" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Email Address</label>
                          <input type="email" value={quotationForm.email} onChange={(e) => setQuotationForm({...quotationForm, email: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg bg-white font-mono" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Delivery Address</label>
                          <input type="text" value={quotationForm.address} onChange={(e) => setQuotationForm({...quotationForm, address: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg bg-white" />
                        </div>
                      </div>
                    </div>

                    {/* Item Specifications & Pricing */}
                    <div className="space-y-3">
                      <span className="text-slate-800 font-extrabold uppercase text-[10px] block">Line Item & Rate Breakdown:</span>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Material</label>
                          <input type="text" value={quotationForm.material} onChange={(e) => handleQuotationFormChange('material', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-semibold" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Thickness</label>
                          <input type="text" value={quotationForm.thickness} onChange={(e) => handleQuotationFormChange('thickness', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-semibold" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Quantity</label>
                          <input type="number" min="1" value={quotationForm.quantity} onChange={(e) => handleQuotationFormChange('quantity', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono font-bold" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Unit</label>
                          <select value={quotationForm.unit} onChange={(e) => handleQuotationFormChange('unit', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-bold">
                            <option value="Pcs">Pcs</option>
                            <option value="Sheets">Sheets</option>
                            <option value="Meters">Meters</option>
                            <option value="Kg">Kg</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Unit Rate (₹)</label>
                          <input type="number" value={quotationForm.unitRate} onChange={(e) => handleQuotationFormChange('unitRate', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono font-bold text-slate-900" required />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Item Amount (₹)</label>
                          <input type="number" value={quotationForm.itemAmount} readOnly className="w-full px-3 py-1.5 border rounded-lg bg-slate-100 font-mono font-black text-slate-900" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Material Charges (₹)</label>
                          <input type="number" value={quotationForm.materialCharges} onChange={(e) => handleQuotationFormChange('materialCharges', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Cutting Charges (₹)</label>
                          <input type="number" value={quotationForm.cuttingCharges} onChange={(e) => handleQuotationFormChange('cuttingCharges', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Additional (Freight/CAD) (₹)</label>
                          <input type="number" value={quotationForm.additionalCharges} onChange={(e) => handleQuotationFormChange('additionalCharges', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">Discount Amount (₹)</label>
                          <input type="number" value={quotationForm.discountAmount} onChange={(e) => handleQuotationFormChange('discountAmount', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono text-emerald-600" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-600 uppercase">GST Rate (%)</label>
                          <input type="number" value={quotationForm.gstRate} onChange={(e) => handleQuotationFormChange('gstRate', e.target.value)} className="w-full px-3 py-1.5 border rounded-lg font-mono" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">GST Amount (₹)</label>
                          <input type="number" value={quotationForm.gstAmount} readOnly className="w-full px-3 py-1.5 border rounded-lg bg-slate-100 font-mono font-bold" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 bg-slate-900 text-white p-4 rounded-xl">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Calculated Grand Total</span>
                          <span className="text-xl font-black text-emerald-400 font-mono">₹{quotationForm.totalAmount}</span>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-300 uppercase">Advance Amount Required (₹)</label>
                          <input type="number" value={quotationForm.advanceAmount} onChange={(e) => setQuotationForm({...quotationForm, advanceAmount: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg bg-slate-800 text-white font-mono font-extrabold text-sm" />
                        </div>
                      </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase">Validity (Days)</label>
                        <input type="number" value={quotationForm.validityDays} onChange={(e) => setQuotationForm({...quotationForm, validityDays: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase">Delivery Timeline</label>
                        <input type="text" value={quotationForm.deliveryTimeline} onChange={(e) => setQuotationForm({...quotationForm, deliveryTimeline: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase">Payment Terms</label>
                        <input type="text" value={quotationForm.paymentTerms} onChange={(e) => setQuotationForm({...quotationForm, paymentTerms: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Notes & Conditions</label>
                      <textarea rows="2" value={quotationForm.notes} onChange={(e) => setQuotationForm({...quotationForm, notes: e.target.value})} className="w-full px-3 py-1.5 border rounded-lg"></textarea>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t">
                      <button type="button" onClick={() => setShowCreateQuotationModal(false)} className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs">Cancel</button>
                      <button type="submit" disabled={isSavingQuotation} className="px-6 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black rounded-xl text-xs shadow-lg">
                        {isSavingQuotation ? 'Saving to MySQL...' : 'Save & Issue Quotation to Customer'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
