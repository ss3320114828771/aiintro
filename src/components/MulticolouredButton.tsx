// src/components/MultiColouredButton.tsx
export const ActionButton = ({ text, colorClass }: { text: string, colorClass: string }) => (
  <button className={`px-8 py-3 rounded-xl font-bold uppercase tracking-widest 
    transition-all duration-300 transform hover:scale-105 active:scale-95
    border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1
    ${colorClass}`}>
    {text}
  </button>
);