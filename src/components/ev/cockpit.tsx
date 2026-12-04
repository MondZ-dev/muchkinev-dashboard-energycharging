import { useEffect, useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { Battery, Bell, CircleParking, LayoutGrid, Menu, PlugZap, Thermometer, Wifi, X, Zap, ShieldCheck, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useVehicle } from './vehicle-context';
export function Skyline() { return <svg className="skyline" viewBox="0 0 230 390" fill="none" aria-hidden="true"><path d="M0 310L230 245M0 326L230 261M0 330L230 310M0 351L230 336M0 311L40 215L70 288M40 215L40 318M40 215L12 304M40 215L100 280M40 215L130 272M40 215L180 258M98 280V116L111 103L123 117V272M101 118H120M101 139H120M101 160H120M101 180H120M101 201H120M111 103V77M107 77H115L111 61L107 77M132 270V171L149 158L164 174V260M139 178V259M151 176V258M132 195H164M132 218H164M132 240H164M174 257V203L191 193L205 207V248M176 216H203M176 232H203M219 245V226L230 219"/><path d="M0 150Q90 45 230 0M0 166Q115 43 230 27" opacity=".35"/></svg>; }
export function Cockpit({ children }: { children: ReactNode }) {
 const { state } = useVehicle(); const path = useRouterState({ select: s => s.location.pathname }); const [open, setOpen] = useState(false); const [compact, setCompact] = useState(false); const [notifications, setNotifications] = useState(false); const [time, setTime] = useState('--:--');
 useEffect(() => { const update = () => setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kuching' })); update(); const timer = setInterval(update, 1000); return () => clearInterval(timer); }, []);
 return <div className={`cockpit ${compact ? 'sidebar-compact' : ''}`}>
 <aside className={`ev-sidebar ${open ? 'mobile-open' : ''}`}>
  <Link to="/dashboard" className="brand"><span className="brand-mark"><Zap fill="currentColor"/></span><span className="brand-copy"><strong>SARAWAK EV</strong><small>SMART ELECTRIC MOBILITY</small></span></Link>
  <div className="menu-label">MENU</div><nav><Button variant="ghost" asChild><Link to="/dashboard" onClick={() => setOpen(false)} className={`nav-item ${path !== '/energy' ? 'selected' : ''}`}><LayoutGrid/><span>Main Dashboard</span></Link></Button><Button variant="ghost" asChild><Link to="/energy" onClick={() => setOpen(false)} className={`nav-item ${path === '/energy' ? 'selected' : ''}`}><PlugZap/><span>Energy & Charging</span></Link></Button></nav>
  <Skyline/><div className="sidebar-bottom"><span className="live-dot"/> <span className="brand-copy">SMARTER JOURNEYS. GREENER TOMORROW.</span></div>
  <Button variant="ghost" size="icon" className="sidebar-collapse" aria-label={open ? 'Close menu' : compact ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => { if (open) setOpen(false); else setCompact(!compact); }}>{open ? <X/> : <ChevronLeft/>}</Button>
 </aside>
 <div className="cockpit-main"><header className="status-header"><Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open menu" onClick={() => setOpen(true)}><Menu/></Button>
 <div className="status-item"><span className="status-icon"><CircleParking/></span><div><small>VEHICLE</small><strong className="text-emerald">PARKED</strong></div></div>
 <div className="status-item"><span className="status-icon"><Wifi/></span><div><small>CONNECTION</small><strong className="text-emerald">CONNECTED</strong></div></div>
 <div className="header-spacer"/><div className="status-item outside-status"><span className="status-icon"><Thermometer/></span><div><small>OUTSIDE</small><strong>28°C</strong></div></div>
 <div className="status-item"><Battery className={state.batteryLevel <= 15 ? 'text-destructive' : 'text-emerald'}/><div><small>BATTERY</small><strong data-testid="header-battery" className={state.batteryLevel <= 15 ? 'text-destructive' : ''}>{state.batteryLevel}%</strong></div></div>
 <div className="clock"><small>TIME</small><strong>{time}</strong></div><div className="notification-wrap"><Button variant="ghost" size="icon" className="bell-button" aria-label="Notifications" onClick={() => setNotifications(!notifications)}><Bell/><i/></Button>{notifications && <div className="notification-popover"><strong>Vehicle notifications</strong><p><ShieldCheck size={16}/> All vehicle systems operational</p><p><Thermometer size={16}/> Heavy rain advisory near Kuching</p><small>SIMULATED VEHICLE DATA</small></div>}</div>
 </header><main>{children}</main><footer className="cockpit-footer"><span><span className="live-dot"/> VEHICLE SYSTEMS ONLINE</span><span>SARAWAK EV <b>·</b> SMART ELECTRIC MOBILITY</span><span>SIMULATION MODE</span></footer></div></div>;
}
export function PageHeading({ title, subtitle, badge }: { title: string; subtitle: string; badge: string }) { return <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div><span className="status-badge"><span className="live-dot"/>{badge}</span></div>; }
