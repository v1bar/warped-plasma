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
  Target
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
    <div className="min-h-screen flex font-sans text-white selection:bg-[#C4FF00]/30 overflow-hidden" style={{ backgroundColor: colors.bg }}>
      {/* Sidebar */}
      <aside className="w-80 border-r flex flex-col sticky top-0 h-screen z-50" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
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

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24" style={{ backgroundColor: colors.bg }}>
        <div className="max-w-5xl mx-auto p-12">

          {/* ТЗ SECTION */}
          {activeTab === 'tz' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-10">
              <div className="space-y-1">
                <h2 className="text-5xl font-black tracking-tighter leading-none">Исходный запрос</h2>
                <p className="font-medium text-lg" style={{ color: colors.textSecondary }}>Дословные инициативы проекта</p>
              </div>

              <div className="rounded-[40px] p-12 shadow-2xl border relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
                  <LayoutDashboard size={300} />
                </div>

                <div className="relative z-10 space-y-12">
                  <div className="p-8 rounded-3xl border border-l-8 italic leading-relaxed text-xl" style={{ backgroundColor: colors.bg, borderColor: colors.border, borderLeftColor: colors.primary, color: '#d1d5db' }}>
                    "Салют, описал инициативы, которые будет здорово внедрить, порядок совпадает с приоритетом:"
                  </div>

                  <div className="grid grid-cols-1 gap-10">
                    {[
                      { n: "1", t: "Скрапинг", d: "внедрить автоматический сбор статистики новых каналов в Telegram, ВКонтакте, Ютуб и Тикток (количество подписчиков, просмотров, реакций)." },
                      { n: "2", t: "Обновление статистики", d: "внедрить обновление статистики по пользовательскому запросу минимум 1 раз в месяц." },
                      { n: "3", t: "Внедрить нейросетевой аудит канала", d: "внедрить нейросетевой аудит канала, референс @ScratchAuthorEgoBot. Нужно научиться формировать TOV, рекомендации по развитию и определить критерии для классификации блогеров." },
                      { n: "4", t: "Функционал автоматической генерации", d: "внедрить функционал автоматической генерации текста/сценария интеграции на основании брифинга задания и обзора канала." },
                      { n: "5", t: "Интегрировать поддержку", d: "интегрировать действующую ИИ-поддержку в новую инфраструктуру с целью экономии расходов." },
                      { n: "6", t: "Корпоративный впн", d: "разработать корпоративный впн." }
                    ].map((item) => (
                      <div key={item.n} className="flex gap-10 items-start group">
                        <span className="text-4xl font-black opacity-20 group-hover:opacity-100 transition-opacity duration-500 font-mono leading-none" style={{ color: colors.primary }}>{item.n}</span>
                        <div className="pt-1">
                          <h4 className="font-black text-white text-2xl tracking-tight">{item.t}</h4>
                          <p className="mt-4 leading-relaxed text-lg font-medium" style={{ color: colors.textSecondary }}>{item.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-12 border-t" style={{ borderColor: colors.border }}>
                    <p className="leading-relaxed text-xl font-medium" style={{ color: '#d1d5db' }}>
                      "Может еще автоматизации сможешь предложить, будет полезным. Ключевое сейчас это конечно максимально выгодно внедрить ии блогерам. В будущем хотим спрятать расширенный функционал в подписку, и все это опции станут классной ценностью для её приобретения."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BRIEF SECTION */}
          {activeTab === 'brief' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-12">
              <div className="space-y-1">
                <h2 className="text-5xl font-black tracking-tighter leading-none">Данные Брифинга</h2>
                <p className="font-medium text-lg" style={{ color: colors.textSecondary }}>Дословные ответы владельца проекта</p>
              </div>

              {/* Major Numbers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-12 rounded-[40px] shadow-2xl border transition-all duration-500" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <p className="text-xs font-bold mb-6" style={{ color: colors.textSecondary }}>Какая средняя ежемесячная выручка проекта за последние 3 месяца?</p>
                  <div className="text-7xl font-black text-white tracking-tighter">100 000 <span className="text-2xl font-bold tracking-normal ml-2" style={{ color: colors.textMuted }}>₽</span></div>
                </div>
                <div className="p-12 rounded-[40px] shadow-2xl border transition-all duration-500" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <p className="text-xs font-bold mb-6" style={{ color: colors.textSecondary }}>Какая средняя ежемесячная чистая прибыль проекта за последние 3 месяца?</p>
                  <div className="text-7xl font-black tracking-tighter" style={{ color: colors.primary }}>50 000 <span className="text-2xl font-bold tracking-normal ml-2 opacity-40">₽</span></div>
                </div>
              </div>

              {/* Strategy Details */}
              <div className="grid grid-cols-1 gap-6">
                {[
                  { q: "Кто ваш идеальный клиент? Как долго он с вами работает и сколько платит?", a: "Бренд или агентство с оборотом на инфлюенс-маркетинг 0,5-1млн/мес" },
                  { q: "Какой основной канал продаж вы используйте для привлечения клиентов?", a: "Яндекс.Директ" },
                  { q: "Какие цели стоят перед проектом на этот год?", a: "Оборот 150.000млн, 3.000 брендов и 25.000 блогеров" },
                  { q: "Какая главная бизнес-задача, которую проект должен решить в ближайшие 3-6 месяцев?", a: "Построить отдел продаж, качественно реализовать приложение для блогеров и кабинет для брендов, определить оптимальные каналы привлечения брендов, блогеров и агентств" },
                  { q: "Что сейчас сильнее всего тормозит рост проекта? С какими трудностями сталкивайтесь на сегодняшний день?", a: "Слабые продажи, недоработанный продукт, изменения на рынке рекламы в России" },
                  { q: "Какие риски вы видите, которые могут помешать достичь поставленных целей в этом году?", a: "Запрет телеграма, ютуба, тиктока" },
                  { q: "Какой идеальный результат/изменение в метриках продукта вы хотите достичь внедряя AI - инструменты в работу с блогером?", a: "Да, вот то что описано: Аудит канала и генерации сценариев из ТЗ, контекста/TOV блогера" },
                  { q: "Помимо текущих инициатив, есть стратегически важные бизнес-процессы, которые вы хотите завязать/плотно связать с AI?", a: "Да, автоматическое согласование каналов и интеграции на освоении сравнения правил и требования задания с блогерской заявкой" }
                ].map((item, idx) => (
                  <div key={idx} className="p-10 rounded-[32px] border transition-all" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: colors.primary }} />
                      <h5 className="text-sm font-bold leading-relaxed" style={{ color: colors.textSecondary }}>{item.q}</h5>
                    </div>
                    <p className="text-white font-bold text-2xl leading-tight tracking-tight pl-6">{item.a}</p>
                  </div>
                ))}

                <div className="p-10 rounded-[32px] border transition-all relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: colors.primary }} />
                    <h5 className="text-sm font-bold leading-relaxed pr-12" style={{ color: colors.textSecondary }}>Сколько сейчас стоит AI-поддержка на n8n и сколько вы планируйте сократить расходов на нее при переходе на другую инфраструктуру?</h5>
                  </div>
                  <div className="flex justify-between items-center pl-6">
                    <p className="text-white font-bold text-2xl leading-tight tracking-tight">"Пока на триале, подписка будет $20, плюс за токены платить"</p>
                    <Cpu size={40} className="opacity-20 shrink-0" style={{ color: colors.primary }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INSIGHTS SECTION */}
          {activeTab === 'insights' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-12">
              <div className="space-y-1">
                <h2 className="text-5xl font-black tracking-tighter leading-none">Точки роста</h2>
                <p className="font-medium text-lg" style={{ color: colors.textSecondary }}>Анализ критических разрывов и векторов развития</p>
              </div>

              {/* 1. Разрыв фазы (Прогресс-бар) */}
              <section className="p-12 rounded-[48px] border space-y-10 relative overflow-hidden" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <div className="flex items-center gap-6 relative z-10">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                    <TrendingUp size={28} />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight">Разрыв масштаба: MVP vs Scaling</h3>
                </div>

                <div className="space-y-12 relative z-10">
                  <div className="relative pt-12 pb-4">
                    <div className="h-3 w-full rounded-full border relative" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>

                      <div className="absolute top-0 left-0 h-full rounded-full" style={{ width: '4%', backgroundColor: colors.primary }}></div>

                      <div className="absolute top-[-44px] left-[4%] -translate-x-1/2 flex flex-col items-center">
                        <div className="text-black text-[11px] font-black px-3 py-1.5 rounded-lg tracking-tight shadow-[0_0_15px_rgba(196,255,0,0.3)]" style={{ backgroundColor: colors.primary }}>
                          100k (0.06%)
                        </div>
                        <div className="w-0.5 h-4 mt-1.5" style={{ backgroundColor: colors.primary }}></div>
                      </div>

                      <div className="absolute top-[-30px] right-0 flex flex-col items-end">
                        <div className="text-[12px] font-black px-2 py-1" style={{ color: colors.textSecondary }}>150M</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <p className="leading-relaxed text-lg" style={{ color: colors.textSecondary }}>
                      Рост в 125 раз невозможен без обкатанной модели. Проект находится в фазе <strong>MVP</strong>. Попытка масштабировать не обкатанный продукт — это риск масштабирования убытков.
                    </p>
                    <div className="p-8 rounded-3xl border-l-8 flex flex-col justify-center gap-4" style={{ backgroundColor: colors.bg, borderColor: colors.primary }}>
                      <HelpCircle size={32} style={{ color: colors.primary }} />
                      <p className="font-bold text-xl leading-tight">Что мы считаем успешным Product-Market Fit? Какая одна цифра подтвердит готовность к масштабированию?</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Отсутствие ясного фокуса */}
              <section className="p-12 rounded-[48px] border space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-xs uppercase tracking-widest" style={{ color: colors.textMuted }}>Целеполагание</h4>
                <h3 className="text-3xl font-black tracking-tight">Отсутствие ясного фокуса</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <p className="text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Когда приоритетов слишком много — фокус теряется. Нужно выбрать один рычаг, который принесет первые системные деньги.
                  </p>
                  <div className="p-8 rounded-3xl flex flex-col gap-4 border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                    {['Отдел продаж', 'App для блогеров', 'Кабинет бренда', 'Новые каналы'].map(t => (
                      <div key={t} className="flex items-center gap-3 text-sm font-bold opacity-60 line-through" style={{ color: colors.textMuted }}>
                        <X size={16} /> {t}
                      </div>
                    ))}
                    <div className="h-px w-full my-2" style={{ backgroundColor: colors.border }} />
                    <div className="flex items-center gap-3 text-sm font-bold" style={{ color: colors.primary }}>
                      <Target size={18} /> Выбрать 1 ключевой рычаг
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. Экономика ИИ */}
              <section className="p-12 rounded-[48px] border space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-xs uppercase tracking-widest" style={{ color: colors.textMuted }}>Целеполагание</h4>
                <h3 className="text-3xl font-black tracking-tight">Стартап должен драйвить выручку, а не оптимизировать косты</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <p className="text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    AI support - не является целевой и приоритетной инициативой, тк работа над проектом фактически не приведет к экономии ресурсов. Вместо этого на текущей стадии проекта реальное взаимодействие с целевыми группами проекта критически необходимо для формирования продуктового ядра.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-5 rounded-2xl border bg-red-900/5 border-red-900/20 text-red-500/60 line-through">
                      <X size={20} className="shrink-0 mt-0.5" />
                      <span className="font-medium">автоматизация коммуникации</span>
                    </div>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border" style={{ backgroundColor: `${colors.primary}10`, borderColor: `${colors.primary}30`, color: colors.primary }}>
                      <Check size={20} className="shrink-0 mt-0.5" />
                      <span className="font-bold">проводить глубинные интервью для достижения PMF</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Риски блокировок */}
              <section className="p-12 rounded-[48px] border space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-xs uppercase tracking-widest" style={{ color: colors.textMuted }}>Риски и безопасность</h4>
                <h3 className="text-3xl font-black tracking-tight">Стратегия должна учитывать риск блокировок каналов</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <p className="text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Компания должна избежать рисков и построить несколько сценариев действий на случай блокировки.
                  </p>
                  <div className="flex gap-4">
                    <div className="flex-1 h-24 rounded-2xl border border-dashed flex flex-col items-center justify-center gap-2" style={{ borderColor: colors.textMuted, color: colors.textMuted }}>
                      <GitBranch size={20} />
                      <span className="text-xs font-bold uppercase">Сценарий 1</span>
                    </div>
                    <div className="flex-1 h-24 rounded-2xl border border-dashed flex flex-col items-center justify-center gap-2" style={{ borderColor: colors.textMuted, color: colors.textMuted }}>
                      <GitBranch size={20} />
                      <span className="text-xs font-bold uppercase">Сценарий 2</span>
                    </div>
                    <div className="flex-1 h-24 rounded-2xl border border-dashed flex flex-col items-center justify-center gap-2" style={{ borderColor: colors.textMuted, color: colors.textMuted }}>
                      <GitBranch size={20} />
                      <span className="text-xs font-bold uppercase">Сценарий 3</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. AI Blind Spot */}
              <section className="p-12 rounded-[48px] border space-y-8" style={{ backgroundColor: colors.card, borderColor: colors.border }}>
                <h4 className="font-bold text-xs uppercase tracking-widest" style={{ color: colors.textMuted }}>Развитие продукта</h4>
                <h3 className="text-3xl font-black tracking-tight">Отсутствие ясных метрик у AI-продуктовых фич</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <p className="text-lg leading-relaxed font-medium" style={{ color: colors.textSecondary }}>
                    Нужно понимание: как ИИ помогает ПЛАТЯЩЕМУ клиенту (Рекламодателю). Пока нет очевидной связи между функциями для блогера и успехом продукта.
                  </p>
                  <div className="p-8 rounded-3xl flex items-center gap-6 border" style={{ backgroundColor: colors.bg, borderColor: colors.border }}>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                      <TrendingUp size={32} />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-white">Фокус на Рекламодателя</p>
                      <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>Оценка влияния ИИ-фич на прямые продажи и удержание (LTV).</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Footer CTA */}
              <footer className="pt-12 pb-10 flex justify-center">
                <a
                  href="https://t.me/vl_bar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 text-black font-black text-sm rounded-full hover:scale-105 transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
                  style={{ backgroundColor: colors.primary }}
                >
                  Записаться на полный разбор проекта <Send size={18} strokeWidth={2.5} />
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
