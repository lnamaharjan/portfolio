import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';
import { InteractiveLegacyTimeline } from './InteractiveLegacyTimeline';

type GrowthMetric = 'students' | 'rooms';

interface TrajectoryPoint {
  year: string;
  students: number;
  rooms: number;
  noteEn: string;
  noteNe: string;
}

const TRAJECTORY_POINTS: TrajectoryPoint[] = [
  {
    year: '1984',
    students: 4,
    rooms: 3,
    noteEn: '2040/07/07 B.S. — Founded with 1 teacher and 4 students in modest Naikap rooms.',
    noteNe: 'वि.सं. २०४०/०७/०७ — १ शिक्षक र ४ विद्यार्थीसहित साना कोठाबाट शैक्षिक यात्राको सुरुवात।',
  },
  {
    year: '1995',
    students: 180,
    rooms: 14,
    noteEn: 'Early parent trust, scholarship endowment, and steady brick classroom expansion.',
    noteNe: 'अभिभावकको विश्वास, छात्रवृत्ति कोष र ईंटाका कक्षाकोठा विस्तारको प्रारम्भिक चरण।',
  },
  {
    year: '2008',
    students: 460,
    rooms: 34,
    noteEn: 'National Education Prize conferred by the Ministry of Education; strong S.L.C. record.',
    noteNe: 'शिक्षा मन्त्रालयबाट राष्ट्रिय शिक्षा पुरस्कार प्राप्त तथा एस.एल.सी. नतिजामा सुदृढीकरण।',
  },
  {
    year: '2015',
    students: 680,
    rooms: 62,
    noteEn: '9 ropani campus land consolidation and multi-wing reinforced concrete construction.',
    noteNe: '९ रोपनी विद्यालय जग्गा संरक्षण र बहु-खण्डीय पक्की भवन निर्माण चरण।',
  },
  {
    year: '2021',
    students: 860,
    rooms: 78,
    noteEn: 'Grade 9–12 Technical & Vocational streams launched alongside school bus fleet.',
    noteNe: 'कक्षा ९–१२ प्राविधिक तथा व्यावसायिक धार र विद्यालय बस सेवा विस्तार।',
  },
  {
    year: '2026',
    students: 1000,
    rooms: 84,
    noteEn: '1,000 students, 84 academic & support rooms, 9 ropani campus, and 4 school buses.',
    noteNe: '१,००० विद्यार्थी, ८४ कोठा, ९ रोपनी परिसर र ४ विद्यालय बससहित नमुना सामुदायिक विद्यालय।',
  },
];

