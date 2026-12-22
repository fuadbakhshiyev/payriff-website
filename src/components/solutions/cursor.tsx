/** Teal pointer from the product illustrations; its tip points up and to the left. */
export function Cursor({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={`rotate-[61.65deg] ${className}`}>
      <path
        fill="#4dbdc6"
        d="M26.0034 27.7801L3.99041 17.9634C2.22541 17.1763 2.22541 14.8237 3.99041 14.0366L26.0034 4.21995C27.9978 3.33053 30.0666 5.30552 29.0787 7.15585L24.876 15.0275C24.5491 15.6397 24.5491 16.3603 24.876 16.9725L29.0787 24.8441C30.0666 26.6945 27.9978 28.6695 26.0034 27.7801Z"
      />
    </svg>
  );
}
