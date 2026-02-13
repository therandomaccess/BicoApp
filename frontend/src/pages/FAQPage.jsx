import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 transition-all duration-200 mb-4">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
        onClick={onClick}
      >
        <span className="font-semibold text-gray-900 dark:text-white">{title}</span>
        <span className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} text-gray-500`}>
          🔽
        </span>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700">
          {content}
        </div>
      </div>
    </div>
  );
};

const FAQPage = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  // FAQ items - these could be moved to translation files for full i18n
  const faqs = [
    {
      title: "BicoApp nedir ve nasıl çalışır?",
      content: "BicoApp, çay müstahsilleri (üreticiler) ile çay toplama işçilerini dijital ortamda buluşturan güvenilir bir platformdur. Müstahsiller ilan verir, işçiler bu ilanlara başvurur ve güvenli bir şekilde anlaşma sağlanır."
    },
    {
      title: "Üyelik ücretli mi?",
      content: "Şu an için BicoApp'e üye olmak ve ilan incelemek tamamen ücretsizdir. Gelecekte eklenecek premium özellikler için bilgilendirme yapılacaktır."
    },
    {
      title: "İşçi olarak nasıl başvuru yapabilirim?",
      content: "Profilinizi oluşturup yeteneklerinizi ve tecrübenizi girdikten sonra 'İlanlar' sayfasından size uygun işleri filtreleyebilir ve 'Başvur' butonuna tıklayarak talebinizi iletebilirsiniz."
    },
    {
      title: "Müstahsil olarak nasıl ilan verebilirim?",
      content: "Kayıt olduktan sonra panonuzdan 'Yeni İlan Oluştur' butonuna tıklayarak; konum, ücret, tarih ve diğer detayları girip ilanınızı saniyeler içinde yayınlayabilirsiniz."
    },
    {
      title: "Ödemeler nasıl yapılıyor?",
      content: "BicoApp şu an için sadece buluşturma hizmeti vermektedir. Ödemeler, işveren ile işçi arasında, iş bitiminde veya anlaşılan periyotlarda elden veya banka yoluyla yapılır."
    },
    {
      title: "Güvenlik nasıl sağlanıyor?",
      content: "Tüm kullanıcılar telefon ve e-posta onayı ile sisteme dahil olur. Ayrıca iş bitiminde hem müstahsil hem de işçi birbirini puanlayarak ve yorum yaparak topluluk güvenliğine katkıda bulunur."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 py-12 px-4">
      <div className="container mx-auto max-w-3xl animate-fade-in">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-tea-100 text-tea-700 dark:bg-tea-900/30 dark:text-tea-300 rounded-full text-sm font-bold mb-4">
            {t('faq.subtitle')}
          </span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('faq.title')}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
             {t('faq.subtitle')}
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              title={faq.title}
              content={faq.content}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            />
          ))}
        </div>

        <div className="mt-12 text-center bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('about.contactUs')}</h3>
           <p className="text-gray-600 dark:text-gray-400 mb-6">
             {t('contact.subtitle')}
           </p>
           <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-tea-600 hover:bg-tea-700 transition-colors shadow-lg shadow-tea-600/20">
             {t('about.contactUs')}
           </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
