export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-borderdark bg-slatecard p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Settings</p>
        <h1 className="mt-4 font-display text-4xl text-white">Profile, security, storage, and export.</h1>
        <p className="mt-3 text-textSecondary">Set where your important documents are kept safe at home.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {['Profile', 'Security', 'Family Members', 'Notifications', 'Storage', 'Appearance'].map((section) => (
            <div key={section} className="rounded-[2rem] border border-borderdark bg-navy p-6">
              <p className="text-xl font-semibold text-white">{section}</p>
              <p className="mt-3 text-textSecondary">Pluggable settings surface for the full production flow.</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-[2rem] border border-red-400/20 bg-red-400/10 p-6 text-red-200">
          Danger zone: delete account and purge vault data are intentionally separated from day-to-day controls.
        </div>
      </div>
    </div>
  );
}