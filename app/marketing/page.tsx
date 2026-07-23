"use client";

import React, { useState, useEffect } from 'react';
import { useLocale } from '../../lib/LocaleContext';

const marketingTexts = {
  ar: {
    heroTitle: "DentalCare Pro",
    heroSubtitle: "النظام الأذكى لإدارة عيادات الأسنان",
    heroDescription: "حوّل عيادتك إلى عيادة رقمية متطورة — إدارة المرضى والمواعيد والتقارير بلمسة واحدة",
    ctaButton: "ابدأ تجربتك المجانية الآن",
    ctaSecondary: "شاهد العرض التوضيحي",
    featuresTitle: "لماذا يختار الأطباء DentalCare Pro؟",
    featuresSubtitle: "مميزات مصممة خصيصاً لأطباء الأسنان الذين يسعون للتميز",
    feature1Title: "إدارة ذكية للمرضى",
    feature1Desc: "ملفات رقمية شاملة لكل مريض تتضمن البيانات الشخصية والتاريخ الطبي الكامل والملاحظات، مع بحث فوري وتصفية متقدمة",
    feature2Title: "جدولة مواعيد احترافية",
    feature2Desc: "نظام مواعيد ذكي يمنع التعارض ويتيح الجدولة والتعديل والإلغاء بسهولة تامة مع تتبع حالة كل موعد",
    feature3Title: "تاريخ طبي مفصّل",
    feature3Desc: "سجل كامل لكل زيارة يتضمن التشخيص والعلاج المنفذ والملاحظات الطبية — أرشيف رقمي آمن لعيادتك",
    feature4Title: "لوحة تحكم تحليلية",
    feature4Desc: "إحصائيات فورية ورسوم بيانية تفاعلية — عدد المرضى الشهري، توزيع الجنسين، والسجلات النشطة في نظرة واحدة",
    feature5Title: "واجهة ثنائية اللغة",
    feature5Desc: "دعم كامل للعربية والإنجليزية مع تبديل فوري واتجاه تلقائي RTL/LTR — مثالي للعيادات متعددة الجنسيات",
    feature6Title: "تصميم عصري فاخر",
    feature6Desc: "واجهة Glassmorphism أنيقة ومتجاوبة تعمل بسلاسة على جميع الأجهزة — حاسوب، تابلت، وهاتف ذكي",
    statsTitle: "أرقام تتحدث عن نفسها",
    stat1Value: "+500",
    stat1Label: "طبيب أسنان يثق بنا",
    stat2Value: "+50,000",
    stat2Label: "سجل مريض تمت إدارته",
    stat3Value: "99.9%",
    stat3Label: "وقت تشغيل مضمون",
    stat4Value: "70%",
    stat4Label: "توفير في الوقت الإداري",
    testimonialsTitle: "ماذا يقول أطباء الأسنان عنّا؟",
    testimonial1Text: "قبل DentalCare Pro كنت أضيع ساعة يومياً في ترتيب الملفات الورقية. الآن كل شيء رقمي ومنظم بشكل لا يصدق!",
    testimonial1Author: "د. أحمد الخالدي",
    testimonial1Role: "طبيب أسنان عام — الرياض",
    testimonial2Text: "النظام غيّر طريقة إدارتي للعيادة تماماً. جدولة المواعيد أصبحت بدون أي تعارض، والمرضى لاحظوا الفرق!",
    testimonial2Author: "د. سارة المنصوري",
    testimonial2Role: "أخصائية تقويم — دبي",
    testimonial3Text: "لوحة التحكم التحليلية ساعدتني في اتخاذ قرارات مبنية على بيانات حقيقية. أنصح كل طبيب أسنان بتجربته.",
    testimonial3Author: "د. محمد النعيمي",
    testimonial3Role: "جراح فم وأسنان — عمّان",
    socialTitle: "انشر الخبر على وسائل التواصل الاجتماعي",
    socialSubtitle: "شاركنا قصة نجاحك مع DentalCare Pro واحصل على شهر مجاني!",
    socialPostReady: "منشور جاهز للنشر",
    copyPost: "نسخ المنشور",
    copied: "تم النسخ!",
    shareOn: "مشاركة على",
    postContent: "🦷 هل ما زلت تدير عيادتك بالورق والقلم؟\n\nحان الوقت للتحول الرقمي مع DentalCare Pro — النظام الذكي لإدارة عيادات الأسنان!\n\n✅ إدارة سجلات المرضى\n✅ جدولة المواعيد\n✅ التاريخ الطبي الرقمي\n✅ لوحة تحكم تحليلية\n✅ دعم عربي وإنجليزي\n\n🎯 صُمم خصيصاً لأطباء الأسنان\n\n#DentalCarePro #إدارة_العيادات #أسنان #طب_الأسنان #تحول_رقمي #عيادة_ذكية",
    pricingTitle: "خطط مرنة تناسب عيادتك",
    pricingSubtitle: "ابدأ مجاناً وقم بالترقية حسب احتياجاتك",
    planBasicTitle: "الخطة الأساسية",
    planBasicPrice: "مجاناً",
    planBasicPeriod: "للأبد",
    planBasicFeature1: "حتى 50 مريض",
    planBasicFeature2: "جدولة المواعيد",
    planBasicFeature3: "دعم اللغة العربية والإنجليزية",
    planBasicFeature4: "تقارير أساسية",
    planProTitle: "الخطة الاحترافية",
    planProPrice: "$29",
    planProPeriod: "شهرياً",
    planProFeature1: "مرضى غير محدودين",
    planProFeature2: "تاريخ طبي مفصّل",
    planProFeature3: "تحليلات متقدمة",
    planProFeature4: "دعم أولوية على مدار الساعة",
    planProFeature5: "نسخ احتياطي يومي",
    planProBadge: "الأكثر شعبية",
    planClinicTitle: "خطة العيادة",
    planClinicPrice: "$79",
    planClinicPeriod: "شهرياً",
    planClinicFeature1: "كل مميزات الاحترافية",
    planClinicFeature2: "أطباء متعددون",
    planClinicFeature3: "تقارير مخصصة",
    planClinicFeature4: "تكامل مع الأنظمة الأخرى",
    planClinicFeature5: "مدير حساب مخصص",
    choosePlan: "اختر الخطة",
    footerCta: "جاهز لتحويل عيادتك؟",
    footerCtaDesc: "انضم لأكثر من 500 طبيب أسنان يثقون بـ DentalCare Pro",
    footerCtaButton: "ابدأ الآن مجاناً",
  },
  en: {
    heroTitle: "DentalCare Pro",
    heroSubtitle: "The Smartest Dental Clinic Management System",
    heroDescription: "Transform your clinic into a digital powerhouse — manage patients, appointments, and reports with a single touch",
    ctaButton: "Start Your Free Trial Now",
    ctaSecondary: "Watch Demo",
    featuresTitle: "Why Doctors Choose DentalCare Pro?",
    featuresSubtitle: "Features designed specifically for dentists who strive for excellence",
    feature1Title: "Smart Patient Management",
    feature1Desc: "Comprehensive digital files for every patient including personal data, complete medical history, and notes, with instant search and advanced filtering",
    feature2Title: "Professional Appointment Scheduling",
    feature2Desc: "Smart scheduling system that prevents conflicts and allows easy booking, modification, and cancellation with status tracking for every appointment",
    feature3Title: "Detailed Medical History",
    feature3Desc: "Complete record for every visit including diagnosis, treatment performed, and medical notes — a secure digital archive for your clinic",
    feature4Title: "Analytical Dashboard",
    feature4Desc: "Real-time statistics and interactive charts — monthly patient count, gender distribution, and active records at a glance",
    feature5Title: "Bilingual Interface",
    feature5Desc: "Full Arabic and English support with instant switching and automatic RTL/LTR direction — perfect for multinational clinics",
    feature6Title: "Premium Modern Design",
    feature6Desc: "Elegant Glassmorphism responsive interface that works seamlessly on all devices — desktop, tablet, and smartphone",
    statsTitle: "Numbers That Speak for Themselves",
    stat1Value: "+500",
    stat1Label: "Dentists trust us",
    stat2Value: "+50,000",
    stat2Label: "Patient records managed",
    stat3Value: "99.9%",
    stat3Label: "Guaranteed uptime",
    stat4Value: "70%",
    stat4Label: "Admin time saved",
    testimonialsTitle: "What Dentists Say About Us?",
    testimonial1Text: "Before DentalCare Pro, I used to waste an hour daily organizing paper files. Now everything is digital and incredibly organized!",
    testimonial1Author: "Dr. Ahmad Al-Khalidi",
    testimonial1Role: "General Dentist — Riyadh",
    testimonial2Text: "The system completely changed how I manage my clinic. Appointment scheduling is now conflict-free, and patients noticed the difference!",
    testimonial2Author: "Dr. Sara Al-Mansoori",
    testimonial2Role: "Orthodontist — Dubai",
    testimonial3Text: "The analytical dashboard helped me make decisions based on real data. I recommend it to every dentist.",
    testimonial3Author: "Dr. Mohammed Al-Nuaimi",
    testimonial3Role: "Oral Surgeon — Amman",
    socialTitle: "Spread the Word on Social Media",
    socialSubtitle: "Share your success story with DentalCare Pro and get a free month!",
    socialPostReady: "Ready-to-Post Content",
    copyPost: "Copy Post",
    copied: "Copied!",
    shareOn: "Share on",
    postContent: "🦷 Still managing your clinic with pen and paper?\n\nTime to go digital with DentalCare Pro — The Smart Dental Clinic Management System!\n\n✅ Patient record management\n✅ Appointment scheduling\n✅ Digital medical history\n✅ Analytics dashboard\n✅ Arabic + English support\n\n🎯 Built specifically for dentists\n\n#DentalCarePro #ClinicManagement #Dental #DentalSoftware #DigitalTransformation #SmartClinic",
    pricingTitle: "Flexible Plans for Your Clinic",
    pricingSubtitle: "Start free and upgrade as you grow",
    planBasicTitle: "Basic Plan",
    planBasicPrice: "Free",
    planBasicPeriod: "Forever",
    planBasicFeature1: "Up to 50 patients",
    planBasicFeature2: "Appointment scheduling",
    planBasicFeature3: "Arabic & English support",
    planBasicFeature4: "Basic reports",
    planProTitle: "Professional Plan",
    planProPrice: "$29",
    planProPeriod: "/month",
    planProFeature1: "Unlimited patients",
    planProFeature2: "Detailed medical history",
    planProFeature3: "Advanced analytics",
    planProFeature4: "24/7 Priority support",
    planProFeature5: "Daily backups",
    planProBadge: "Most Popular",
    planClinicTitle: "Clinic Plan",
    planClinicPrice: "$79",
    planClinicPeriod: "/month",
    planClinicFeature1: "All Pro features",
    planClinicFeature2: "Multiple doctors",
    planClinicFeature3: "Custom reports",
    planClinicFeature4: "Third-party integrations",
    planClinicFeature5: "Dedicated account manager",
    choosePlan: "Choose Plan",
    footerCta: "Ready to Transform Your Clinic?",
    footerCtaDesc: "Join 500+ dentists who trust DentalCare Pro",
    footerCtaButton: "Start Free Now",
  }
};

