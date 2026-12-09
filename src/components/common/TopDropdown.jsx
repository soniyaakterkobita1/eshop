import React, { useRef, useState } from 'react'
import { FaAngleDown } from 'react-icons/fa'
import useOutsideClick from '../../hooks/useOutsideClick'

// পতাকা সহ ড্রপডাউন (ভাষা ও কারেন্সির জন্য)
// items = [{code:'gb', label:'English'}], showFlag দিলে বাটনেও পতাকা দেখায়
const Flag = ({code}) => (
  <img src={`https://flagcdn.com/w40/${code}.png`} alt={code} className='w-5 h-[14px] object-cover rounded-[2px]'/>
)

const TopDropdown = ({items, showFlag}) => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(items[0])
  const ref = useRef(null)

  useOutsideClick(ref, () => setOpen(false))

  return (
    <div ref={ref} className='relative'>
      <button onClick={() => setOpen(!open)} className='flex items-center gap-2 cursor-pointer'>
        {showFlag && <Flag code={selected.code}/>}
        {selected.label}
        <FaAngleDown className={`transition-all duration-300 ${open ? 'rotate-180' : ''}`}/>
      </button>

      {open && (
        <ul className='absolute right-0 top-full mt-3 w-48 max-h-72 overflow-y-auto bg-white text-ink shadow-xl rounded-[10px] z-50'>
          {items.map((item) => (
            <li key={item.code + item.label}>
              <button onClick={() => { setSelected(item); setOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left border-b last:border-b-0 border-line cursor-pointer ${selected.label === item.label ? 'font-bold text-brand' : ''}`}>
                <Flag code={item.code}/> {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TopDropdown