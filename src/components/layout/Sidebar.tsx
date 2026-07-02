import { NavLink } from 'react-router-dom';
import { Home, Stethoscope, Baby, HeartHandshake, Ambulance, BookText, BarChart, Settings, UserPlus } from 'lucide-react';

const navLinks = [
  { to: '/', icon: Home, label: 'Gida', labelEn: 'Home' },
  { to: '/patients', icon: UserPlus, label: 'Rijista', labelEn: 'Registration' },
  { to: '/anc', icon: Stethoscope, label: 'ANC', labelEn: 'ANC' },
  { to: '/delivery', icon: Baby, label: 'Haihuwa', labelEn: 'Delivery' },
  { to: '/postnatal', icon: HeartHandshake, label: 'Kulawar Bayan Haihuwa', labelEn: 'Postnatal' },
  { to: '/referrals', icon: Ambulance, label: 'Turawa', labelEn: 'Referrals' },
  { to: '/reports', icon: BarChart, label: 'Rahotanni', labelEn: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Saiti', labelEn: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-72 border-r bg-sidebar text-sidebar-foreground">
      <div className="p-4 flex items-center gap-3 border-b h-16">
        <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4e580e63-575c-40c7-bde5-581e120c5029/lafiyata-logo-4efc258a-1783032739805.webp" alt="LafiyaTa Logo" className="w-10 h-10" />
        <h1 className="text-2xl font-bold text-primary">LafiyaTa</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-lg px-4 py-3 text-xl transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                isActive ? 'bg-primary text-primary-foreground' : ''
              }`
            }
          >
            <Icon className="h-7 w-7" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