export default function MarketingPage() {
  const { locale } = useLocale();
  const t = locale === 'ar' ? marketingTexts.ar : marketingTexts.en;
  const isRtl = locale === 'ar';
  const [copiedPost, setCopiedPost] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(t.postContent);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = t.postContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    }
  };

  const shareOnPlatform = (platform: string) => {
    const text = encodeURIComponent(t.postContent);
    const urls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?quote=${text}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      whatsapp: `https://wa.me/?text=${text}`,
    };
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="marketing-page" dir={isRtl ? 'rtl' : 'ltr'}>
      <style>{`
        .marketing-page {
          --m-primary: #0096c7;
          --m-primary-light: #48cae4;
          --m-secondary: #9333ea;
          --m-accent: #22c55e;
          --m-dark: #0a1628;
          --m-dark-2: #111d33;
          --m-dark-3: #1a2a45;
          --m-text: #e2e8f0;
          --m-text-muted: #7a8ba8;
          --m-glass: rgba(255, 255, 255, 0.05);
          --m-glass-border: rgba(255, 255, 255, 0.1);
          font-family: 'Inter', 'Tajawal', sans-serif;
          color: var(--m-text);
          overflow-x: hidden;
        }

        /* ========== HERO SECTION ========== */
        .m-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          background: linear-gradient(135deg, var(--m-dark) 0%, #0d1f3c 50%, #0a1a30 100%);
          overflow: hidden;
        }

        .m-hero::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at 30% 40%, rgba(0, 150, 199, 0.15) 0%, transparent 50%),
                      radial-gradient(circle at 70% 60%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 50% 80%, rgba(34, 197, 94, 0.05) 0%, transparent 40%);
          animation: heroGlow 8s ease-in-out infinite alternate;
        }

        @keyframes heroGlow {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-3%, -3%) scale(1.05); }
        }

        .m-hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? '0' : '30px'});
          transition: all 1s ease-out;
        }

        .m-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(10px);
          font-size: 0.85rem;
          color: var(--m-primary-light);
          margin-bottom: 1.5rem;
          animation: badgePulse 2s ease-in-out infinite;
        }

        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 150, 199, 0.1); }
          50% { box-shadow: 0 0 30px rgba(0, 150, 199, 0.25); }
        }

        .m-hero h1 {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, var(--m-primary-light) 50%, var(--m-secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          margin-bottom: 0.75rem;
        }

        .m-hero h2 {
          font-size: clamp(1.1rem, 2.5vw, 1.6rem);
          font-weight: 500;
          color: var(--m-primary-light);
          margin-bottom: 1.25rem;
        }

        .m-hero p {
          font-size: clamp(1rem, 1.5vw, 1.15rem);
          color: var(--m-text-muted);
          max-width: 600px;
          margin: 0 auto 2rem;
          line-height: 1.7;
        }

        .m-hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .m-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: linear-gradient(135deg, var(--m-primary) 0%, var(--m-primary-light) 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(0, 150, 199, 0.3);
        }

        .m-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(0, 150, 199, 0.5);
        }

        .m-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2rem;
          background: var(--m-glass);
          color: var(--m-text);
          border: 1px solid var(--m-glass-border);
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          backdrop-filter: blur(10px);
        }

        .m-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-3px);
          border-color: var(--m-primary);
        }

        .m-hero-image {
          margin-top: 3rem;
          position: relative;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .m-hero-image img {
          width: 100%;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          border: 1px solid var(--m-glass-border);
        }

        .m-hero-image::after {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          background: linear-gradient(135deg, var(--m-primary), var(--m-secondary), transparent, transparent);
          z-index: -1;
          opacity: 0.5;
        }

        /* Floating particles */
        .m-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .m-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--m-primary-light);
          border-radius: 50%;
          opacity: 0.3;
          animation: floatParticle 15s linear infinite;
        }

        .m-particle:nth-child(1) { left: 10%; top: 20%; animation-delay: 0s; animation-duration: 12s; }
        .m-particle:nth-child(2) { left: 30%; top: 60%; animation-delay: 2s; animation-duration: 18s; }
        .m-particle:nth-child(3) { left: 60%; top: 30%; animation-delay: 4s; animation-duration: 14s; }
        .m-particle:nth-child(4) { left: 80%; top: 70%; animation-delay: 1s; animation-duration: 16s; }
        .m-particle:nth-child(5) { left: 50%; top: 10%; animation-delay: 3s; animation-duration: 20s; }
        .m-particle:nth-child(6) { left: 20%; top: 80%; animation-delay: 5s; animation-duration: 13s; }

        @keyframes floatParticle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
        }

        /* ========== SECTION BASE ========== */
        .m-section {
          padding: 6rem 2rem;
          position: relative;
        }

        .m-section-dark {
          background: var(--m-dark);
        }

        .m-section-darker {
          background: var(--m-dark-2);
        }

        .m-section-title {
          text-align: center;
          margin-bottom: 1rem;
          font-size: clamp(1.8rem, 3.5vw, 2.5rem);
          font-weight: 700;
          background: linear-gradient(135deg, #fff, var(--m-primary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .m-section-subtitle {
          text-align: center;
          color: var(--m-text-muted);
          font-size: 1.05rem;
          margin-bottom: 3.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        /* ========== FEATURES ========== */
        .m-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .m-feature-card {
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(15px);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .m-feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--m-primary), var(--m-secondary));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .m-feature-card:hover {
          transform: translateY(-6px);
          border-color: var(--m-primary);
          box-shadow: 0 12px 40px rgba(0, 150, 199, 0.15);
        }

        .m-feature-card:hover::before {
          opacity: 1;
        }

        .m-feature-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          margin-bottom: 1.25rem;
          background: linear-gradient(135deg, rgba(0, 150, 199, 0.15), rgba(147, 51, 234, 0.1));
          border: 1px solid rgba(0, 150, 199, 0.2);
        }

        .m-feature-card h3 {
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
          color: #fff;
        }

        .m-feature-card p {
          font-size: 0.92rem;
          color: var(--m-text-muted);
          line-height: 1.7;
        }

        /* ========== STATS ========== */
        .m-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .m-stat-card {
          text-align: center;
          padding: 2rem 1rem;
          border-radius: 16px;
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .m-stat-card:hover {
          transform: scale(1.05);
          border-color: var(--m-primary);
        }

        .m-stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--m-primary), var(--m-primary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .m-stat-label {
          font-size: 0.95rem;
          color: var(--m-text-muted);
          margin-top: 0.5rem;
        }

        /* ========== TESTIMONIALS ========== */
        .m-testimonials {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .m-testimonial-card {
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 2.5rem;
          text-align: center;
          transition: all 0.5s ease;
          position: relative;
        }

        .m-testimonial-card::before {
          content: '"';
          position: absolute;
          top: 1rem;
          left: 2rem;
          font-size: 5rem;
          color: var(--m-primary);
          opacity: 0.15;
          font-family: Georgia, serif;
          line-height: 1;
        }

        .m-testimonial-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--m-text);
          margin-bottom: 1.5rem;
          font-style: italic;
        }

        .m-testimonial-author {
          font-weight: 700;
          color: var(--m-primary-light);
          font-size: 1.05rem;
        }

        .m-testimonial-role {
          color: var(--m-text-muted);
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .m-testimonial-dots {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
        }

        .m-testimonial-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--m-glass-border);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .m-testimonial-dot.active {
          background: var(--m-primary);
          box-shadow: 0 0 10px rgba(0, 150, 199, 0.5);
          transform: scale(1.2);
        }

        /* ========== SOCIAL MEDIA ========== */
        .m-social-section {
          max-width: 900px;
          margin: 0 auto;
        }

        .m-social-post-card {
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          overflow: hidden;
        }

        .m-social-post-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--m-glass-border);
        }

        .m-social-post-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          background: linear-gradient(135deg, rgba(0, 150, 199, 0.15), rgba(147, 51, 234, 0.1));
          border: 1px solid rgba(0, 150, 199, 0.2);
          font-size: 0.85rem;
          color: var(--m-primary-light);
          font-weight: 600;
        }

        .m-social-post-content {
          padding: 1.5rem;
          white-space: pre-wrap;
          font-size: 0.95rem;
          line-height: 1.8;
          color: var(--m-text);
          max-height: 300px;
          overflow-y: auto;
        }

        .m-social-post-actions {
          display: flex;
          gap: 0.75rem;
          padding: 1.25rem 1.5rem;
          border-top: 1px solid var(--m-glass-border);
          flex-wrap: wrap;
          align-items: center;
        }

        .m-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
        }

        .m-copy-btn.primary {
          background: linear-gradient(135deg, var(--m-primary), var(--m-primary-light));
          color: white;
        }

        .m-copy-btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 150, 199, 0.3);
        }

        .m-copy-btn.copied {
          background: linear-gradient(135deg, var(--m-accent), #4ade80);
        }

        .m-share-label {
          color: var(--m-text-muted);
          font-size: 0.85rem;
          margin-inline-start: auto;
        }

        .m-social-icons {
          display: flex;
          gap: 0.5rem;
        }

        .m-social-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--m-glass-border);
          background: var(--m-glass);
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.1rem;
          color: var(--m-text);
        }

        .m-social-icon:hover {
          transform: translateY(-2px);
          border-color: var(--m-primary);
        }

        .m-social-icon.facebook:hover { background: rgba(59, 89, 152, 0.3); }
        .m-social-icon.twitter:hover { background: rgba(29, 161, 242, 0.3); }
        .m-social-icon.linkedin:hover { background: rgba(0, 119, 181, 0.3); }
        .m-social-icon.whatsapp:hover { background: rgba(37, 211, 102, 0.3); }

        /* ========== PRICING ========== */
        .m-pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .m-pricing-card {
          background: var(--m-glass);
          border: 1px solid var(--m-glass-border);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          text-align: center;
          transition: all 0.4s ease;
          position: relative;
        }

        .m-pricing-card.featured {
          border-color: var(--m-primary);
          box-shadow: 0 0 40px rgba(0, 150, 199, 0.15);
          transform: scale(1.05);
        }

        .m-pricing-card:hover {
          transform: translateY(-6px);
          border-color: var(--m-primary);
        }

        .m-pricing-card.featured:hover {
          transform: scale(1.05) translateY(-6px);
        }

        .m-pricing-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          padding: 0.4rem 1.25rem;
          background: linear-gradient(135deg, var(--m-primary), var(--m-secondary));
          color: white;
          font-size: 0.8rem;
          font-weight: 700;
          border-radius: 50px;
          white-space: nowrap;
        }

        .m-pricing-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #fff;
        }

        .m-pricing-price {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--m-primary), var(--m-primary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .m-pricing-period {
          color: var(--m-text-muted);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .m-pricing-features {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem;
          text-align: start;
        }

        .m-pricing-features li {
          padding: 0.5rem 0;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: var(--m-text-muted);
          font-size: 0.92rem;
        }

        .m-pricing-features li::before {
          content: '✓';
          color: var(--m-accent);
          font-weight: 700;
          font-size: 1rem;
        }

        .m-pricing-btn {
          width: 100%;
          padding: 0.85rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
        }

        .m-pricing-btn.primary {
          background: linear-gradient(135deg, var(--m-primary), var(--m-primary-light));
          color: white;
        }

        .m-pricing-btn.outline {
          background: transparent;
          color: var(--m-primary);
          border: 2px solid var(--m-primary);
        }

        .m-pricing-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 150, 199, 0.3);
        }

        /* ========== FOOTER CTA ========== */
        .m-footer-cta {
          text-align: center;
          padding: 5rem 2rem;
          background: linear-gradient(135deg, var(--m-dark) 0%, #0d1f3c 50%, var(--m-dark-2) 100%);
          position: relative;
          overflow: hidden;
        }

        .m-footer-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(0, 150, 199, 0.1) 0%, transparent 60%);
        }

        .m-footer-cta h2 {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 700;
          margin-bottom: 0.75rem;
          color: #fff;
          position: relative;
          z-index: 1;
        }

        .m-footer-cta p {
          color: var(--m-text-muted);
          font-size: 1.1rem;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .m-footer-cta .m-btn-primary {
          position: relative;
          z-index: 1;
          font-size: 1.1rem;
          padding: 1rem 2.5rem;
        }

        .m-tooth-icon {
          font-size: 1.5rem;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .m-hero {
            min-height: auto;
            padding: 4rem 1.5rem;
          }

          .m-section {
            padding: 4rem 1.5rem;
          }

          .m-features-grid {
            grid-template-columns: 1fr;
          }

          .m-pricing-card.featured {
            transform: scale(1);
          }

          .m-pricing-card.featured:hover {
            transform: translateY(-6px);
          }

          .m-social-post-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .m-share-label {
            margin-inline-start: 0;
          }

          .m-social-icons {
            justify-content: center;
          }
        }
      `}</style>

      {/* ===== HERO SECTION ===== */}
      <section className="m-hero">
        <div className="m-particles">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="m-particle" />
          ))}
        </div>

        <div className="m-hero-content">
          <div className="m-hero-badge">
            <span>🦷</span>
            <span>{isRtl ? 'نظام إدارة العيادات رقم ١' : '#1 Clinic Management System'}</span>
          </div>

          <h1>{t.heroTitle}</h1>
          <h2>{t.heroSubtitle}</h2>
          <p>{t.heroDescription}</p>

          <div className="m-hero-buttons">
            <button className="m-btn-primary" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>🚀</span> {t.ctaButton}
            </button>
            <button className="m-btn-secondary" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>▶️</span> {t.ctaSecondary}
            </button>
          </div>

          <div className="m-hero-image">
            <img src="/marketing-hero.jpg" alt="DentalCare Pro Dashboard" />
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="m-section m-section-darker" id="features">
        <h2 className="m-section-title">{t.featuresTitle}</h2>
        <p className="m-section-subtitle">{t.featuresSubtitle}</p>

        <div className="m-features-grid">
          {[
            { icon: '👥', title: t.feature1Title, desc: t.feature1Desc },
            { icon: '📅', title: t.feature2Title, desc: t.feature2Desc },
            { icon: '🦷', title: t.feature3Title, desc: t.feature3Desc },
            { icon: '📊', title: t.feature4Title, desc: t.feature4Desc },
            { icon: '🌐', title: t.feature5Title, desc: t.feature5Desc },
            { icon: '✨', title: t.feature6Title, desc: t.feature6Desc },
          ].map((feat, i) => (
            <div key={i} className="m-feature-card">
              <div className="m-feature-icon">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="m-section m-section-dark">
        <h2 className="m-section-title">{t.statsTitle}</h2>
        <div style={{ marginBottom: '3.5rem' }} />

        <div className="m-stats-grid">
          {[
            { value: t.stat1Value, label: t.stat1Label },
            { value: t.stat2Value, label: t.stat2Label },
            { value: t.stat3Value, label: t.stat3Label },
            { value: t.stat4Value, label: t.stat4Label },
          ].map((stat, i) => (
            <div key={i} className="m-stat-card">
              <div className="m-stat-value">{stat.value}</div>
              <div className="m-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="m-section m-section-darker">
        <h2 className="m-section-title">{t.testimonialsTitle}</h2>
        <div style={{ marginBottom: '3.5rem' }} />

        <div className="m-testimonials">
          {[
            { text: t.testimonial1Text, author: t.testimonial1Author, role: t.testimonial1Role },
            { text: t.testimonial2Text, author: t.testimonial2Author, role: t.testimonial2Role },
            { text: t.testimonial3Text, author: t.testimonial3Author, role: t.testimonial3Role },
          ].map((test, i) => (
            <div
              key={i}
              className="m-testimonial-card"
              style={{
                display: i === activeTestimonial ? 'block' : 'none',
                animation: i === activeTestimonial ? 'fadeIn 0.5s ease' : 'none'
              }}
            >
              <p className="m-testimonial-text">{test.text}</p>
              <div className="m-testimonial-author">{test.author}</div>
              <div className="m-testimonial-role">{test.role}</div>
            </div>
          ))}

          <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>

          <div className="m-testimonial-dots">
            {[0, 1, 2].map(i => (
              <button
                key={i}
                className={`m-testimonial-dot ${i === activeTestimonial ? 'active' : ''}`}
                onClick={() => setActiveTestimonial(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SOCIAL MEDIA SECTION ===== */}
      <section className="m-section m-section-dark" id="social">
        <h2 className="m-section-title">{t.socialTitle}</h2>
        <p className="m-section-subtitle">{t.socialSubtitle}</p>

        <div className="m-social-section">
          <div className="m-social-post-card">
            <div className="m-social-post-header">
              <div className="m-social-post-badge">
                <span>📝</span>
                <span>{t.socialPostReady}</span>
              </div>
            </div>

            <div className="m-social-post-content">
              {t.postContent}
            </div>

            <div className="m-social-post-actions">
              <button
                className={`m-copy-btn primary ${copiedPost ? 'copied' : ''}`}
                onClick={handleCopyPost}
              >
                {copiedPost ? '✅' : '📋'} {copiedPost ? t.copied : t.copyPost}
              </button>

              <span className="m-share-label">{t.shareOn}:</span>

              <div className="m-social-icons">
                <button className="m-social-icon facebook" onClick={() => shareOnPlatform('facebook')} title="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </button>
                <button className="m-social-icon twitter" onClick={() => shareOnPlatform('twitter')} title="X / Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </button>
                <button className="m-social-icon linkedin" onClick={() => shareOnPlatform('linkedin')} title="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </button>
                <button className="m-social-icon whatsapp" onClick={() => shareOnPlatform('whatsapp')} title="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section className="m-section m-section-darker" id="pricing">
        <h2 className="m-section-title">{t.pricingTitle}</h2>
        <p className="m-section-subtitle">{t.pricingSubtitle}</p>

        <div className="m-pricing-grid">
          {/* Basic Plan */}
          <div className="m-pricing-card">
            <h3>{t.planBasicTitle}</h3>
            <div className="m-pricing-price">{t.planBasicPrice}</div>
            <div className="m-pricing-period">{t.planBasicPeriod}</div>
            <ul className="m-pricing-features">
              <li>{t.planBasicFeature1}</li>
              <li>{t.planBasicFeature2}</li>
              <li>{t.planBasicFeature3}</li>
              <li>{t.planBasicFeature4}</li>
            </ul>
            <button className="m-pricing-btn outline">{t.choosePlan}</button>
          </div>

          {/* Pro Plan */}
          <div className="m-pricing-card featured">
            <div className="m-pricing-badge">{t.planProBadge}</div>
            <h3>{t.planProTitle}</h3>
            <div className="m-pricing-price">{t.planProPrice}</div>
            <div className="m-pricing-period">{t.planProPeriod}</div>
            <ul className="m-pricing-features">
              <li>{t.planProFeature1}</li>
              <li>{t.planProFeature2}</li>
              <li>{t.planProFeature3}</li>
              <li>{t.planProFeature4}</li>
              <li>{t.planProFeature5}</li>
            </ul>
            <button className="m-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>{t.choosePlan}</button>
          </div>

          {/* Clinic Plan */}
          <div className="m-pricing-card">
            <h3>{t.planClinicTitle}</h3>
            <div className="m-pricing-price">{t.planClinicPrice}</div>
            <div className="m-pricing-period">{t.planClinicPeriod}</div>
            <ul className="m-pricing-features">
              <li>{t.planClinicFeature1}</li>
              <li>{t.planClinicFeature2}</li>
              <li>{t.planClinicFeature3}</li>
              <li>{t.planClinicFeature4}</li>
              <li>{t.planClinicFeature5}</li>
            </ul>
            <button className="m-pricing-btn outline">{t.choosePlan}</button>
          </div>
        </div>
      </section>

      {/* ===== FOOTER CTA ===== */}
      <section className="m-footer-cta">
        <h2>{t.footerCta}</h2>
        <p>{t.footerCtaDesc}</p>
        <button className="m-btn-primary">
          <span>🦷</span> {t.footerCtaButton}
        </button>
      </section>
    </div>
  );
}
