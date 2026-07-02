import { Menu, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { NavLink } from 'react-router-dom';
import { Home, Stethoscope, Baby, HeartHandshake, Ambulance, BookText, BarChart, Settings, UserPlus } from 'lucide-react';

const navLinks = [
  { to: '/', icon: Home, label: 'Gida' },
  { to: '/patients', icon: UserPlus, label: 'Rijista' },
  { to: '/anc', icon: Stethoscope, label: 'ANC' },
  { to: '/delivery', icon: Baby, label: 'Haihuwa' },
  { to: '/postnatal', icon: HeartHandshake, label: 'Kulawar Bayan Haihuwa' },
  { to: '/referrals', icon: Ambulance, label: 'Turawa' },
  { to: '/reports', icon: BarChart, label: 'Rahotanni' },
  { to: '/settings', icon: Settings, label: 'Saiti' },
];

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between lg:justify-end gap-4 border-b bg-card px-4 sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden shrink-0">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72">
          <div className="p-4 flex items-center gap-3 border-b h-16">
             <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4e580e63-575c-40c7-bde5-581e120c5029/lafiyata-logo-4efc258a-1783032739805.webp" alt="LafiyaTa Logo" className="w-10 h-10" />
            <h1 className="text-2xl font-bold text-primary">LafiyaTa</h1>
          </div>
          <nav className="grid gap-2 p-4">
            {navLinks.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-lg px-4 py-3 text-xl transition-all hover:bg-muted ${
                    isActive ? 'bg-primary text-primary-foreground' : 'text-foreground'
                  }`
                }
              >
                <Icon className="h-7 w-7" />
                {label}
              </NavLink>
            ))}
          </nav>
        </SheetContent>
      </Sheet>

      <div className="relative flex-1 lg:flex-initial">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Bincika marasa lafiya..."
          className="pl-10 text-lg h-12 sm:w-64 md:w-80"
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="icon" className="rounded-full w-12 h-12">
            <User className="h-6 w-6" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
