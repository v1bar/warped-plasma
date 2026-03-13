import React, { useState } from 'react';
import {
  ClipboardList,
  MessageSquare,
  Zap,
  Lock,
  Cpu,
  TrendingUp,
  LayoutDashboard,
  HelpCircle,
  AlertTriangle,
  Send,
  X,
  Check,
  GitBranch,
  Target,
  ShieldCheck,
  Server,
  Users
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('insights');

  // Фирменные цвета Facebase (извлечены со скриншотов)
  const colors = {
    primary: "#C4FF00", // Мягкий неоновый лайм
    bg: "#121510",      // Темно-оливковый черный
    card: "#1A1E17",    // Цвет карточек
    border: "#292E25",  // Границы
    textSecondary: "#A1A69D",
    textMuted: "#5C6356"
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans text-white selection:bg-[#C4FF00]/30 overflow-x-hidden" style={{ backgroundColor: colors.bg }}>

      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-[60] flex items-center justify-between px-6 py-4 border-b" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-black font-black text-sm" style={{ backgroundColor: colors.primary }}>f</div>
          <span className="font-black text-lg tracking-tighter">facebase</span>
        </div>
        <div className="px-2 py-0.5 rounded text-[8px] font-bold tracking-widest uppercase" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: '1px', color: colors.textSecondary }}>
          Strategic Audit
        </div>
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-80 border-r flex-col sticky top-0 h-screen z-50" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
        <div className="p-8 border-b" style={{ borderColor: colors.border }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-black font-black text-xl" style={{ backgroundColor: colors.primary }}>f</div>
            <span className="font-black text-2xl tracking-tighter">facebase</span>
          </div>
          <div className="px-2 py-1 rounded text-[10px] font-bold w-fit tracking-widest uppercase mt-4" style={{ backgroundColor: colors.card, borderColor: colors.border, borderWidth: '1px', color: colors.textSecondary }}>
            Strategic Audit
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <button
            onClick={() => setActiveTab('tz')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'tz' ? 'text-black' : 'hover:bg-[#1A1E17] hover:text-white'}`}
            style={{
              backgroundColor: activeTab === 'tz' ? colors.primary : 'transparent',
              color: activeTab === 'tz' ? '#000' : colors.textSecondary
            }}
          >
            <MessageSquare size={18} /> Исходный запрос
          </button>
          <button
            onClick={() => setActiveTab('brief')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'brief' ? 'text-black' : 'hover:bg-[#1A1E17] hover:text-white'}`}
            style={{
              backgroundColor: activeTab === 'brief' ? colors.primary : 'transparent',
              color: activeTab === 'brief' ? '#000' : colors.textSecondary
            }}
          >
            <ClipboardList size={18} /> Данные брифинга
          </button>

          <div className="h-px my-6" style={{ backgroundColor: colors.border }} />

          <div className="px-5 py-2">
            <p className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: colors.textMuted }}>Аналитика</p>
          </div>

          <button
            onClick={() => setActiveTab('insights')}
            className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 border border-transparent ${activeTab === 'insights' ? 'text-black' : 'hover:bg-[#1A1E17] hover:text-white hover:border-[#292E25]'}`}
            style={{
              backgroundColor: activeTab === 'insights' ? colors.primary : 'transparent',
              color: activeTab === 'insights' ? '#000' : colors.textSecondary
            }}
          >
            <div className="flex items-center gap-4"><Zap size={18} /> Точки роста</div>
          </button>

          <button className="w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 border border-transparent cursor-not-allowed" style={{ color: colors.textMuted }}>
            <div className="flex items-center gap-4"><TrendingUp size={18} /> Роадмап</div>
            <Lock size={14} className="opacity-50" />
          </button>

          <div className="h-px my-6" style={{ backgroundColor: colors.border }} />

          <div className="px-5 py-2">
            <p className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: colors.textMuted }}>Решения</p>
          </div>

          <button
            onClick={() => setActiveTab('vpn')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'vpn' ? 'text-black' : 'hover:bg-[#1A1E17] hover:text-white'}`}
            style={{
              backgroundColor: activeTab === 'vpn' ? colors.primary : 'transparent',
              color: activeTab === 'vpn' ? '#000' : colors.textSecondary
            }}
          >
            <ShieldCheck size={18} /> Корпоративный VPN
          </button>
        </nav>

        <div className="p-8">
          <div className="p-4 rounded-xl border flex items-center gap-3" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: colors.border, color: colors.primary }}>N</div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-wider" style={{ color: colors.textMuted }}>Project Owner</p>
              <p className="text-xs font-bold">Никита</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[60] px-4 pb-6 pt-2 border-t backdrop-blur-lg flex justify-around items-center" style={{ backgroundColor: `${colors.bg}E6`, borderColor: colors.border }}>
        <button
          onClick={() => setActiveTab('tz')}
          className="flex flex-col items-center gap-1.5 p-2 transition-all duration-300"
          style={{ color: activeTab === 'tz' ? colors.primary : colors.textMuted }}
        >
          <MessageSquare size={20} />
          <span className="text-[9px] font-black uppercase tracking-widest">Запрос</span>
        </button>
        <button
          onClick={() => setActiveTab('brief')}
          className="flex flex-col items-center gap-1.5 p-2 transition-all duration-300"
          style={{ color: activeTab === 'brief' ? colors.primary : colors.textMuted }}
        >
          <ClipboardList size={20} />
          <span className="text-[9px] font-black uppercase tracking-widest">Бриф</span>
        </button>
        <button
          onClick={() => setActiveTab('insights')}
          className="flex flex-col items-center gap-1.5 p-2 transition-all duration-300"
          style={{ color: activeTab === 'insights' ? colors.primary : colors.textMuted }}
        >
          <Zap size={20} />
          <span className="text-[9px] font-black uppercase tracking-widest">Рост</span>
        </button>
        <button
          onClick={() => setActiveTab('vpn')}
          className="flex flex-col items-center gap-1.5 p-2 transition-all duration-300"
          style={{ color: activeTab === 'vpn' ? colors.primary : colors.textMuted }}
        >
          <ShieldCheck size={20} />
          <span className="text-[9px] font-black uppercase tracking-widest">VPN</span>
        </button>
        <button
          className="flex flex-col items-center gap-1.5 p-2 transition-all duration-300 opacity-20"
          disabled
        >
          <Lock size={18} />
          <span className="text-[9px] font-black uppercase tracking-widest">План</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32 md:pb-24" style={{ backgroundColor: colors.bg }}>
        <div className="max-w-5xl mx-auto p-6 md:p-12">

          {/* ТЗ SECTION */}
          {activeTab === 'tz' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6 md:space-y-10">
              <div className="space-y-1">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Исходный запрос</h2>
                <p className="font-medium text-sm md:text-lg" style={{ color: colors.textSecondary }}>Дословные инициативы проекта</p>
              </div>

              <div className="rounded-[24px] md:rounded-[40px] p-6 md:p-12 shadow-2xl border relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="absolute top-0 right-0 p-12 opacity-[0.02] hidden md:block">
                  <LayoutDashboard size={300} />
                </div>

                <div className="relative z-10 space-y-8 md:space-y-12">
                  <div className="p-5 md:p-8 rounded-2xl md:rounded-3xl border border-l-4 md:border-l-8 italic leading-relaxed text-sm md:text-xl" style={{ backgroundColor: colors.bg, borderColor: colors.border, borderLeftColor: colors.primary, color: '#d1d5db' }}>
                    "Салют, описал инициативы, которые будет здорово внедрить, порядок совпадает с приоритетом:"
                  </div>

                  <div className="grid grid-cols-1 gap-8 md:gap-10">
                    {[
                      { n: "1", t: "Скрапинг", d: "внедрить автоматический сбор статистики новых каналов в Telegram, ВКонтакте, Ютуб и Тикток (количество подписчиков, просмотров, реакций)." },
                      { n: "2", t: "Обновление статистики", d: "внедрить обновление статистики по пользовательскому запросу минимум 1 раз в месяц." },
                      { n: "3", t: "Внедрить нейросетевой аудит канала", d: "внедрить нейросетевой аудит канала, референс @ScratchAuthorEgoBot. Нужно научиться формировать TOV, рекомендации по развитию и определить критерии для классификации блогеров." },
                      { n: "4", t: "Функционал автоматической генерации", d: "внедрить функционал автоматической генерации текста/сценария интеграции на основании брифинга задания и обзора канала." },
                      { n: "5", t: "Интегрировать поддержку", d: "интегрировать действующую ИИ-поддержку в новую инфраструктуру с целью экономии расходов." },
                      { n: "6", t: "Корпоративный впн", d: "разработать корпоративный впн." }
                    ].map((item) => (
                      <div key={item.n} className="flex gap-6 md:gap-10 items-start group">
                        <span className="text-2xl md:text-4xl font-black opacity-20 group-hover:opacity-100 transition-opacity duration-500 font-mono leading-none" style={{ color: colors.primary }}>{item.n}</span>
                        <div className="pt-0.5 md:pt-1">
                          <h4 className="font-black text-white text-lg md:text-2xl tracking-tight">{item.t}</h4>
                          <p className="mt-2 md:mt-4 leading-relaxed text-sm md:text-lg font-medium" style={{ color: colors.textSecondary }}>{item.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 md:pt-12 border-t" style={{ borderColor: colors.border }}>
                    <p className="leading-relaxed text-sm md:text-xl font-medium" style={{ color: '#d1d5db' }}>
                      "Может еще автоматизации сможешь предложить, будет полезным. Ключевое сейчас это конечно максимально выгодно внедрить ии блогерам. В будущем хотим спрятать расширенный функционал в подписку, и все это опции станут классной ценностью для её приобретения."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BRIEF SECTION */}
          {activeTab === 'brief' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-12">
              <div className="space-y-1">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Данные Брифинга</h2>
                <p className="font-medium text-sm md:text-lg" style={{ color: colors.textSecondary }}>Дословные ответы владельца проекта</p>
              </div>

              {/* Major Numbers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div className="p-6 md:p-12 rounded-[24px] md:rounded-[40px] shadow-2xl border transition-all duration-500" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <p className="text-[10px] md:text-xs font-bold mb-4 md:mb-6" style={{ color: colors.textSecondary }}>Какая средняя ежемесячная выручка проекта за последние 3 месяца?</p>
                  <div className="text-4xl md:text-7xl font-black text-white tracking-tighter">100 000 <span className="text-xl md:text-2xl font-bold tracking-normal ml-2" style={{ color: colors.textMuted }}>₽</span></div>
                  <p className="text-[10px] mt-4 font-bold opacity-30">1 response</p>
                </div>
                <div className="p-6 md:p-12 rounded-[24px] md:rounded-[40px] shadow-2xl border transition-all duration-500" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <p className="text-[10px] md:text-xs font-bold mb-4 md:mb-6" style={{ color: colors.textSecondary }}>Какая средняя ежемесячная чистая прибыль проекта за последние 3 месяца?</p>
                  <div className="text-4xl md:text-7xl font-black tracking-tighter" style={{ color: colors.primary }}>50 000 <span className="text-xl md:text-2xl font-bold tracking-normal ml-2 opacity-40">₽</span></div>
                  <p className="text-[10px] mt-4 font-bold opacity-30">1 response</p>
                </div>
              </div>

              {/* Strategy Details */}
              <div className="grid grid-cols-1 gap-4 md:gap-6">
                {[
                  { q: "Кто ваш идеальный клиент? Как долго он с вами работает и сколько платит?", a: "Бренд или агентство с оборотом на инфлюенс-маркетинг 0,5-1млн/мес" },
                  { q: "Какой основной канал продаж вы используйте для привлечения клиентов?", a: "Яндекс.Директ" },
                  { q: "Какие цели стоят перед проектом на этот год?", a: "Оборот 150.000млн, 3.000 брендов и 25.000 блогеров" },
                  { q: "Какая главная бизнес-задача, которую проект должен решить в ближайшие 3-6 месяцев?", a: "Построить отдел продаж, качественно реализовать приложение для блогеров и кабинет для брендов, определить оптимальные каналы привлечения брендов, блогеров и агентств" },
                  { q: "Что сейчас сильнее всего тормозит рост проекта? С какими трудностями сталкивайтесь на сегодняшний день?", a: "Слабые продажи, недоработанный продукт, изменения на рынке рекламы в России" },
                  { q: "Какие риски вы видите, которые могут помешать достичь поставленных целей в этом году?", a: "Запрет телеграма, ютуба, тиктока" },
                  { q: "Какой идеальный результат/изменение в метриках продукта вы хотите достичь внедряя AI - инструменты в работу с блогером? (Аудит канала и генерации сценариев из ТЗ, контекста/TOV блогера)", a: "Да, вот то что описано: Аудит канала и генерации сценариев из ТЗ, контекста/TOV блогера" },
                  { q: "Помимо текущих инициатив, есть стратегически важные бизнес-процессы, которые вы хотите завязать/плотно связать с AI?", a: "Да, автоматическое согласование каналов и интеграции на освоении сравнения правил и требования задания с блогерской заявкой" }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 md:p-10 rounded-[24px] md:rounded-[32px] border transition-all" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                    <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 md:mt-2 shrink-0" style={{ backgroundColor: colors.primary }} />
                      <h5 className="text-[11px] md:text-sm font-bold leading-relaxed" style={{ color: colors.textSecondary }}>{item.q}</h5>
                    </div>
                    <p className="text-white font-bold text-lg md:text-2xl leading-tight tracking-tight pl-4.5 md:pl-6">{item.a}</p>
                    <p className="text-[10px] mt-2 font-bold opacity-30 pl-4.5 md:pl-6">1 response</p>
                  </div>
                ))}

                <div className="p-6 md:p-10 rounded-[24px] md:rounded-[32px] border transition-all relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 md:mt-2 shrink-0" style={{ backgroundColor: colors.primary }} />
                    <h5 className="text-[11px] md:text-sm font-bold leading-relaxed pr-8 md:pr-12" style={{ color: colors.textSecondary }}>Сколько сейчас стоит AI-поддержка на n8n и сколько вы планируйте сократить расходов на нее при переходе на другую инфраструктуру?</h5>
                  </div>
                  <div className="flex justify-between items-center pl-4.5 md:pl-6">
                    <div>
                      <p className="text-white font-bold text-lg md:text-2xl leading-tight tracking-tight">"Пока на триале, подписка будет $20, плюс за токены платить"</p>
                      <p className="text-[10px] mt-2 font-bold opacity-30">1 response</p>
                    </div>
                    <Cpu size={32} className="opacity-20 shrink-0 md:w-10 md:h-10" style={{ color: colors.primary }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INSIGHTS SECTION */}
          {activeTab === 'insights' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-12">
              <div className="space-y-1">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Точки роста</h2>
                <p className="font-medium text-sm md:text-lg" style={{ color: colors.textSecondary }}>Анализ критических разрывов и векторов развития</p>
              </div>

              {/* 1. Разрыв фазы (Прогресс-бар) */}
              <section className="p-6 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-8 md:space-y-10 relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="flex items-center gap-4 md:gap-6 relative z-10">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                    <TrendingUp size={22} className="md:w-7 md:h-7" />
                  </div>
                  <h3 className="text-xl md:text-3xl font-black tracking-tight flex items-center gap-2">MVP <span className="opacity-40 select-none">≠</span> Scaling</h3>
                </div>

                <div className="space-y-10 md:space-y-12 relative z-10">
                  <div className="relative pt-12 pb-4">
                    <div className="h-2 md:h-3 w-full rounded-full border relative" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                      <div className="absolute top-0 left-0 h-full rounded-full" style={{ width: '4%', backgroundColor: colors.primary }}></div>
                      <div className="absolute top-[-44px] left-[4%] -translate-x-1/2 flex flex-col items-center">
                        <div className="text-black text-[10px] md:text-[11px] font-black px-2 md:px-3 py-1 md:py-1.5 rounded-lg tracking-tight shadow-[0_0_15px_rgba(196,255,0,0.3)] whitespace-nowrap" style={{ backgroundColor: colors.primary }}>
                          100k (0.06%)
                        </div>
                        <div className="w-0.5 h-4 mt-1.5" style={{ backgroundColor: colors.primary }}></div>
                      </div>
                      <div className="absolute top-[-30px] right-0 flex flex-col items-end">
                        <div className="text-[10px] md:text-[12px] font-black px-2 py-1" style={{ color: colors.textSecondary }}>150M</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
                    <p className="leading-relaxed text-sm md:text-lg" style={{ color: colors.textSecondary }}>
                      Рост в 125 раз невозможен без PMF. Попытка масштабировать не обкатанный продукт — это риск масштабирования убытков.
                    </p>
                    <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl border-l-4 md:border-l-8 flex flex-col justify-center gap-3 md:gap-4" style={{ backgroundColor: colors.bg, borderColor: colors.primary }}>
                      <HelpCircle size={24} className="md:w-8 md:h-8" style={{ color: colors.primary }} />
                      <p className="font-bold text-base md:text-xl leading-tight">Что мы считаем успешным PMF? Какая одна цифра подтвердит готовность?</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Отсутствие ясного фокуса */}
              <section className="p-6 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-6 md:space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#5C6356]">Целеполагание</h4>
                <h3 className="text-xl md:text-3xl font-black tracking-tight">Отсутствие ясного фокуса</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
                  <p className="text-sm md:text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Когда приоритетов слишком много — фокус теряется. Нужно выбрать один рычаг, который принесет системные деньги.
                  </p>
                  <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl flex flex-col gap-3 md:gap-4 border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                    {['Отдел продаж', 'App для блогеров', 'Кабинет бренда', 'Новые каналы'].map(t => (
                      <div key={t} className="flex items-center gap-3 text-[11px] md:text-sm font-bold opacity-60 line-through" style={{ color: colors.textMuted }}>
                        <X size={14} className="md:w-4 md:h-4" /> {t}
                      </div>
                    ))}
                    <div className="h-px w-full my-1 md:my-2" style={{ backgroundColor: colors.border }} />
                    <div className="flex items-center gap-3 text-[11px] md:text-sm font-bold" style={{ color: colors.primary }}>
                      <Target size={16} className="md:w-[18px] md:h-[18px]" /> Выбрать 1 ключевой рычаг
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. Экономика ИИ */}
              <section className="p-6 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-6 md:space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#5C6356]">Стратегия</h4>
                <h3 className="text-xl md:text-3xl font-black tracking-tight leading-tight">Стартап должен драйвить выручку, а не косты</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
                  <p className="text-sm md:text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    AI support - не является целевой и приоритетной инициативой, тк работа над проектом фактически не приведет к экономии ресурсов. Вместо этого на текущей стадии проекта реальное взаимодействие с целевыми группами проекта критически необходимо для формирования продуктового ядра
                  </p>
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border bg-red-900/5 border-red-900/20 text-red-500/60 line-through">
                      <X size={18} className="shrink-0 mt-0.5" />
                      <span className="font-medium text-xs md:text-base">автоматизация коммуникации</span>
                    </div>
                    <div className="flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border" style={{ backgroundColor: `${colors.primary}10`, borderColor: `${colors.primary}30`, color: colors.primary }}>
                      <Check size={18} className="shrink-0 mt-0.5" />
                      <span className="font-bold text-xs md:text-base">проводить интервью для достижения PMF</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Риски блокировок */}
              <section className="p-6 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-6 md:space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#5C6356]">Риски</h4>
                <h3 className="text-xl md:text-3xl font-black tracking-tight leading-tight">Учитывать риск блокировок каналов</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
                  <p className="text-sm md:text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Необходимо построить несколько сценариев действий на случай блокировки основных платформ.
                  </p>
                  <div className="flex gap-2 md:gap-4 flex-wrap">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex-1 min-w-[80px] h-20 md:h-24 rounded-xl md:rounded-2xl border border-dashed flex flex-col items-center justify-center gap-1.5 md:gap-2" style={{ borderColor: colors.textMuted, color: colors.textMuted }}>
                        <GitBranch size={16} className="md:w-5 md:h-5" />
                        <span className="text-[9px] md:text-xs font-bold uppercase">Сценарий {i}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 5. AI Blind Spot */}
              <section className="p-6 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-6 md:space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#5C6356]">Развитие</h4>
                <h3 className="text-xl md:text-3xl font-black tracking-tight">Отсутствие метрик у AI-фич</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
                  <p className="text-sm md:text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Нужно понимание: как ИИ помогает платящему клиенту (Рекламодателю). Пока нет очевидной связи между функциями для блогера и успехом продукта.
                  </p>
                  <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl flex items-center gap-4 md:gap-6 border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                      <Target size={24} className="md:w-8 md:h-8" />
                    </div>
                    <div>
                      <p className="font-bold text-base md:text-lg text-white">Фокус на Рекламодателя</p>
                      <p className="text-[11px] md:text-sm mt-1" style={{ color: colors.textSecondary }}>Оценка влияния ИИ на продажи и удержание.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Footer CTA */}
              <footer className="pt-8 md:pt-12 pb-20 md:pb-10 flex justify-center px-4">
                <a
                  href="https://t.me/vl_bar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto px-6 md:px-10 py-4 md:py-5 text-black font-black text-xs md:text-sm rounded-full hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
                  style={{ backgroundColor: colors.primary }}
                >
                  Записаться на разбор проекта <Send size={16} className="md:w-[18px] md:h-[18px]" strokeWidth={2.5} />
                </a>
              </footer>
            </div>
          )}
          {/* VPN SECTION */}
          {activeTab === 'vpn' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-12">
              <div className="space-y-1">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Корпоративный VPN</h2>
                <p className="font-medium text-sm md:text-lg" style={{ color: colors.textSecondary }}>Безопасный доступ сотрудников к инструментам ИИ</p>
              </div>

              {/* Top Banner */}
              <div className="p-8 md:p-12 rounded-[32px] md:rounded-[48px] border relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="absolute top-[-20%] right-[-10%] opacity-[0.03] rotate-12">
                  <ShieldCheck size={400} />
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-6">
                    <p className="text-lg md:text-2xl font-bold leading-tight" style={{ color: '#d1d5db' }}>
                      Ваши сотрудники уже используют VPN. Собственный инструмент в организации — это инструмент лояльности и безопасности.
                    </p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <Check size={18} style={{ color: colors.primary }} />
                        <span className="text-xs md:text-sm font-bold uppercase tracking-widest" style={{ color: colors.textSecondary }}>Развертывание на вашем сервере</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check size={18} style={{ color: colors.primary }} />
                        <span className="text-xs md:text-sm font-bold uppercase tracking-widest" style={{ color: colors.textSecondary }}>Приватный доступ (только вы)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Check size={18} style={{ color: colors.primary }} />
                        <span className="text-xs md:text-sm font-bold uppercase tracking-widest" style={{ color: colors.textSecondary }}>Нет ограничений по устройствам</span>
                      </div>
                    </div>
                  </div>

                  {/* Minimalist Pricing Card */}
                  <div className="p-8 md:p-10 rounded-3xl border flex flex-col items-center text-center space-y-6" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: colors.textMuted }}>Настройка</p>
                      <p className="text-4xl md:text-5xl font-black">9 000 <span className="text-lg md:text-xl font-bold opacity-40">₽</span></p>
                    </div>
                    <div className="w-10 h-px" style={{ backgroundColor: colors.border }} />
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: colors.textMuted }}>Абонентская плата</p>
                      <p className="text-4xl md:text-5xl font-black text-white">1 300 <span className="text-lg md:text-xl font-bold opacity-40">₽</span></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { i: <Server size={24} />, t: "Ваш сервер", d: "Полный контроль над данными и логами доступа. Никаких сторонних вендоров." },
                  { i: <Users size={24} />, t: "Лояльность", d: "Стимулируйте интерес к ИИ-инструментам, предоставляя готовое решение сотрудникам." },
                  { i: <Zap size={24} />, t: "До 4 дней", d: "Быстрая настройка под ключ нашими специалистами с полной поддержкой." }
                ].map((item, idx) => (
                  <div key={idx} className="p-8 rounded-[32px] border space-y-4" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                      {item.i}
                    </div>
                    <h4 className="font-black text-xl tracking-tight">{item.t}</h4>
                    <p className="text-sm font-medium leading-relaxed" style={{ color: colors.textSecondary }}>{item.d}</p>
                  </div>
                ))}
              </div>

              {/* Step-by-Step Roadmap */}
              <section className="p-8 md:p-12 rounded-[32px] md:rounded-[48px] border space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="flex items-center gap-4">
                  <GitBranch size={24} style={{ color: colors.primary }} />
                  <h3 className="text-xl md:text-3xl font-black tracking-tight">Дорожная карта</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                  {[
                    { s: "01", t: "Согласование", d: "Обсуждение ТЗ, выбор сервера и оплата настройки." },
                    { s: "02", t: "Настройка", d: "Дистанционное развертывание и конфигурация сервера." },
                    { s: "03", t: "Запуск", d: "Передача инструкций и подключение сотрудников." }
                  ].map((step, idx) => (
                    <div key={idx} className="relative z-10 space-y-4">
                      <span className="text-4xl font-black opacity-10" style={{ color: colors.primary }}>{step.s}</span>
                      <h5 className="font-black text-lg text-white">{step.t}</h5>
                      <p className="text-sm font-medium leading-relaxed" style={{ color: colors.textSecondary }}>{step.d}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Footer CTA */}
              <footer className="pt-8 md:pt-12 pb-20 md:pb-10 flex flex-col items-center gap-6 px-4">
                <div className="text-center space-y-2">
                  <p className="text-sm font-bold" style={{ color: colors.textSecondary }}>Готовы внедрить приватный VPN?</p>
                </div>
                <a
                  href="https://t.me/vl_bar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto px-10 py-5 text-black font-black text-sm rounded-full hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
                  style={{ backgroundColor: colors.primary }}
                >
                  Заказать настройку VPN <ShieldCheck size={18} strokeWidth={2.5} />
                </a>
              </footer>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
