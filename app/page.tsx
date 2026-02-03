"use client"

import { useState } from "react"
import { User, Briefcase, GraduationCap, Award, Languages, Mail, FileDown } from "lucide-react"

export default function Home() {
  const [activeSection, setActiveSection] = useState("profile")

  const sections = [
    { id: "profile", icon: User, label: "نبذة" },
    { id: "experience", icon: Briefcase, label: "الخبرة المهنية" },
    { id: "education", icon: GraduationCap, label: "التعليم" },
    { id: "certificates", icon: Award, label: "الشهادات" },
    { id: "languages", icon: Languages, label: "اللغات" },
    { id: "contact", icon: Mail, label: "تواصل معي" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col" dir="rtl">
      {/* Starry Background */}
      <div 
        className="fixed inset-0 -z-10 opacity-30"
        style={{
          backgroundImage: "url('https://i.pinimg.com/originals/04/c6/9f/04c69fed21224813ceb91b97c8a56ccc.jpg')",
          backgroundRepeat: "repeat",
          animation: "stars 50s linear infinite",
        }}
      />

      {/* Header */}
      <header className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold animate-bounce">
          فهد محمد ناصر المطيري
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto px-4">
          مرحباً بك في صفحتي الشخصية. أنا هنا لأعرض لك خبراتي ومهاراتي.
        </p>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-20 md:w-24 bg-card flex flex-col items-center justify-around py-4 border-l border-border">
          {sections.map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`p-3 rounded-lg transition-all hover:scale-110 ${
                activeSection === id 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={id}
            >
              <Icon className="w-6 h-6" />
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">نبذة</h2>
              <div className="flex flex-col items-center md:items-start md:flex-row gap-6">
                <img
                  src="https://i.ibb.co/NVmmZRX/IMG-0007.jpg"
                  alt="صورة شخصية"
                  className="w-24 h-24 rounded-full border-4 border-primary object-cover"
                />
                <div>
                  <p className="text-muted-foreground leading-relaxed">
                    أطمح إلى تطوير مهاراتي العملية واكتساب المزيد من الخبرة في مجال يضمن مستقبلاً مزدهراً. أحاول العثور على وظيفة تسمح لي بممارسة إبداعي.
                  </p>
                  <a
                    href="https://www.ilovepdf.com/ar/download/703ryfnwvl00k0rpmr7wzxphcdyhtrkzjwmv2xf79g6w3971btslvAqhvqlsvgbj4glhqxwnkpj1y8ch6thkvm6g8rh2k0w50tswszhrftt8j7drvA8wdpkldkprlmtv2jqfkwj0A9cAt0gk1yjvrqlcdy8yr35kqldx8kczvk0zpq8h7ycq/94"
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                    download
                  >
                    <FileDown className="w-5 h-5" />
                    قم بتحميل السيرة الذاتية بصيغة PDF
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* Experience Section */}
          {activeSection === "experience" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">الخبرة المهنية</h2>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>مشرف عمليات في شركة الروسان لمدة سنة.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>ممثل مبيعات في شركة جميرة التجارية المحدودة لمدة 10 أشهر.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>مراقب حركة مركبات في أكاديمية الجزيرة العالمية.</span>
                </li>
              </ul>
            </section>
          )}

          {/* Education Section */}
          {activeSection === "education" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">التعليم</h2>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>الثانوية العامة (2015/2016) - الرياض</span>
              </div>
            </section>
          )}

          {/* Certificates Section */}
          {activeSection === "certificates" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">الشهادات</h2>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>الشهادة الدولية المتقدمة لمهارات تقنية المعلومات (CAMBRIDGE)</span>
              </div>
            </section>
          )}

          {/* Languages Section */}
          {activeSection === "languages" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">اللغات</h2>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>العربية (اللغة الأم)</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>الإنجليزية (مستوى متوسط)</span>
                </li>
              </ul>
            </section>
          )}

          {/* Contact Section */}
          {activeSection === "contact" && (
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">تواصل معي</h2>
              <ul className="space-y-3">
                <li className="flex gap-3 items-center">
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>رقم الهاتف: </span>
                  <a href="tel:0549376772" className="text-primary hover:underline">
                    0549376772
                  </a>
                </li>
                <li className="flex gap-3 items-center">
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span>البريد الإلكتروني: </span>
                  <a href="mailto:fhdemsl@gmail.com" className="text-primary hover:underline">
                    fhdemsl@gmail.com
                  </a>
                </li>
              </ul>
            </section>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 bg-card border-t border-border">
        <p className="text-sm text-muted-foreground">
          جميع الحقوق محفوظة &copy;{" "}
          <a
            href="https://fhdem.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            fhdem app
          </a>{" "}
          2024
        </p>
      </footer>

      <style jsx global>{`
        @keyframes stars {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 100% 100%;
          }
        }
      `}</style>
    </div>
  )
}
