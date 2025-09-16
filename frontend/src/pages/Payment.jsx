import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ordersAPI, paymentsAPI } from '../services/api';

const Payment = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showBarcode, setShowBarcode] = useState(true); // الباركود يظهر من البداية



  // رابط الشام كاش
  const handleShamCashPay = () => {
    const shamCashUrl = "https://example.com/shamcash"; // عدل الرابط حسبك
    const newTab = window.open(shamCashUrl, "_blank");

    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
      setShowBarcode(true);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await ordersAPI.getById(orderId);
      if (response.success) {
        setOrder(response.data);

        // التحقق من إمكانية الدفع
        if (response.data.status !== 'pending') {
          setError('هذا الطلب لا يحتاج للدفع أو تم دفعه مسبقاً');
        }
      } else {
        setError('الطلب غير موجود');
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      setError('حدث خطأ في تحميل الطلب');
    } finally {
      setLoading(false);
    }
  };



  
  const paymentMethods = {};

  if (error && !order) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😔</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">خطأ</h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ملخص الطلب */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">ملخص الطلب</h2>

          {order && (
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <div>
                  <h3 className="font-semibold">{order.product?.name}</h3>
                  <p className="text-gray-600 text-sm">{order.product?.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{order.product?.price} $</p>
                  <p className="text-gray-500 text-sm">× {order.quantity}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>معرف اللاعب:</span>
                  <span className="font-medium">{order.player_id}</span>
                </div>
                <div className="flex justify-between">
                  <span>الكمية:</span>
                  <span className="font-medium">{order.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>السعر الإجمالي:</span>
                  <span className="font-medium">{order.total_amount} $</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>المجموع النهائي:</span>
                  <span className="text-blue-600">{order.total_amount} $</span>
                </div>
              </div>

              {order.notes && (
                <div className="pt-4 border-t">
                  <p className="text-gray-600 text-sm">
                    <strong>ملاحظات:</strong> {order.notes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* نموذج الدفع + الباركود */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات الدفع</h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {success}
            </div>
          )}

          {/* الباركود */}
          <div className="flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6">
            <img
              src="https://khamsat.hsoubcdn.com/images/services/828807/632c9f717e7002287b56771f71230143.jpg"
              alt="باركود الطلب"
              className="w-48 h-48 object-contain"
            />
            <h1 className="mt-4 text-lg font-semibold text-gray-700">امسح الباركود</h1>
          </div>

          {/* زر دفع شام كاش */}
          <button
            onClick={handleShamCashPay}
            type="button"
            disabled={paymentLoading || (order && order.status !== 'pending')}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-md 
                       hover:bg-green-700 focus:outline-none focus:ring-2 
                       focus:ring-offset-2 focus:ring-green-500 
                       disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            {paymentLoading ? 'جاري معالجة الدفع...' : 'دفع شام كاش'}
          </button>

          {/* أمان الدفع */}
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center space-x-2 space-x-reverse">
              <span className="text-green-600">🔒</span>
              <span className="text-sm text-gray-600">
                جميع المعاملات محمية بتشفير SSL 256-bit
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
