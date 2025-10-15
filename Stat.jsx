export default function Stat({ label, value, color='#d8ae4e' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl p-5 shadow-sm"
         style={{ background: 'linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.03))', border: '1px solid rgba(255,255,255,.13)' }}>
      <p className="text-3xl font-extrabold" style={{ color }}>{value}</p>
      <p className="text-sm opacity-80 text-white">{label}</p>
    </div>
  )
}
