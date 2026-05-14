export default function LoadingSpinner({ size = 'md', text = '' }) {
  const s = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }[size];
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className={`${s} border-4 border-cocoa-200 border-t-cocoa-600 rounded-full animate-spin`} />
      {text && <p className="text-cocoa-500 font-body text-sm">{text}</p>}
    </div>
  );
}