export function AchievementsSection() {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const [chartMetric, setChartMetric] = useState<GrowthMetric>('students');
  const [selectedPointYear, setSelectedPointYear] = useState<string>('2026');

  const activePoint =
    TRAJECTORY_POINTS.find((p) => p.year === selectedPointYear) ??
    TRAJECTORY_POINTS[TRAJECTORY_POINTS.length - 1];

  const maxValue = chartMetric === 'students' ? 1000 : 90;
  const chartWidth = 680;
  const chartHeight = 220;
  const padX = 48;
  const padY = 26;
  const plotW = chartWidth - padX * 2;
  const plotH = chartHeight - padY * 2;

  const plottedCoords = useMemo(() => {
    return TRAJECTORY_POINTS.map((pt, idx) => {
      const value = chartMetric === 'students' ? pt.students : pt.rooms;
      const x = padX + (idx / (TRAJECTORY_POINTS.length - 1)) * plotW;
      const y = padY + plotH - (value / maxValue) * plotH;
      return { ...pt, value, x, y };
    });
  }, [chartMetric, maxValue, plotH, plotW]);

  const polylinePoints = plottedCoords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPoints = `${padX},${padY + plotH} ${polylinePoints} ${padX + plotW},${padY + plotH}`;

  const yTicks = chartMetric === 'students' ? [0, 250, 500, 750, 1000] : [0, 30, 60, 90];

  return (
    <section
      id="impact"
      className="border-t border-[#E2DDD2] bg-white py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#A62639]">
              {t.achievements.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#13294B] sm:text-4xl text-balance">
              {t.achievements.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#464B54]">
              {t.achievements.summary}
            </p>
          </div>
        </div>

        {/* 6-Milestone Interactive Career Timeline */}
        <InteractiveLegacyTimeline />

        {/* Interactive SVG Institutional Growth Curve */}
        <div className="mt-12 rounded-2xl border border-[#E2DDD2] bg-[#FAF8F3] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold text-[#A62639]">
                {t.achievements.chartKicker}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#13294B]">
                {t.achievements.chartHeading}
              </h3>
            </div>

            <div
              role="group"
              aria-label={t.achievements.chartHeading}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2DDD2] bg-white p-1 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setChartMetric('students')}
                className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                  chartMetric === 'students'
                    ? 'bg-[#1B3B6F] text-white'
                    : 'text-[#464B54] hover:text-[#13294B]'
                }`}
              >
                {t.achievements.chartMetricStudents}
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('rooms')}
                className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                  chartMetric === 'rooms'
                    ? 'bg-[#1B3B6F] text-white'
                    : 'text-[#464B54] hover:text-[#13294B]'
                }`}
              >
                {t.achievements.chartMetricRooms}
              </button>
            </div>
          </div>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="h-auto w-full min-w-[460px]"
                  role="img"
                  aria-label={t.achievements.chartHeading}
                >
                  <defs>
                    <linearGradient id="kankaliGrowthFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1B3B6F" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#1B3B6F" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal reference grid */}
                  {yTicks.map((tick) => {
                    const y = padY + plotH - (tick / maxValue) * plotH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={padX + plotW}
                          y2={y}
                          stroke="#E2DDD2"
                          strokeDasharray={tick === 0 ? undefined : '3 3'}
                        />
                        <text
                          x={padX - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-[#545963] font-mono text-[10px] tabular-nums"
                        >
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {/* Area & trajectory curve */}
                  <polygon points={areaPoints} fill="url(#kankaliGrowthFill)" />
                  <polyline
                    fill="none"
                    stroke="#1B3B6F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={polylinePoints}
                  />

                  {/* Interactive year nodes */}
                  {plottedCoords.map((pt) => {
                    const isSelected = pt.year === activePoint.year;
                    return (
                      <g
                        key={pt.year}
                        role="button"
                        tabIndex={0}
                        aria-label={`${pt.year}: ${pt.value} ${
                          chartMetric === 'students'
                            ? t.achievements.chartUnitStudents
                            : t.achievements.chartUnitRooms
                        }`}
                        onClick={() => setSelectedPointYear(pt.year)}
                        onMouseEnter={() => setSelectedPointYear(pt.year)}
                        onFocus={() => setSelectedPointYear(pt.year)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedPointYear(pt.year);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle cx={pt.x} cy={pt.y} r={16} fill="transparent" />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 6.5 : 4.5}
                          fill={isSelected ? '#A62639' : '#FFFFFF'}
                          stroke={isSelected ? '#A62639' : '#1B3B6F'}
                          strokeWidth="2.5"
                        />
                        <text
                          x={pt.x}
                          y={padY + plotH + 18}
                          textAnchor="middle"
                          className={`font-mono text-[11px] tabular-nums ${
                            isSelected ? 'fill-[#A62639] font-semibold' : 'fill-[#464B54]'
                          }`}
                        >
                          {pt.year}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Active Milestone Inspector */}
            <div className="rounded-xl border border-[#E2DDD2] bg-white p-5 lg:col-span-4 animate-panel-in">
              <div className="flex items-baseline justify-between border-b border-[#E2DDD2] pb-3">
                <span className="font-mono text-2xl font-semibold tabular-nums text-[#13294B]">
                  {activePoint.year}
                </span>
                <span className="font-mono text-xs font-semibold text-[#A62639] tabular-nums">
                  {chartMetric === 'students'
                    ? `${activePoint.students.toLocaleString()} ${t.achievements.chartUnitStudents}`
                    : `${activePoint.rooms} ${t.achievements.chartUnitRooms}`}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#2C3038]">
                {lang === 'ne' ? activePoint.noteNe : activePoint.noteEn}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E2DDD2] pt-3">
                {TRAJECTORY_POINTS.map((pt) => (
                  <button
                    key={pt.year}
                    type="button"
                    onClick={() => setSelectedPointYear(pt.year)}
                    className={`cursor-pointer rounded px-2 py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                      pt.year === activePoint.year
                        ? 'bg-[#1B3B6F] text-white'
                        : 'bg-[#F2EFE8] text-[#464B54] hover:text-[#13294B]'
                    }`}
                  >
                    {pt.year}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-[#545963]">{t.achievements.chartSelectHint}</p>
            </div>
          </div>
        </div>

        {/* National Honors & Presidential Felicitations */}
        <div className="mt-12">
          <div>
            <p className="font-mono text-xs font-semibold text-[#85580A]">
              {t.achievements.awardsKicker}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#13294B]">
              {t.achievements.awardsHeading}
            </h3>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {civic.medalsAndAwards.map((award) => (
              <article
                key={award.id}
                className="rounded-xl border border-[#E2DDD2] border-t-2 border-t-[#85580A] bg-[#FAF8F3] p-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
                  <span className="font-mono font-semibold text-[#85580A]">{award.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{award.conferredBy}</span>
                </div>
                <h4 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#13294B]">
                  {award.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#464B54]">{award.occasion}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Concise Verified Impact Summary */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white">
          <div className="border-b border-[#254474] bg-[#13294B] px-6 py-5 text-white">
            <h3 className="font-serif text-lg font-semibold text-white">
              {t.achievements.ledgerHeading}
            </h3>
            <p className="mt-0.5 text-xs text-[#CBD5E1]">{t.achievements.ledgerSub}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2DDD2] bg-[#F2EFE8] text-xs font-semibold uppercase tracking-wider text-[#545963]">
                  <th className="px-6 py-3.5">{t.achievements.colDomain}</th>
                  <th className="px-6 py-3.5">{t.achievements.colInitiative}</th>
                  <th className="px-6 py-3.5">{t.achievements.colResult}</th>
                  <th className="px-6 py-3.5">{t.achievements.colSource}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD2] text-sm">
                {civic.achievementRecords.map((row) => (
                  <tr key={row.id} className="align-top transition-colors hover:bg-[#FAF8F3]">
                    <td className="px-6 py-4 font-semibold text-[#1B3B6F] whitespace-nowrap">
                      {row.domain}
                    </td>
                    <td className="px-6 py-4 font-medium text-[#13294B]">{row.initiative}</td>
                    <td className="px-6 py-4 leading-relaxed text-[#373D47]">
                      {row.measurableResult}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-[#545963]">
                      {row.verificationSource}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
