import React from 'react';

const About = () => {
  const teamMembers = [
    {
      name: 'أحمد محمد',
      position: 'المدير التنفيذي',
      description: 'خبرة أكثر من 10 سنوات في مجال الألعاب والتكنولوجيا',
      avatar: '👨‍💼'
    },
    {
      name: 'فاطمة أحمد',
      position: 'مديرة التطوير',
      description: 'متخصصة في تطوير المنصات الرقمية وتجربة المستخدم',
      avatar: '👩‍💻'
    },
    {
      name: 'محمد علي',
      position: 'مدير خدمة العملاء',
      description: 'مختص في تقديم أفضل خدمة عملاء وحل المشاكل',
      avatar: '👨‍💻'
    },
    {
      name: 'سارة خالد',
      position: 'مديرة التسويق',
      description: 'خبيرة في التسويق الرقمي والتواصل مع المجتمع',
      avatar: '👩‍💼'
    }
  ];

  const values = [
    {
      title: 'الجودة',
      description: 'نلتزم بتقديم أعلى مستويات الجودة في جميع خدماتنا ومنتجاتنا',
      icon: '⭐'
    },
    {
      title: 'الثقة',
      description: 'نبني علاقات طويلة الأمد مع عملائنا على أساس الثقة والشفافية',
      icon: '🤝'
    },
    {
      title: 'الابتكار',
      description: 'نسعى دائماً لتطوير حلول مبتكرة تلبي احتياجات عملائنا',
      icon: '💡'
    },
    {
      title: 'الدعم',
      description: 'فريق دعم متاح على مدار الساعة لمساعدة عملائنا',
      icon: '🛠️'
    }
  ];

  const achievements = [
    {
      number: '50,000+',
      label: 'عميل راضٍ',
      icon: '👥'
    },
    {
      number: '100,000+',
      label: 'طلب مكتمل',
      icon: '📦'
    },
    {
      number: '500+',
      label: 'منتج متاح',
      icon: '🎮'
    },
    {
      number: '24/7',
      label: 'دعم العملاء',
      icon: '🕒'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">من نحن</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            نحن متجر الألعاب الرائد في المملكة العربية السعودية، نقدم أفضل الخدمات الرقمية 
            وبطاقات الألعاب بأسعار تنافسية وجودة عالية
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* قصتنا */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  بدأت رحلتنا في عام 2020 بحلم بسيط: جعل الألعاب الرقمية في متناول الجميع. 
                  كنا مجموعة من عشاق الألعاب الذين لاحظوا الحاجة إلى منصة موثوقة وسهلة الاستخدام 
                  لشراء بطاقات الألعاب والخدمات الرقمية.
                </p>
                <p>
                  منذ ذلك الحين، نمونا لنصبح واحداً من أكبر المتاجر الرقمية في المنطقة، 
                  حيث نخدم آلاف العملاء يومياً ونقدم مئات المنتجات من أشهر الألعاب والمنصات العالمية.
                </p>
                <p>
                  نفخر بكوننا جسر الثقة بين اللاعبين وأحلامهم الرقمية، ونسعى دائماً لتقديم 
                  تجربة تسوق استثنائية تتميز بالسرعة والأمان والجودة.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">رؤيتنا</h3>
                <p className="text-gray-600 leading-relaxed">
                  أن نكون المنصة الأولى والأكثر ثقة في الشرق الأوسط لجميع احتياجات الألعاب الرقمية، 
                  ونساهم في بناء مجتمع ألعاب قوي ومترابط.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* قيمنا */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">قيمنا</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نؤمن بمجموعة من القيم الأساسية التي توجه عملنا وتشكل هويتنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* إنجازاتنا */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">إنجازاتنا بالأرقام</h2>
              <p className="text-xl opacity-90">
                أرقام تتحدث عن نجاحنا وثقة عملائنا بنا
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl mb-3">{achievement.icon}</div>
                  <div className="text-3xl font-bold mb-2">{achievement.number}</div>
                  <div className="text-lg opacity-90">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* فريق العمل */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">فريق العمل</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              تعرف على الأشخاص المبدعين الذين يقفون وراء نجاح متجرنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* مهمتنا */}
        <div className="bg-white rounded-lg shadow-md p-12">
          <div className="text-center">
            <div className="text-6xl mb-6">🚀</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">مهمتنا</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              نسعى لتوفير تجربة تسوق رقمية متميزة وآمنة لجميع عشاق الألعاب، من خلال تقديم 
              أفضل المنتجات بأسعار تنافسية وخدمة عملاء استثنائية. نؤمن بأن كل لاعب يستحق 
              الوصول إلى أحدث الألعاب والمحتوى الرقمي بسهولة وأمان.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">التميز</h3>
                <p className="text-gray-600">نسعى للتميز في كل ما نقدمه</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🔒</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">الأمان</h3>
                <p className="text-gray-600">حماية بيانات عملائنا أولوية قصوى</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">السرعة</h3>
                <p className="text-gray-600">تسليم فوري لجميع المنتجات الرقمية</p>
              </div>
            </div>
          </div>
        </div>

        {/* دعوة للعمل */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">انضم إلى مجتمعنا</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            كن جزءاً من مجتمع اللاعبين الأكبر في المنطقة واستمتع بأفضل العروض والخدمات
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              إنشاء حساب جديد
            </a>
            <a
              href="/contact"
              className="bg-gray-600 text-white px-8 py-3 rounded-md hover:bg-gray-700 transition-colors font-medium"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

