import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AddProduct = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: '',
    game_type: '',
    platform: '',
    region: '',
    delivery_time: '',
    features: ''
  });

  // التحقق من صلاحيات المدير
  React.useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          description: '',
          price: '',
          category: '',
          image: '',
          stock: '',
          game_type: '',
          platform: '',
          region: '',
          delivery_time: '',
          features: ''
        });
        
        // إعادة توجيه بعد 2 ثانية
        setTimeout(() => {
          navigate('/admin');
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAdmin()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">إضافة منتج جديد</h1>
              <p className="text-gray-600 mt-2">أضف منتج جديد إلى متجر الألعاب</p>
            </div>
            <button
              onClick={() => navigate('/admin')}
              className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
            >
              العودة للوحة التحكم
            </button>
          </div>
        </div>

        {/* رسائل الحالة */}
        {submitStatus === 'success' && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
            تم إضافة المنتج بنجاح! سيتم إعادة توجيهك إلى لوحة التحكم...
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            حدث خطأ أثناء إضافة المنتج. يرجى المحاولة مرة أخرى.
          </div>
        )}

        {/* نموذج إضافة المنتج */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* الصف الأول */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  اسم المنتج *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مثال: شدات PUBG Mobile"
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  السعر (ريال سعودي) *
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مثال: 25.00"
                />
              </div>
            </div>

            {/* الصف الثاني */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  الفئة *
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">اختر الفئة</option>
                  <option value="mobile_games">ألعاب الجوال</option>
                  <option value="pc_games">ألعاب الكمبيوتر</option>
                  <option value="console_games">ألعاب الكونسول</option>
                  <option value="gift_cards">بطاقات الهدايا</option>
                  <option value="subscriptions">الاشتراكات</option>
                </select>
              </div>

              <div>
                <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-2">
                  الكمية المتاحة *
                </label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  required
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مثال: 100"
                />
              </div>
            </div>

            {/* الصف الثالث */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="game_type" className="block text-sm font-medium text-gray-700 mb-2">
                  نوع اللعبة
                </label>
                <input
                  type="text"
                  id="game_type"
                  name="game_type"
                  value={formData.game_type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="مثال: PUBG Mobile, Free Fire, Fortnite"
                />
              </div>

              <div>
                <label htmlFor="platform" className="block text-sm font-medium text-gray-700 mb-2">
                  المنصة
                </label>
                <select
                  id="platform"
                  name="platform"
                  value={formData.platform}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">اختر المنصة</option>
                  <option value="android">أندرويد</option>
                  <option value="ios">iOS</option>
                  <option value="pc">الكمبيوتر</option>
                  <option value="playstation">بلايستيشن</option>
                  <option value="xbox">إكس بوكس</option>
                  <option value="nintendo">نينتندو</option>
                  <option value="all">جميع المنصات</option>
                </select>
              </div>
            </div>

            {/* الصف الرابع */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-2">
                  المنطقة
                </label>
                <select
                  id="region"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">اختر المنطقة</option>
                  <option value="global">عالمي</option>
                  <option value="mena">الشرق الأوسط وشمال أفريقيا</option>
                  <option value="saudi">السعودية</option>
                  <option value="gulf">دول الخليج</option>
                  <option value="arab">الدول العربية</option>
                </select>
              </div>

              <div>
                <label htmlFor="delivery_time" className="block text-sm font-medium text-gray-700 mb-2">
                  وقت التسليم
                </label>
                <select
                  id="delivery_time"
                  name="delivery_time"
                  value={formData.delivery_time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">اختر وقت التسليم</option>
                  <option value="instant">فوري</option>
                  <option value="5_minutes">خلال 5 دقائق</option>
                  <option value="30_minutes">خلال 30 دقيقة</option>
                  <option value="1_hour">خلال ساعة</option>
                  <option value="24_hours">خلال 24 ساعة</option>
                </select>
              </div>
            </div>

            {/* رابط الصورة */}
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                رابط الصورة
              </label>
              <input
                type="url"
                id="image"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* الوصف */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                وصف المنتج *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="اكتب وصفاً مفصلاً للمنتج..."
              />
            </div>

            {/* الميزات */}
            <div>
              <label htmlFor="features" className="block text-sm font-medium text-gray-700 mb-2">
                الميزات (اختياري)
              </label>
              <textarea
                id="features"
                name="features"
                rows={3}
                value={formData.features}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="اكتب الميزات الخاصة بالمنتج، كل ميزة في سطر منفصل..."
              />
            </div>

            {/* أزرار التحكم */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isSubmitting ? 'جاري الإضافة...' : 'إضافة المنتج'}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-md hover:bg-gray-700 transition-colors font-medium"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>

        {/* معلومات إضافية */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">نصائح لإضافة منتج ناجح:</h3>
          <ul className="text-blue-800 space-y-2">
            <li>• تأكد من كتابة اسم واضح ومفهوم للمنتج</li>
            <li>• اكتب وصفاً مفصلاً يوضح ما يحصل عليه العميل</li>
            <li>• حدد السعر بدقة وتأكد من مطابقته للسوق</li>
            <li>• اختر الفئة والمنصة المناسبة لسهولة البحث</li>
            <li>• أضف صورة عالية الجودة للمنتج</li>
            <li>• حدد الكمية المتاحة بدقة</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;

