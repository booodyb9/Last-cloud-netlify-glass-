import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, ArrowLeft, Ruler, ChevronDown } from 'lucide-react';

const glassTypes = [
  { id: 'clear-10', name: 'زجاج شفاف سيكوريت 10 ملم', minPrice: 150, maxPrice: 250 },
  { id: 'clear-12', name: 'زجاج شفاف سيكوريت 12 ملم', minPrice: 200, maxPrice: 300 },
  { id: 'frosted-10', name: 'زجاج مثلج سيكوريت 10 ملم', minPrice: 180, maxPrice: 280 },
  { id: 'double', name: 'زجاج مزدوج (عازل حراري وصوتي)', minPrice: 300, maxPrice: 450 },
  { id: 'tinted', name: 'زجاج سيكوريت ملون', minPrice: 250, maxPrice: 350 },
  { id: 'mirror', name: 'مرايا جدارية ديكورية', minPrice: 120, maxPrice: 200 },
];

export default function CostCalculator() {
  const [selectedGlass, setSelectedGlass] = useState(glassTypes[0].id);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const selectedType = glassTypes.find((g) => g.id === selectedGlass) || glassTypes[0];
  const area = (parseFloat(width) || 0) * (parseFloat(height) || 0);
  const estimatedMin = Math.round(area * selectedType.minPrice);
  const estimatedMax = Math.round(area * selectedType.maxPrice);
  const isCalculated = area > 0;

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const openList = () => {
    setActiveIndex(glassTypes.findIndex((g) => g.id === selectedGlass));
    setIsOpen(true);
  };

  const onButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openList();
      requestAnimationFrame(() => listRef.current?.focus());
    }
  };

  const onListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, glassTypes.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedGlass(glassTypes[activeIndex].id); setIsOpen(false); btnRef.current?.focus(); }
    else if (e.key === 'Escape') { setIsOpen(false); btnRef.current?.focus(); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 bg-white border border-gray-200 shadow-xl overflow-hidden max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-10 bg-ink text-white flex flex-col justify-center">
          <div className="w-12 h-12 bg-accent/20 text-accent flex items-center justify-center mb-6 rounded-sm">
            <Calculator className="h-6 w-6" />
          </div>
          <h4 className="text-2xl font-bold mb-4">حاسبة التكلفة التقديرية</h4>
          <p className="text-frost-dim mb-8 leading-relaxed text-sm">أدخل الأبعاد ونوع الزجاج للحصول على تقدير فوري. السعر النهائي يعتمد على المعاينة الميدانية.</p>

          <AnimatePresence mode="wait">
            {isCalculated ? (
              <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white/5 border border-white/10 p-6 rounded-sm">
                <div className="text-sm text-frost-dim mb-2">التكلفة التقديرية (ريال سعودي)</div>
                <div className="text-3xl font-extrabold text-accent mb-2 flex items-baseline gap-2">
                  <span>{estimatedMin.toLocaleString()}</span><span className="text-lg text-frost-dim font-normal">-</span><span>{estimatedMax.toLocaleString()}</span>
                </div>
                <div className="text-sm text-frost-dim flex justify-between"><span>المساحة الإجمالية:</span><span className="font-bold text-white">{area.toFixed(2)} م²</span></div>
              </motion.div>
            ) : (
              <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-white/5 border border-white/10 border-dashed p-6 rounded-sm text-center text-gray-500">
                أدخل الأبعاد لرؤية التكلفة التقديرية
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-8 md:p-10">
          <div className="space-y-6">
            <div ref={wrapRef} className="relative z-20">
              <label id="glass-label" className="block text-sm font-bold text-gray-700 mb-2">نوع الزجاج</label>
              <button
                ref={btnRef}
                type="button"
                role="combobox"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-labelledby="glass-label"
                onClick={() => (isOpen ? setIsOpen(false) : openList())}
                onKeyDown={onButtonKeyDown}
                className="w-full flex items-center justify-between bg-gray-50 border border-gray-200 text-gray-900 p-3 focus:outline-none focus:border-accent transition-colors"
              >
                <span>{selectedType.name}</span>
                <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.ul
                    ref={listRef}
                    role="listbox"
                    tabIndex={-1}
                    aria-activedescendant={`glass-opt-${activeIndex}`}
                    onKeyDown={onListKeyDown}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-xl max-h-60 overflow-y-auto z-30 focus:outline-none"
                  >
                    {glassTypes.map((type, i) => (
                      <li
                        key={type.id}
                        id={`glass-opt-${i}`}
                        role="option"
                        aria-selected={selectedGlass === type.id}
                        className={`p-3 cursor-pointer ${i === activeIndex ? 'bg-accent/10' : ''} ${selectedGlass === type.id ? 'text-accent font-bold' : 'text-gray-700'}`}
                        onMouseEnter={() => setActiveIndex(i)}
                        onClick={() => { setSelectedGlass(type.id); setIsOpen(false); btnRef.current?.focus(); }}
                      >
                        {type.name}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-width" className="block text-sm font-bold text-gray-700 mb-2">العرض (متر)</label>
                <div className="relative">
                  <Ruler className="absolute h-4 w-4 text-gray-400 top-1/2 -translate-y-1/2 right-3" />
                  <input id="calc-width" type="number" min="0" step="0.1" placeholder="مثال: 3.5" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-3 pr-10 focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div>
                <label htmlFor="calc-height" className="block text-sm font-bold text-gray-700 mb-2">الارتفاع (متر)</label>
                <div className="relative">
                  <Ruler className="absolute h-4 w-4 text-gray-400 top-1/2 -translate-y-1/2 right-3" />
                  <input id="calc-height" type="number" min="0" step="0.1" placeholder="مثال: 2.8" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-3 pr-10 focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-gray-100">
              <Link to="/contact" className="w-full flex items-center justify-center gap-2 bg-accent text-white p-4 font-bold hover:opacity-90 transition-opacity group">
                <span>طلب تسعيرة دقيقة</span><ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <p className="text-xs text-gray-500 text-center mt-3">* هذه الحاسبة تعطي سعراً تقريبياً ولا تعتبر عرض سعر نهائي.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
