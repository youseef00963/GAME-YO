import React, { useState, useEffect } from 'react';
import { ordersAPI, usersAPI } from '../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchOrders = async () => {
    try {
      if (!ordersAPI || typeof ordersAPI.getAll !== 'function') {
        setError('ordersAPI.getAll غير متوفر. تأكد من ملف services/api');
        setOrders([]);
        return;
      }

      const response = await ordersAPI.getAll();
      if (response?.success) {
        setOrders(response.data.data || response.data);
      } else {
        setError(response?.message || 'فشل في جلب الطلبات');
      }
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء جلب الطلبات');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (orderId, action) => {
    setActionLoading(orderId);
    setError('');
    setSuccess('');

    try {
      const payload = {
        status: action === 'approve' ? 'completed' : 'cancelled',
      };

      const response = await ordersAPI.update(orderId, payload);

      if (response?.success) {
        setOrders((prev) =>
          prev.map((order) =>
            order.id === orderId ? { ...order, status: payload.status } : order
          )
        );

        const order = orders.find(o => o.id === orderId);
        const userMessage = action === 'approve' ? 'تم قبول طلبك بنجاح' : 'تم رفض طلبك';

        // إرسال إشعار للمستخدم
        if (usersAPI && typeof usersAPI.sendNotification === 'function' && order?.user_id) {
          try {
            await usersAPI.sendNotification(order.user_id, userMessage);
          } catch (notifyError) {
            console.warn('فشل في إرسال الإشعار:', notifyError);
          }
        }

        // تحديث الإيرادات عند الموافقة على الطلب
        if (action === 'approve' && order?.total_amount) {
          try {
            await fetch('/api/admin/update-revenue', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify({
                order_id: orderId,
                amount: order.total_amount
              })
            });
          } catch (revenueError) {
            console.warn('فشل في تحديث الإيرادات:', revenueError);
          }
        }

        setSuccess(`تم ${action === 'approve' ? 'قبول' : 'رفض'} الطلب #${orderId} بنجاح`);
      } else {
        setError(response?.message || 'فشل تحديث الطلب');
      }
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء تحديث الطلب');
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      paid: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: 'في الانتظار',
      completed: 'مقبول',
      cancelled: 'مرفوض',
      paid: 'مدفوع',
      failed: 'فاشل',
    };
    return texts[status] || status;
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">جاري تحميل الطلبات...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">إدارة الطلبات</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600">لم يتم العثور على أي طلبات في النظام</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    رقم الطلب
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    العميل
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المنتج
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الكمية
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المبلغ الإجمالي
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الحالة
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    تاريخ الطلب
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.user?.name || 'غير محدد'}</div>
                      <div className="text-sm text-gray-500">{order.user?.email || 'غير محدد'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {order.product?.name || 'غير محدد'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.product?.category || 'غير محدد'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.quantity}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.total_amount} $</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(order.created_at).toLocaleDateString('ar-SA')}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleTimeString('ar-SA')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {order.status === 'pending' ? (
                        <div className="flex justify-center space-x-2 space-x-reverse">
                          <button
                            onClick={() => handleAction(order.id, 'approve')}
                            disabled={actionLoading === order.id}
                            className="bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {actionLoading === order.id ? 'جاري المعالجة...' : 'موافقة'}
                          </button>
                          <button
                            onClick={() => handleAction(order.id, 'reject')}
                            disabled={actionLoading === order.id}
                            className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {actionLoading === order.id ? 'جاري المعالجة...' : 'رفض'}
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-500 text-sm">تم المعالجة</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;

