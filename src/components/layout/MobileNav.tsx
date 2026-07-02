import { NavLink } from 'react-router-dom';
import { Home, UserPlus, Stethoscope, Baby, HeartHandshake, Ambulance } from 'lucide-react';

const navLinks = [
  { to: '/', icon: Home, label: 'Gida' },
  { to: '/patients', icon: UserPlus, label: 'Rijista' },
  { to: '/anc', icon: Stethoscope, label: 'ANC' },
  { to: '/delivery', icon: Baby, label: 'Haihuwa' },
  { to: '/postnatal', icon: HeartHandshake, label: 'PNC' },
  { to: '/referrals', icon: Ambulance, label: 'Turawa' },
];

export default function MobileNav() {
  return (
    <footer className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-10">
      <nav className="grid grid-cols-6 items-center justify-around h-20">
        {navLinks.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 text-sm font-medium transition-colors h-full ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`
            }
          >
            <Icon className="h-7 w-7" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </footer>
  );
}
