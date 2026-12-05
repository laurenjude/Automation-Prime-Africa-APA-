/** APA logo. The mark is navy and gold, so in dark mode it sits on a light chip to stay legible. */
export default function Logo({ className = 'h-10 md:h-11' }) {
  return (
    <span className="logo-chip inline-flex items-center rounded-lg transition-all duration-300 [[data-theme=dark]_&]:bg-[#F5F0E6] [[data-theme=dark]_&]:px-2 [[data-theme=dark]_&]:py-1">
      <img src="/logo-mark.webp" alt="Automation Prime Africa" width="480" height="306" className={`${className} w-auto block`} />
    </span>
  );
}
