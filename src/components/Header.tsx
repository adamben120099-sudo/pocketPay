import { NavLinks } from "./NavLinks";

interface HeaderProps {
  senderName: string;
}

export function Header({ senderName }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-teal-700">PocketPay</h1>
          <p className="text-sm text-slate-600">
            Signed in as: <strong className="text-slate-900">{senderName}</strong>
          </p>
        </div>

        <NavLinks />
      </div>
    </header>
  );
}
