import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

export const AdvancedDatePicker = ({ 
  isOpen, 
  onClose, 
  onSelectDates, 
  startDate: initialStart, 
  endDate: initialEnd 
}) => {
  const [activeTab, setActiveTab] = useState('calendar'); // 'calendar' | 'flexible'
  
  // States for Calendar Selection
  const [startDate, setStartDate] = useState(initialStart);
  const [endDate, setEndDate] = useState(initialEnd);
  const [flexibility, setFlexibility] = useState('exact'); // 'exact' | '1' | '2' | '3' | '7'

  // States for Flexible Selection
  const [flexibleDuration, setFlexibleDuration] = useState('1 night');
  const [includeWeekend, setIncludeWeekend] = useState(false);
  const [selectedMonths, setSelectedMonths] = useState([]);

  // Calendar Pagination Setup
  const [calDate, setCalDate] = useState(new Date());
  const year = calDate.getFullYear();
  const month = calDate.getMonth();

  const handleDayClick = (day, mOffset) => {
    const selectedMonth = mOffset === 0 ? month : month + 1;
    const selected = new Date(year, selectedMonth, day);

    if (selected < new Date(new Date().setHours(0,0,0,0))) return;

    if (!startDate || (startDate && endDate)) {
      setStartDate(selected);
      setEndDate(null);
    } else {
      if (selected < startDate) {
        setStartDate(selected);
        setEndDate(null);
      } else {
        setEndDate(selected);
      }
    }
  };

  const generateDays = (offset) => {
    const d = new Date(year, month + offset, 1);
    const m = d.getMonth();
    const y = d.getFullYear();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const firstDay = new Date(y, m, 1).getDay();
    return { daysInMonth, firstDay, m, y, monthName: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) };
  };

  const leftMonth = generateDays(0);
  const rightMonth = generateDays(1);

  const isSelected = (day, m, y) => {
    const d = new Date(y, m, day).getTime();
    const startObj = startDate ? new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime() : null;
    const endObj = endDate ? new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime() : null;
    return d === startObj || d === endObj;
  };

  const isBetween = (day, m, y) => {
    const d = new Date(y, m, day).getTime();
    if (startDate && endDate) {
      const s = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()).getTime();
      const e = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();
      return d > s && d < e;
    }
    return false;
  };

  const handleDone = () => {
    if (activeTab === 'calendar' && startDate && endDate) {
       onSelectDates({ startDate, endDate });
    } else if (activeTab === 'flexible' && selectedMonths.length > 0) {
       // Simulate Flexible dates setting: approximate window
       const baseDate = new Date(2026, selectedMonths[0], 1);
       const endFlex = new Date(2026, selectedMonths[0], 15);
       onSelectDates({ startDate: baseDate, endDate: endFlex, isFlexible: true, flexString: `${flexibleDuration} in ${new Date(2026, selectedMonths[0]).toLocaleDateString('en-US', {month:'short'})}` });
    }
    onClose();
  };

  const toggleMonth = (mIdx) => {
    if (selectedMonths.includes(mIdx)) {
      setSelectedMonths(selectedMonths.filter(m => m !== mIdx));
    } else {
      setSelectedMonths([...selectedMonths, mIdx]);
    }
  };

  const monthsGrid = [];
  for(let i=2; i<14; i++) { // Starting March 2026 (index 2)
    monthsGrid.push({
      index: i % 12,
      label: new Date(2026, i, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    });
  }

  if (!isOpen) return null;

  const renderMonthGrid = (monthData) => {
     const { daysInMonth, firstDay, m, y } = monthData;
     return (
        <div className="flex-1">
          <h4 className="font-semibold text-center text-sm mb-4 text-text-primary">{monthData.monthName}</h4>
          <div className="grid grid-cols-7 text-center text-xs font-bold text-text-secondary mb-2">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
            {Array(firstDay).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
            {Array(daysInMonth).fill(null).map((_, i) => {
               const day = i + 1;
               const selected = isSelected(day, m, y);
               const between = isBetween(day, m, y);
               const disable = new Date(y, m, day) < new Date(new Date().setHours(0,0,0,0));
               
               return (
                 <div 
                   key={day} 
                   onClick={() => !disable && handleDayClick(day, m === month ? 0 : 1)}
                   className={`aspect-square flex items-center justify-center text-xs m-0.5 rounded-full cursor-pointer transition-all font-medium
                     ${disable ? 'text-border line-through cursor-not-allowed bg-background-secondary/40' : 'hover:border hover:border-text-primary'}
                     ${selected ? 'bg-[#C9A45C] text-white shadow-sm font-bold' : ''}
                     ${between ? 'bg-[#C9A45C]/10 text-text-primary rounded-none' : ''}
                   `}
                 >
                   {day}
                 </div>
               );
            })}
          </div>
        </div>
     );
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
          onClick={e => e.stopPropagation()}
        >
          {/* Close Header */}
          <button onClick={onClose} className="absolute top-5 right-5 text-text-secondary hover:text-text-primary p-2 bg-background-secondary rounded-full cursor-pointer">
            <X size={18} />
          </button>

          {/* Top Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-background-secondary p-1 rounded-full flex gap-1">
              {['calendar', 'flexible'].map(t => (
                 <button 
                   key={t}
                   onClick={() => setActiveTab(t)}
                   className={`px-6 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeTab === t ? 'bg-white shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
                 >
                   {t === 'calendar' ? 'Calendar' : 'Flexible dates'}
                 </button>
              ))}
            </div>
          </div>

          {/* Calendar Content */}
          {activeTab === 'calendar' && (
             <div>
                <div className="flex justify-between items-center mb-6 absolute left-8 right-8 top-[100px] pointer-events-none">
                  <button onClick={() => setCalDate(new Date(year, month - 1, 1))} className="p-2 hover:bg-background-secondary rounded-full border border-border bg-white cursor-pointer pointer-events-auto"><ChevronLeft size={18} /></button>
                  <button onClick={() => setCalDate(new Date(year, month + 1, 1))} className="p-2 hover:bg-background-secondary rounded-full border border-border bg-white cursor-pointer pointer-events-auto"><ChevronRight size={18} /></button>
                </div>

                <div className="flex flex-col md:flex-row gap-12 mt-4 px-2">
                   {renderMonthGrid(leftMonth)}
                   <div className="hidden md:block w-px bg-border"></div>
                   <div className="hidden md:block flex-1">{renderMonthGrid(rightMonth)}</div>
                </div>

                {/* Quick Options Bottom */}
                <div className="border-t border-border mt-8 pt-6">
                   <h5 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">Flexibility</h5>
                   <div className="flex flex-wrap gap-2">
                     {['exact', '1', '2', '3', '7'].map((flex) => (
                        <button 
                          key={flex}
                          onClick={() => setFlexibility(flex)}
                          className={`px-4 py-2 rounded-full border text-xs font-semibold cursor-pointer transition-all ${flexibility === flex ? 'bg-text-primary text-white border-text-primary' : 'border-border text-text-primary hover:bg-background-secondary'}`}
                        >
                          {flex === 'exact' ? 'Exact dates' : `± ${flex} day${flex !== '1' ? 's' : ''}`}
                        </button>
                     ))}
                   </div>
                </div>
             </div>
          )}

          {/* Flexible Tab Content */}
          {activeTab === 'flexible' && (
             <div className="flex flex-col gap-8">
                {/* Stay Length */}
                <div>
                  <h4 className="font-semibold text-text-primary mb-3 text-sm">How long do you want to stay?</h4>
                  <div className="flex flex-wrap gap-2">
                    {['1 night', '2–3 nights', '4–5 nights', '1 week', '2 weeks', '1 month'].map(len => (
                       <button 
                         key={len}
                         onClick={() => setFlexibleDuration(len)}
                         className={`px-4 py-2.5 rounded-full border text-xs font-semibold cursor-pointer transition-all ${flexibleDuration === len ? 'bg-text-primary text-white border-text-primary' : 'border-border text-text-primary hover:bg-background-secondary'}`}
                       >
                         {len}
                       </button>
                    ))}
                  </div>
                </div>

                {/* Weekend Checkbox */}
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="include-weekend"
                    checked={includeWeekend}
                    onChange={(e) => setIncludeWeekend(e.target.checked)}
                    className="w-4 h-4 accent-[#C9A45C] cursor-pointer"
                  />
                  <label htmlFor="include-weekend" className="text-sm font-medium text-text-primary cursor-pointer">Must include weekend</label>
                </div>

                {/* When to Travel */}
                <div>
                  <h4 className="font-semibold text-text-primary mb-3 text-sm">When do you want to travel?</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {monthsGrid.map((m) => (
                       <div 
                         key={m.index}
                         onClick={() => toggleMonth(m.index)}
                         className={`border p-4 rounded-xl text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 aspect-square md:aspect-auto h-24
                            ${selectedMonths.includes(m.index) ? 'border-text-primary bg-background-secondary/50 font-bold' : 'border-border hover:bg-background-secondary/40'}
                         `}
                       >
                         <CalendarIcon size={20} className={selectedMonths.includes(m.index) ? 'text-[#C9A45C]' : 'text-text-secondary'} />
                         <span className="text-xs text-text-primary">{m.label.split(' ')[0]}</span>
                         <span className="text-[10px] text-text-secondary">{m.label.split(' ')[1]}</span>
                       </div>
                    ))}
                  </div>
                </div>
             </div>
          )}

          {/* Action Button Footer */}
          <div className="flex justify-between items-center border-t border-border mt-8 pt-6">
             <div>
                {activeTab === 'calendar' ? (
                   <p className="text-xs text-text-secondary">
                      {startDate && endDate ? `${startDate.toLocaleDateString('en-US', {month:'short', day:'numeric'})} - ${endDate.toLocaleDateString('en-US', {month:'short', day:'numeric'})}` : 'Select dates'}
                   </p>
                ) : (
                   <p className="text-xs text-text-secondary">
                      {selectedMonths.length > 0 ? `${flexibleDuration} in ${selectedMonths.length} month(s)` : 'Select travel months'}
                   </p>
                )}
             </div>
             <button 
               onClick={handleDone}
               disabled={(activeTab === 'calendar' && (!startDate || !endDate)) || (activeTab === 'flexible' && selectedMonths.length === 0)}
               className="bg-[#C9A45C] hover:bg-[#B39250] text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
             >
               Done
             </button>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
