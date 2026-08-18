const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://teqbot-engineering-backend-production.up.railway.app/api';

function getAuthHeaders(token) {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

/**
 * Submit custom quote request to Spring Boot backend
 */
export async function submitQuoteRequestApi(quoteData, file = null) {
  let response;

  if (file) {
    const formData = new FormData();
    const jsonBlob = new Blob([JSON.stringify(quoteData)], { type: 'application/json' });
    formData.append('data', jsonBlob);
    formData.append('file', file);

    response = await fetch(`${API_BASE_URL}/quotes`, {
      method: 'POST',
      body: formData,
    });
  } else {
    response = await fetch(`${API_BASE_URL}/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quoteData),
    });
  }

  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to submit quote request to server.');
  }

  return await response.json();
}

export async function getAllQuoteRequestsApi(token) {
  const response = await fetch(`${API_BASE_URL}/quotes`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

/**
 * Admin Login API
 */
export async function loginAdminApi(usernameOrEmail, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usernameOrEmail, password }),
  });

  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Invalid username or password.');
  }

  return await response.json();
}

/**
 * Admin Password Reset APIs
 */
export async function forgotPasswordApi(email) {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || 'Failed to send OTP code.');
  }
  return result;
}

export async function verifyOtpApi(email, otp) {
  const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || 'OTP verification failed.');
  }
  return result;
}

export async function resetPasswordApi(resetToken, newPassword) {
  const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ resetToken, newPassword }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || 'Failed to reset password.');
  }
  return result;
}

/**
 * Razorpay Payment Gateway APIs
 */
export async function createRazorpayOrderApi(token, invoiceId, amount, orderId = null) {
  const headers = token ? getAuthHeaders(token) : { 'Content-Type': 'application/json' };
  const response = await fetch(`${API_BASE_URL}/payments/create-order`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ invoiceId, orderId, amount }),
  });

  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to generate Razorpay payment order.');
  }

  return await response.json();
}

export async function verifyPaymentApi(token, verificationData) {
  const headers = token ? getAuthHeaders(token) : { 'Content-Type': 'application/json' };
  const response = await fetch(`${API_BASE_URL}/payments/verify`, {
    method: 'POST',
    headers,
    body: JSON.stringify(verificationData),
  });

  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Razorpay payment signature verification failed.');
  }

  return await response.json();
}

/**
 * Quotation Management APIs
 */
export async function getQuotationsApi(token) {
  const response = await fetch(`${API_BASE_URL}/quotations`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function createQuotationApi(token, quotationData) {
  const response = await fetch(`${API_BASE_URL}/quotations`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(quotationData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to generate quotation.');
  }
  return await response.json();
}

export async function getQuotationByIdApi(id) {
  const response = await fetch(`${API_BASE_URL}/quotations/${id}`);
  return await response.json();
}

export async function getQuotationByNumberApi(quotationNumber) {
  const response = await fetch(`${API_BASE_URL}/quotations/number/${encodeURIComponent(quotationNumber)}`);
  return await response.json();
}

export async function getQuotationByTokenApi(token) {
  const response = await fetch(`${API_BASE_URL}/quotations/token/${encodeURIComponent(token)}`);
  return await response.json();
}

export async function acceptQuotationApi(id) {
  const response = await fetch(`${API_BASE_URL}/quotations/${id}/accept`, {
    method: 'PUT'
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to accept quotation.');
  }
  return await response.json();
}

export async function rejectQuotationApi(id) {
  const response = await fetch(`${API_BASE_URL}/quotations/${id}/reject`, {
    method: 'PUT'
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to reject quotation.');
  }
  return await response.json();
}

export async function recordAdvancePaymentApi(id, paymentRef = '') {
  let url = `${API_BASE_URL}/quotations/${id}/advance-payment`;
  if (paymentRef) url += `?paymentRef=${encodeURIComponent(paymentRef)}`;
  const response = await fetch(url, { method: 'PUT' });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to record advance payment.');
  }
  return await response.json();
}

export async function updateQuotationStatusApi(token, id, status) {
  const response = await fetch(`${API_BASE_URL}/quotations/${id}/status?status=${status}`, {
    method: 'PUT',
    headers: getAuthHeaders(token)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to update quotation status.');
  }
  return await response.json();
}

export async function getQuotationWhatsAppLinkApi(token, id) {
  const response = await fetch(`${API_BASE_URL}/quotations/${id}/whatsapp-link`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function createOrderFromQuotationApi(token, quotationId, deliveryDetails = '') {
  let url = `${API_BASE_URL}/orders/from-quotation/${quotationId}`;
  if (deliveryDetails) url += `?deliveryDetails=${encodeURIComponent(deliveryDetails)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: getAuthHeaders(token)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to create Job Order from quotation.');
  }
  return await response.json();
}

/**
 * CRM & Customer Management APIs
 */
export async function createCustomerApi(token, customerData) {
  const response = await fetch(`${API_BASE_URL}/customers`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(customerData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to add new customer.');
  }
  return await response.json();
}

export async function updateCustomerApi(token, id, customerData) {
  const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(customerData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to update customer details.');
  }
  return await response.json();
}

export async function searchCustomersApi(token, keyword = '') {
  const response = await fetch(`${API_BASE_URL}/customers/search?keyword=${encodeURIComponent(keyword)}`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getCustomer360Api(token, customerId) {
  const response = await fetch(`${API_BASE_URL}/customers/${customerId}/360`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getRemindersApi(token, filter = '') {
  const endpoint = filter ? `${API_BASE_URL}/reminders/${filter}` : `${API_BASE_URL}/reminders`;
  const response = await fetch(endpoint, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function createReminderApi(token, reminderData) {
  const response = await fetch(`${API_BASE_URL}/reminders`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(reminderData)
  });
  return await response.json();
}

export async function updateReminderStatusApi(token, reminderId, status) {
  const response = await fetch(`${API_BASE_URL}/reminders/${reminderId}/status?status=${status}`, {
    method: 'PUT',
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getProductionJobsApi(token) {
  const response = await fetch(`${API_BASE_URL}/production-jobs`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function createProductionJobApi(token, jobData) {
  const response = await fetch(`${API_BASE_URL}/production-jobs`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(jobData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to create production job.');
  }
  return await response.json();
}

export async function getSheetCuttingRecordsApi(token, year, month) {
  let url = `${API_BASE_URL}/sheet-cutting`;
  if (year && month) {
    url += `?year=${year}&month=${month}`;
  }
  const response = await fetch(url, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function createSheetCuttingRecordApi(token, sheetData) {
  const response = await fetch(`${API_BASE_URL}/sheet-cutting`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(sheetData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to log sheet cutting record.');
  }
  return await response.json();
}

/**
 * Billing, Invoice, Payment & Ledger APIs
 */
export async function createInvoiceApi(token, invoiceData) {
  const response = await fetch(`${API_BASE_URL}/invoices`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(invoiceData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to create invoice.');
  }
  return await response.json();
}

export async function getInvoicesApi(token, customerId = null, status = null) {
  let url = `${API_BASE_URL}/invoices`;
  const params = new URLSearchParams();
  if (customerId) params.append('customerId', customerId);
  if (status) params.append('status', status);
  if (params.toString()) url += `?${params.toString()}`;

  const response = await fetch(url, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getInvoiceByIdApi(token, id) {
  const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function cancelInvoiceApi(token, id) {
  const response = await fetch(`${API_BASE_URL}/invoices/${id}/cancel`, {
    method: 'PUT',
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function recordPaymentApi(token, invoiceId, paymentData) {
  const response = await fetch(`${API_BASE_URL}/invoices/${invoiceId}/payments`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(paymentData)
  });
  if (!response.ok) {
    const errorResult = await response.json().catch(() => ({}));
    throw new Error(errorResult.message || 'Failed to record payment.');
  }
  return await response.json();
}

export async function getUnbilledProductionApi(token, customerId) {
  const response = await fetch(`${API_BASE_URL}/invoices/unbilled/${customerId}`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getCustomerBilling360Api(token, customerId) {
  const response = await fetch(`${API_BASE_URL}/invoices/customer-summary/${customerId}`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getCustomerLedgerApi(token, customerId, filter = 'ALL_TIME', startDate = null, endDate = null) {
  let url = `${API_BASE_URL}/invoices/ledger/${customerId}?filter=${encodeURIComponent(filter)}`;
  if (startDate) url += `&startDate=${encodeURIComponent(startDate)}`;
  if (endDate) url += `&endDate=${encodeURIComponent(endDate)}`;

  const response = await fetch(url, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getMonthlyBillingReportApi(token, year = 2026, month = 8) {
  const response = await fetch(`${API_BASE_URL}/invoices/monthly-report?year=${year}&month=${month}`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getDashboardMetricsApi(token) {
  const response = await fetch(`${API_BASE_URL}/invoices/dashboard-metrics`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

export async function getWhatsAppShareLinkApi(token, invoiceId) {
  const response = await fetch(`${API_BASE_URL}/invoices/${invoiceId}/whatsapp-link`, {
    headers: getAuthHeaders(token)
  });
  return await response.json();
}

/**
 * Fetch System Health Status
 */
export async function getBackendHealthApi() {
  const response = await fetch(`${API_BASE_URL}/health`);
  return await response.json();
}
