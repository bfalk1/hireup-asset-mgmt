import { useState, useCallback, useRef } from 'react';
import {
  Building2,
  AlertTriangle,
  Upload,
  FileText,
  Users,
  DollarSign,
  Calendar,
  Activity,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Shield,
  Zap,
  BarChart3,
  Eye,
  RefreshCw,
  CheckCircle2,
  Info,
  X,
  Download,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Search,
  Bell,
  Settings,
  Moon,
  Sun,
  Filter,
  Plus,
  Edit3,
  ExternalLink,
  Copy,
  Check,
  User,
  Lock,
  CreditCard,
  Link,
  Save,
  ToggleLeft,
  ToggleRight,
  ChevronRight,
  Percent,
  Target,
  MapPin,
  Layers
} from 'lucide-react';

// ============================================
// MOCK DATA - $50M Commercial Real Estate Portfolio
// ============================================

const portfolioData = {
  totalValue: 50000000,
  totalNOI: 3850000,
  capRate: 7.7,
  occupancy: 94.2,
  properties: 8,
  totalSqFt: 425000,
  walt: 4.8,
  loanBalance: 32500000,
  loanMaturity: '2027-03-15',
  currentRate: 5.25,
  marketRate: 7.1,
};

const properties = [
  { id: 1, name: 'Meridian Tower', type: 'Office', sqFt: 85000, occupancy: 96, noi: 892000, value: 11600000, address: '100 Financial District, San Francisco, CA', built: 2018 },
  { id: 2, name: 'Riverside Commons', type: 'Retail', sqFt: 62000, occupancy: 88, noi: 485000, value: 6300000, address: '2500 Riverside Dr, Austin, TX', built: 2015 },
  { id: 3, name: 'Industrial Park 7', type: 'Industrial', sqFt: 120000, occupancy: 100, noi: 720000, value: 9350000, address: '7000 Logistics Way, Phoenix, AZ', built: 2020 },
  { id: 4, name: 'Tech Campus East', type: 'Office', sqFt: 45000, occupancy: 92, noi: 562000, value: 7300000, address: '500 Innovation Blvd, Seattle, WA', built: 2019 },
  { id: 5, name: 'Harbor Logistics', type: 'Industrial', sqFt: 78000, occupancy: 100, noi: 468000, value: 6100000, address: '1200 Harbor Rd, Long Beach, CA', built: 2021 },
  { id: 6, name: 'Downtown Mixed-Use', type: 'Mixed', sqFt: 35000, occupancy: 89, noi: 723000, value: 9350000, address: '800 Main Street, Denver, CO', built: 2017 },
];

const leases = [
  { id: 1, tenant: 'Apex Technologies', property: 'Meridian Tower', sqFt: 25000, monthlyRent: 62500, expiry: '2026-08-31', status: 'current', contact: 'John Smith', email: 'jsmith@apex.com' },
  { id: 2, tenant: 'Global Logistics Inc', property: 'Industrial Park 7', sqFt: 45000, monthlyRent: 31500, expiry: '2029-12-31', status: 'current', contact: 'Sarah Chen', email: 'schen@globallog.com' },
  { id: 3, tenant: 'RetailCo Brands', property: 'Riverside Commons', sqFt: 18000, monthlyRent: 45000, expiry: '2025-06-30', status: 'expiring', contact: 'Mike Johnson', email: 'mjohnson@retailco.com' },
  { id: 4, tenant: 'MedTech Solutions', property: 'Tech Campus East', sqFt: 12000, monthlyRent: 36000, expiry: '2027-03-31', status: 'current', contact: 'Dr. Lisa Park', email: 'lpark@medtech.com' },
  { id: 5, tenant: 'Urban Fitness', property: 'Downtown Mixed-Use', sqFt: 8000, monthlyRent: 28000, expiry: '2025-09-30', status: 'expiring', contact: 'Tom Wilson', email: 'twilson@urbanfit.com' },
  { id: 6, tenant: 'CloudScale Systems', property: 'Meridian Tower', sqFt: 18000, monthlyRent: 45000, expiry: '2028-01-31', status: 'current', contact: 'Amy Zhang', email: 'azhang@cloudscale.io' },
];

const investors = [
  { id: 1, name: 'Blackstone RE Fund IV', equity: 12500000, ownership: 25, distributions: 875000, transparencyScore: 98, ytdReturn: 8.2, since: '2020-01-15' },
  { id: 2, name: 'Pacific Capital Partners', equity: 8750000, ownership: 17.5, distributions: 612500, transparencyScore: 95, ytdReturn: 7.8, since: '2020-03-01' },
  { id: 3, name: 'Individual Accredited LP', equity: 3750000, ownership: 7.5, distributions: 262500, transparencyScore: 92, ytdReturn: 7.5, since: '2021-06-15' },
];

const distributionHistory = [
  { date: '2025-03-01', amount: 87500, type: 'Quarterly' },
  { date: '2024-12-01', amount: 87500, type: 'Quarterly' },
  { date: '2024-09-01', amount: 87500, type: 'Quarterly' },
  { date: '2024-06-01', amount: 87500, type: 'Quarterly' },
  { date: '2024-03-01', amount: 85000, type: 'Quarterly' },
  { date: '2023-12-01', amount: 85000, type: 'Quarterly' },
];

const aiSources = [
  { type: 'Financial', count: 245, items: ['Q4 2024 P&L', 'Monthly rent rolls', 'Bank statements', 'CAM reconciliations'] },
  { type: 'Operational', count: 312, items: ['Work orders', 'Maintenance logs', 'Vendor invoices', 'Inspection reports'] },
  { type: 'Market', count: 156, items: ['CoStar reports', 'CBRE outlook', 'Local vacancy data', 'Comp sales'] },
  { type: 'Lease', count: 134, items: ['Active leases', 'LOIs', 'Renewal notices', 'Tenant communications'] },
];

// Analytics mock data
const monthlyNOI = [
  { month: 'Oct', value: 310000 },
  { month: 'Nov', value: 315000 },
  { month: 'Dec', value: 308000 },
  { month: 'Jan', value: 320000 },
  { month: 'Feb', value: 325000 },
  { month: 'Mar', value: 332000 },
];

const propertyTypeBreakdown = [
  { type: 'Office', value: 18900000, noi: 1454000, color: '#4d9fff' },
  { type: 'Industrial', value: 15450000, noi: 1188000, color: '#00d084' },
  { type: 'Retail', value: 6300000, noi: 485000, color: '#a855f7' },
  { type: 'Mixed', value: 9350000, noi: 723000, color: '#ffb800' },
];

const occupancyTrend = [
  { month: 'Oct', value: 92.1 },
  { month: 'Nov', value: 92.8 },
  { month: 'Dec', value: 93.2 },
  { month: 'Jan', value: 93.8 },
  { month: 'Feb', value: 94.0 },
  { month: 'Mar', value: 94.2 },
];

const marketComps = [
  { market: 'San Francisco Office', ourRate: 2.95, marketRate: 3.10, delta: -0.15 },
  { market: 'Austin Retail', ourRate: 2.90, marketRate: 2.75, delta: 0.15 },
  { market: 'Phoenix Industrial', ourRate: 0.72, marketRate: 0.68, delta: 0.04 },
  { market: 'Seattle Office', ourRate: 3.00, marketRate: 3.20, delta: -0.20 },
];

// ============================================
// MODAL COMPONENT
// ============================================

const Modal = ({ isOpen, onClose, title, children, size = 'md' }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-[#12121a] border border-[#2a2a3a] rounded-xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden flex flex-col`}>
        <div className="flex justify-between items-center p-5 border-b border-[#2a2a3a]">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="text-[#a0a0b0] hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

// ============================================
// TOAST NOTIFICATION
// ============================================

const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error' | 'info'; onClose: () => void }) => {
  const bgColor = type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed bottom-4 right-4 ${bgColor} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 animate-slide-up`}>
      {type === 'success' && <CheckCircle2 className="w-5 h-5" />}
      {type === 'error' && <X className="w-5 h-5" />}
      {type === 'info' && <Info className="w-5 h-5" />}
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// ============================================
// SIMPLE BAR CHART COMPONENT
// ============================================

const SimpleBarChart = ({ data, height = 200, color = '#4d9fff', label = 'Value' }: {
  data: { month: string; value: number }[];
  height?: number;
  color?: string;
  label?: string;
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div style={{ height }} className="flex items-end gap-2">
      {data.map((item, idx) => (
        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
          <div className="relative w-full flex justify-center group">
            <div 
              className="w-full max-w-[40px] rounded-t transition-all hover:opacity-80"
              style={{ 
                height: `${(item.value / maxValue) * (height - 40)}px`,
                backgroundColor: color
              }}
            />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1a1a24] px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {label === 'NOI' ? `$${(item.value / 1000).toFixed(0)}K` : `${item.value.toFixed(1)}%`}
            </div>
          </div>
          <span className="text-xs text-[#a0a0b0]">{item.month}</span>
        </div>
      ))}
    </div>
  );
};

// ============================================
// DONUT CHART COMPONENT
// ============================================

const DonutChart = ({ data, size = 200 }: {
  data: { type: string; value: number; color: string }[];
  size?: number;
}) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let currentAngle = 0;
  
  const paths = data.map((item) => {
    const percentage = item.value / total;
    const angle = percentage * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    const startRad = (startAngle - 90) * Math.PI / 180;
    const endRad = (endAngle - 90) * Math.PI / 180;
    
    const radius = size / 2 - 10;
    const innerRadius = radius * 0.6;
    const cx = size / 2;
    const cy = size / 2;
    
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    const x3 = cx + innerRadius * Math.cos(endRad);
    const y3 = cy + innerRadius * Math.sin(endRad);
    const x4 = cx + innerRadius * Math.cos(startRad);
    const y4 = cy + innerRadius * Math.sin(startRad);
    
    const largeArc = angle > 180 ? 1 : 0;
    
    return {
      path: `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`,
      color: item.color,
      type: item.type,
      percentage
    };
  });
  
  return (
    <svg width={size} height={size} className="mx-auto">
      {paths.map((p, idx) => (
        <path
          key={idx}
          d={p.path}
          fill={p.color}
          className="hover:opacity-80 transition-opacity cursor-pointer"
        />
      ))}
      <text x={size/2} y={size/2 - 5} textAnchor="middle" className="fill-white text-lg font-bold">
        ${(total / 1000000).toFixed(0)}M
      </text>
      <text x={size/2} y={size/2 + 15} textAnchor="middle" className="fill-[#a0a0b0] text-xs">
        Total Value
      </text>
    </svg>
  );
};

// ============================================
// ANALYTICS PAGE COMPONENT
// ============================================

const AnalyticsPage = ({ darkMode }: { darkMode: boolean }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'1M' | '3M' | '6M' | '1Y' | 'ALL'>('6M');

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <div className="flex gap-2">
          {(['1M', '3M', '6M', '1Y', 'ALL'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                selectedPeriod === period
                  ? 'bg-blue-500 text-white'
                  : darkMode ? 'bg-[#1a1a24] text-[#a0a0b0] hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>IRR (Since Inception)</span>
          </div>
          <p className="text-3xl font-bold text-emerald-400">14.2%</p>
          <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mt-1`}>vs 12.5% benchmark</p>
        </div>

        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Cash-on-Cash Return</span>
          </div>
          <p className="text-3xl font-bold text-blue-400">8.4%</p>
          <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mt-1`}>+0.6% vs last year</p>
        </div>

        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Percent className="w-5 h-5 text-purple-400" />
            </div>
            <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Equity Multiple</span>
          </div>
          <p className="text-3xl font-bold text-purple-400">1.42x</p>
          <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mt-1`}>Target: 2.0x over 7 yrs</p>
        </div>

        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <DollarSign className="w-5 h-5 text-amber-400" />
            </div>
            <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Unrealized Gains</span>
          </div>
          <p className="text-3xl font-bold text-amber-400">$4.2M</p>
          <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mt-1`}>+8.4% appreciation</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* NOI Trend */}
        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold">Monthly NOI Trend</h3>
            <span className="text-sm text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" /> +7.1% YTD
            </span>
          </div>
          <SimpleBarChart data={monthlyNOI} color="#00d084" label="NOI" />
        </div>

        {/* Occupancy Trend */}
        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold">Occupancy Trend</h3>
            <span className="text-sm text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" /> +2.1% YTD
            </span>
          </div>
          <SimpleBarChart data={occupancyTrend} color="#4d9fff" label="Occupancy" />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Portfolio Composition */}
        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
          <h3 className="font-semibold mb-4">Portfolio Composition</h3>
          <DonutChart data={propertyTypeBreakdown} size={180} />
          <div className="mt-4 space-y-2">
            {propertyTypeBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-600'}`}>{item.type}</span>
                </div>
                <span className="text-sm font-medium">{((item.value / portfolioData.totalValue) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Property Performance */}
        <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5 lg:col-span-2`}>
          <h3 className="font-semibold mb-4">Property Performance Comparison</h3>
          <div className="space-y-4">
            {properties.map((prop) => {
              const capRate = (prop.noi / prop.value) * 100;
              return (
                <div key={prop.id} className="flex items-center gap-4">
                  <div className="w-32 truncate">
                    <p className="text-sm font-medium truncate">{prop.name}</p>
                    <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>{prop.type}</p>
                  </div>
                  <div className="flex-1">
                    <div className={`h-6 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-100'} rounded-full overflow-hidden flex`}>
                      <div 
                        className="h-full bg-emerald-500 flex items-center justify-end pr-2"
                        style={{ width: `${prop.occupancy}%` }}
                      >
                        <span className="text-xs text-white font-medium">{prop.occupancy}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-20 text-right">
                    <p className="text-sm font-medium">{capRate.toFixed(1)}%</p>
                    <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Cap Rate</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Market Comparison */}
      <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            Market Rate Comparison ($/SF/Month)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {marketComps.map((comp, idx) => (
            <div key={idx} className={`${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg p-4`}>
              <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mb-2`}>{comp.market}</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xl font-bold">${comp.ourRate.toFixed(2)}</p>
                  <p className={`text-xs ${darkMode ? 'text-[#606070]' : 'text-gray-400'}`}>Our Rate</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm ${comp.delta < 0 ? 'text-emerald-400' : comp.delta > 0 ? 'text-amber-400' : 'text-[#a0a0b0]'}`}>
                    {comp.delta > 0 ? '+' : ''}{comp.delta.toFixed(2)}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-[#606070]' : 'text-gray-400'}`}>vs ${comp.marketRate.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lease Rollover Schedule */}
      <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-purple-400" />
          Lease Rollover Schedule
        </h3>
        <div className="grid grid-cols-6 gap-2">
          {[2025, 2026, 2027, 2028, 2029, '2030+'].map((year, idx) => {
            const yearLeases = leases.filter(l => {
              const expiryYear = new Date(l.expiry).getFullYear();
              if (year === '2030+') return expiryYear >= 2030;
              return expiryYear === year;
            });
            const sqFt = yearLeases.reduce((sum, l) => sum + l.sqFt, 0);
            const pct = (sqFt / portfolioData.totalSqFt) * 100;
            
            return (
              <div key={idx} className="text-center">
                <div className={`${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-100'} rounded-lg p-3 mb-2`}>
                  <div 
                    className="mx-auto rounded transition-all"
                    style={{ 
                      width: '100%',
                      height: `${Math.max(20, pct * 2)}px`,
                      backgroundColor: idx < 2 ? '#ffb800' : '#4d9fff'
                    }}
                  />
                </div>
                <p className="text-sm font-medium">{year}</p>
                <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>{sqFt.toLocaleString()} SF</p>
                <p className={`text-xs ${idx < 2 ? 'text-amber-400' : 'text-blue-400'}`}>{pct.toFixed(0)}%</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================
// SETTINGS PAGE COMPONENT
// ============================================

const SettingsPage = ({ darkMode, setDarkMode, showToast }: { 
  darkMode: boolean; 
  setDarkMode: (v: boolean) => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}) => {
  const [activeSection, setActiveSection] = useState('profile');
  const [settings, setSettings] = useState({
    // Profile
    name: 'Andrew Morrison',
    email: 'andrew@vantage.com',
    phone: '+1 (415) 555-0123',
    company: 'Vantage Capital Partners',
    role: 'Managing Partner',
    
    // Notifications
    emailNotifs: true,
    pushNotifs: true,
    leaseAlerts: true,
    marketUpdates: false,
    weeklyDigest: true,
    
    // Integrations
    quickbooksConnected: true,
    appfolioConnected: false,
    yardiConnected: true,
    slackConnected: true,
    
    // Security
    twoFactor: true,
    sessionTimeout: '30',
    
    // Preferences
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY',
    timezone: 'America/Los_Angeles',
  });

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  const handleSave = () => {
    showToast('Settings saved successfully', 'success');
  };

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button onClick={onChange} className="focus:outline-none">
      {enabled ? (
        <ToggleRight className="w-10 h-6 text-blue-500" />
      ) : (
        <ToggleLeft className="w-10 h-6 text-[#a0a0b0]" />
      )}
    </button>
  );

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <div className={`w-64 ${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-4 h-fit sticky top-24`}>
        <h3 className="font-semibold mb-4">Settings</h3>
        <nav className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                activeSection === section.id
                  ? 'bg-blue-500/10 text-blue-400'
                  : darkMode ? 'text-[#a0a0b0] hover:text-white hover:bg-[#1a1a24]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <section.icon className="w-5 h-5" />
              <span className="text-sm">{section.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-6">
        {/* Profile Section */}
        {activeSection === 'profile' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-400" />
              Profile Information
            </h3>
            
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                AM
              </div>
              <div>
                <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors">
                  Upload Photo
                </button>
                <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mt-2`}>JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Full Name</label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                />
              </div>
              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                />
              </div>
              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Phone</label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                />
              </div>
              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Company</label>
                <input
                  type="text"
                  value={settings.company}
                  onChange={(e) => setSettings({ ...settings, company: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                />
              </div>
              <div className="md:col-span-2">
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Role</label>
                <select
                  value={settings.role}
                  onChange={(e) => setSettings({ ...settings, role: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                >
                  <option>Managing Partner</option>
                  <option>Asset Manager</option>
                  <option>Analyst</option>
                  <option>Administrator</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSave} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Notifications Section */}
        {activeSection === 'notifications' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-400" />
              Notification Preferences
            </h3>
            
            <div className="space-y-4">
              {[
                { key: 'emailNotifs', label: 'Email Notifications', desc: 'Receive notifications via email' },
                { key: 'pushNotifs', label: 'Push Notifications', desc: 'Receive push notifications on your devices' },
                { key: 'leaseAlerts', label: 'Lease Expiration Alerts', desc: 'Get notified 90, 60, and 30 days before lease expiry' },
                { key: 'marketUpdates', label: 'Market Updates', desc: 'Weekly market intelligence and trends' },
                { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Summary of portfolio performance every Monday' },
              ].map((item) => (
                <div key={item.key} className={`flex items-center justify-between p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>{item.desc}</p>
                  </div>
                  <Toggle 
                    enabled={settings[item.key as keyof typeof settings] as boolean} 
                    onChange={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSave} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Integrations Section */}
        {activeSection === 'integrations' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Link className="w-5 h-5 text-blue-400" />
              Connected Integrations
            </h3>
            
            <div className="space-y-4">
              {[
                { key: 'quickbooksConnected', name: 'QuickBooks', desc: 'Sync financial data', icon: '📊' },
                { key: 'appfolioConnected', name: 'AppFolio', desc: 'Property management sync', icon: '🏢' },
                { key: 'yardiConnected', name: 'Yardi Voyager', desc: 'Enterprise property data', icon: '📈' },
                { key: 'slackConnected', name: 'Slack', desc: 'Team notifications', icon: '💬' },
              ].map((item) => (
                <div key={item.key} className={`flex items-center justify-between p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>{item.desc}</p>
                    </div>
                  </div>
                  {settings[item.key as keyof typeof settings] ? (
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Connected
                      </span>
                      <button className="text-sm text-red-400 hover:text-red-300">Disconnect</button>
                    </div>
                  ) : (
                    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors">
                      Connect
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className={`mt-6 p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
              <h4 className="font-medium mb-2">API Access</h4>
              <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mb-3`}>Use our API to build custom integrations</p>
              <div className="flex gap-2">
                <code className={`flex-1 px-3 py-2 ${darkMode ? 'bg-[#0a0a0f]' : 'bg-white'} rounded text-sm font-mono`}>
                  vntg_sk_live_xxxxxxxxxxxxxxxxxxxx
                </code>
                <button className={`px-3 py-2 ${darkMode ? 'bg-[#0a0a0f] hover:bg-[#2a2a3a]' : 'bg-white hover:bg-gray-100'} rounded transition-colors`}>
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Security Section */}
        {activeSection === 'security' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-400" />
              Security Settings
            </h3>
            
            <div className="space-y-6">
              <div className={`flex items-center justify-between p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Add an extra layer of security</p>
                </div>
                <Toggle 
                  enabled={settings.twoFactor} 
                  onChange={() => setSettings({ ...settings, twoFactor: !settings.twoFactor })}
                />
              </div>

              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Session Timeout (minutes)</label>
                <select
                  value={settings.sessionTimeout}
                  onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                </select>
              </div>

              <div>
                <h4 className="font-medium mb-3">Change Password</h4>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Current password"
                    className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white placeholder-[#606070]' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'} border rounded-lg focus:outline-none focus:border-blue-400`}
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white placeholder-[#606070]' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'} border rounded-lg focus:outline-none focus:border-blue-400`}
                  />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white placeholder-[#606070]' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'} border rounded-lg focus:outline-none focus:border-blue-400`}
                  />
                </div>
              </div>

              <div className={`p-4 ${darkMode ? 'bg-red-500/10 border-red-500/30' : 'bg-red-50 border-red-200'} border rounded-lg`}>
                <h4 className="font-medium text-red-400 mb-2">Danger Zone</h4>
                <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} mb-3`}>Permanently delete your account and all data</p>
                <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors">
                  Delete Account
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSave} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Preferences Section */}
        {activeSection === 'preferences' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-400" />
              Display Preferences
            </h3>
            
            <div className="space-y-4">
              <div className={`flex items-center justify-between p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Use dark theme across the platform</p>
                  </div>
                </div>
                <Toggle enabled={darkMode} onChange={() => setDarkMode(!darkMode)} />
              </div>

              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD (C$)</option>
                </select>
              </div>

              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Date Format</label>
                <select
                  value={settings.dateFormat}
                  onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

              <div>
                <label className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'} block mb-1`}>Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className={`w-full px-4 py-2 ${darkMode ? 'bg-[#1a1a24] border-[#2a2a3a] text-white' : 'bg-gray-50 border-gray-200 text-gray-900'} border rounded-lg focus:outline-none focus:border-blue-400`}
                >
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/New_York">Eastern Time (ET)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={handleSave} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Billing Section */}
        {activeSection === 'billing' && (
          <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-400" />
              Billing & Subscription
            </h3>
            
            <div className={`p-4 ${darkMode ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-[#2a2a3a]' : 'bg-gradient-to-r from-blue-50 to-purple-50 border-gray-200'} border rounded-lg mb-6`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Current Plan</p>
                  <p className="text-xl font-bold">Enterprise</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">$499<span className={`text-sm font-normal ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>/month</span></p>
                  <p className="text-sm text-emerald-400">Active</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Plan Features</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Unlimited properties',
                  'AI document extraction',
                  'Investor portal',
                  'Custom reports',
                  'API access',
                  'Priority support',
                  'Market intelligence',
                  'Team collaboration',
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-600'}`}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`mt-6 p-4 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg`}>
              <h4 className="font-medium mb-3">Payment Method</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 ${darkMode ? 'bg-[#0a0a0f]' : 'bg-white'} rounded`}>
                    <CreditCard className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Expires 12/26</p>
                  </div>
                </div>
                <button className="text-sm text-blue-400 hover:text-blue-300">Update</button>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-3">Billing History</h4>
              <div className={`${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-50'} rounded-lg divide-y ${darkMode ? 'divide-[#2a2a3a]' : 'divide-gray-200'}`}>
                {[
                  { date: 'Mar 1, 2025', amount: '$499.00', status: 'Paid' },
                  { date: 'Feb 1, 2025', amount: '$499.00', status: 'Paid' },
                  { date: 'Jan 1, 2025', amount: '$499.00', status: 'Paid' },
                ].map((invoice, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3">
                    <span className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-600'}`}>{invoice.date}</span>
                    <span className="text-sm font-medium">{invoice.amount}</span>
                    <span className="text-sm text-emerald-400">{invoice.status}</span>
                    <button className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
                      <Download className="w-3 h-3" /> PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// REPORTS PAGE COMPONENT
// ============================================

const ReportsPage = ({ darkMode, showToast }: { darkMode: boolean; showToast: (message: string, type: 'success' | 'error' | 'info') => void }) => {
  const reports = [
    { id: 1, name: 'Q4 2024 Portfolio Summary', type: 'Quarterly', date: '2025-01-15', size: '2.4 MB' },
    { id: 2, name: 'Annual Performance Report 2024', type: 'Annual', date: '2025-01-31', size: '5.1 MB' },
    { id: 3, name: 'February 2025 Rent Roll', type: 'Monthly', date: '2025-03-01', size: '890 KB' },
    { id: 4, name: 'Investor Distribution Report Q1', type: 'Quarterly', date: '2025-03-05', size: '1.2 MB' },
    { id: 5, name: 'Market Analysis - Industrial', type: 'Research', date: '2025-02-20', size: '3.8 MB' },
    { id: 6, name: 'Property Valuations Update', type: 'Quarterly', date: '2025-02-15', size: '1.5 MB' },
  ];

  const [filter, setFilter] = useState<'all' | 'Monthly' | 'Quarterly' | 'Annual' | 'Research'>('all');

  const filteredReports = filter === 'all' ? reports : reports.filter(r => r.type === filter);

  const handleDownload = (name: string) => {
    showToast(`Downloading ${name}...`, 'info');
  };

  const handleGenerate = () => {
    showToast('Generating new report...', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Reports</h2>
        <button 
          onClick={handleGenerate}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'Monthly', 'Quarterly', 'Annual', 'Research'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors capitalize ${
              filter === type
                ? 'bg-blue-500 text-white'
                : darkMode ? 'bg-[#1a1a24] text-[#a0a0b0] hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Report Templates */}
      <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg p-5`}>
        <h3 className="font-semibold mb-4">Quick Generate</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Monthly Rent Roll', icon: FileText, color: 'blue' },
            { name: 'NOI Summary', icon: DollarSign, color: 'emerald' },
            { name: 'Investor Statement', icon: Users, color: 'purple' },
          ].map((template, idx) => (
            <button
              key={idx}
              onClick={handleGenerate}
              className={`p-4 ${darkMode ? 'bg-[#1a1a24] hover:bg-[#1f1f2a]' : 'bg-gray-50 hover:bg-gray-100'} rounded-lg transition-colors text-left flex items-center gap-3`}
            >
              <div className={`p-2 bg-${template.color}-500/10 rounded-lg`}>
                <template.icon className={`w-5 h-5 text-${template.color}-400`} />
              </div>
              <span className="font-medium">{template.name}</span>
              <ChevronRight className={`w-4 h-4 ml-auto ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-400'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className={`${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg`}>
        <div className={`p-4 border-b ${darkMode ? 'border-[#2a2a3a]' : 'border-gray-200'}`}>
          <h3 className="font-semibold">Recent Reports</h3>
        </div>
        <div className={`divide-y ${darkMode ? 'divide-[#1a1a24]' : 'divide-gray-100'}`}>
          {filteredReports.map((report) => (
            <div key={report.id} className={`p-4 flex items-center justify-between ${darkMode ? 'hover:bg-[#1a1a24]' : 'hover:bg-gray-50'} transition-colors`}>
              <div className="flex items-center gap-4">
                <div className={`p-2 ${darkMode ? 'bg-[#1a1a24]' : 'bg-gray-100'} rounded-lg`}>
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-medium">{report.name}</p>
                  <p className={`text-sm ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>
                    {report.type} • {new Date(report.date).toLocaleDateString()} • {report.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleDownload(report.name)}
                  className={`p-2 ${darkMode ? 'hover:bg-[#2a2a3a]' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
                >
                  <Download className="w-4 h-4 text-blue-400" />
                </button>
                <button className={`p-2 ${darkMode ? 'hover:bg-[#2a2a3a]' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
                  <ExternalLink className="w-4 h-4 text-[#a0a0b0]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// OTHER COMPONENTS (MetricCard, RefiRiskGauge, etc.)
// ============================================

const MetricCard = ({ 
  title, 
  value, 
  subValue, 
  icon: Icon, 
  trend, 
  trendValue,
  accentColor = 'blue',
  onClick
}: {
  title: string;
  value: string;
  subValue?: string;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  trendValue?: string;
  accentColor?: 'blue' | 'green' | 'yellow' | 'red';
  onClick?: () => void;
}) => {
  const colorMap = {
    blue: 'text-blue-400',
    green: 'text-emerald-400',
    yellow: 'text-amber-400',
    red: 'text-red-400'
  };

  return (
    <div 
      className={`bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5 hover:border-[#3a3a4a] transition-colors ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-[#a0a0b0] text-sm font-medium">{title}</span>
        <Icon className={`w-5 h-5 ${colorMap[accentColor]}`} />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-white">{value}</span>
        {subValue && <span className="text-sm text-[#a0a0b0]">{subValue}</span>}
      </div>
      {trend && trendValue && (
        <div className={`flex items-center gap-1 mt-2 text-sm ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span>{trendValue}</span>
        </div>
      )}
    </div>
  );
};

const RefiRiskGauge = ({ 
  loanMaturity, 
  currentRate, 
  marketRate,
  onViewDetails
}: { 
  loanMaturity: string; 
  currentRate: number; 
  marketRate: number;
  onViewDetails: () => void;
}) => {
  const maturityDate = new Date(loanMaturity);
  const today = new Date();
  const monthsToMaturity = Math.max(0, (maturityDate.getFullYear() - today.getFullYear()) * 12 + (maturityDate.getMonth() - today.getMonth()));
  
  const rateDelta = marketRate - currentRate;
  const rateRisk = Math.min(100, (rateDelta / currentRate) * 100);
  const timeRisk = Math.max(0, 100 - (monthsToMaturity / 60) * 100);
  const compositeRisk = (rateRisk * 0.6 + timeRisk * 0.4);
  
  const getRiskLevel = () => {
    if (compositeRisk < 30) return { label: 'Low Risk', color: 'emerald' };
    if (compositeRisk < 60) return { label: 'Moderate Risk', color: 'amber' };
    return { label: 'High Risk', color: 'red' };
  };
  
  const risk = getRiskLevel();
  
  const colorMap: Record<string, string> = {
    emerald: '#00d084',
    amber: '#ffb800',
    red: '#ff4d4d'
  };

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold">Refi-Risk Score</h3>
        <AlertTriangle className="w-5 h-5" style={{ color: colorMap[risk.color] }} />
      </div>
      
      <div className="relative h-4 bg-[#1a1a24] rounded-full overflow-hidden mb-4">
        <div 
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ 
            width: `${compositeRisk}%`,
            background: `linear-gradient(to right, #00d084, #ffb800, #ff4d4d)`
          }}
        />
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border-2 transition-all duration-500"
          style={{ 
            left: `calc(${compositeRisk}% - 6px)`,
            borderColor: colorMap[risk.color]
          }}
        />
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <span className="text-2xl font-bold" style={{ color: colorMap[risk.color] }}>
          {compositeRisk.toFixed(0)}
        </span>
        <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ 
          backgroundColor: `${colorMap[risk.color]}20`,
          color: colorMap[risk.color]
        }}>
          {risk.label}
        </span>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[#a0a0b0]">Maturity</span>
          <span className="text-white">{monthsToMaturity} months</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#a0a0b0]">Current Rate</span>
          <span className="text-white">{currentRate}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#a0a0b0]">Market Rate</span>
          <span className="text-red-400">{marketRate}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#a0a0b0]">Rate Delta</span>
          <span className="text-red-400">+{rateDelta.toFixed(2)}%</span>
        </div>
      </div>

      <button 
        onClick={onViewDetails}
        className="w-full mt-4 py-2 bg-[#1a1a24] hover:bg-[#2a2a3a] text-white text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <TrendingUp className="w-4 h-4" />
        View Refinancing Options
      </button>
    </div>
  );
};

const DocumentUpload = ({ onUploadComplete }: { onUploadComplete: (data: object) => void }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; status: string; extractedData?: object }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const simulateExtraction = (fileName: string) => {
    setTimeout(() => {
      const mockExtractedData = {
        documentType: fileName.toLowerCase().includes('t-12') || fileName.toLowerCase().includes('t12') ? 'T-12 Statement' : 'Rent Roll',
        extractedTenants: Math.floor(Math.random() * 10) + 8,
        totalSqFt: Math.floor(Math.random() * 50000) + 50000,
        grossPotentialRent: `$${(Math.random() * 1000000 + 1500000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
        vacancyLoss: `$${(Math.random() * 100000 + 50000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
        effectiveGrossIncome: `$${(Math.random() * 1000000 + 1400000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`,
        confidence: `${(Math.random() * 5 + 92).toFixed(1)}%`
      };
      
      setUploadedFiles(prev => prev.map(f => 
        f.name === fileName 
          ? { ...f, status: 'extracted', extractedData: mockExtractedData }
          : f
      ));
      onUploadComplete(mockExtractedData);
    }, 2500);
  };

  const processFiles = (files: FileList | File[]) => {
    Array.from(files).forEach(file => {
      const newFile = { name: file.name, status: 'processing' };
      setUploadedFiles(prev => [...prev, newFile]);
      simulateExtraction(file.name);
    });
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(prev => prev.filter(f => f.name !== fileName));
  };

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-400" />
          Document Intelligence
        </h3>
        <span className="text-xs text-[#a0a0b0] bg-[#1a1a24] px-2 py-1 rounded">AI-Powered</span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.xlsx,.xls,.csv"
        multiple
        onChange={handleFileSelect}
      />

      <div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
          isDragging 
            ? 'border-blue-400 bg-blue-400/10' 
            : 'border-[#2a2a3a] hover:border-[#3a3a4a]'
        }`}
      >
        <Upload className={`w-10 h-10 mx-auto mb-3 ${isDragging ? 'text-blue-400' : 'text-[#a0a0b0]'}`} />
        <p className="text-white font-medium mb-1">Drop Rent Roll or T-12</p>
        <p className="text-sm text-[#a0a0b0]">PDF, Excel, or CSV files</p>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          {uploadedFiles.map((file, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-[#1a1a24] rounded-lg p-3">
              <FileText className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm truncate">{file.name}</p>
                {file.status === 'processing' && (
                  <p className="text-xs text-amber-400 flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Extracting with AI...
                  </p>
                )}
                {file.status === 'extracted' && file.extractedData && (
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Extracted {(file.extractedData as { extractedTenants: number }).extractedTenants} tenants • {(file.extractedData as { confidence: string }).confidence} confidence
                  </p>
                )}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); removeFile(file.name); }}
                className="text-[#a0a0b0] hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 p-3 bg-[#1a1a24] rounded-lg">
        <p className="text-xs text-[#a0a0b0] flex items-center gap-2">
          <Info className="w-4 h-4" />
          AI extracts tenant data, lease terms, and financial metrics automatically
        </p>
      </div>
    </div>
  );
};

const InvestorPortal = ({ onViewDetails }: { onViewDetails: (investor: typeof investors[0]) => void }) => {
  const [selectedInvestor, setSelectedInvestor] = useState(investors[0]);
  const [showDistributions, setShowDistributions] = useState(false);

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
          Investor Portal
        </h3>
        <select 
          className="bg-[#1a1a24] border border-[#2a2a3a] rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-400"
          value={selectedInvestor.name}
          onChange={(e) => {
            const inv = investors.find(i => i.name === e.target.value);
            if (inv) setSelectedInvestor(inv);
          }}
        >
          {investors.map(inv => (
            <option key={inv.name} value={inv.name}>{inv.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-[#1a1a24] rounded-lg p-4">
          <p className="text-[#a0a0b0] text-xs mb-1">Total Equity</p>
          <p className="text-xl font-bold text-white">${(selectedInvestor.equity / 1000000).toFixed(2)}M</p>
          <p className="text-xs text-emerald-400">{selectedInvestor.ownership}% ownership</p>
        </div>
        <div 
          className="bg-[#1a1a24] rounded-lg p-4 cursor-pointer hover:bg-[#1f1f2a] transition-colors"
          onClick={() => setShowDistributions(!showDistributions)}
        >
          <p className="text-[#a0a0b0] text-xs mb-1 flex items-center gap-1">
            YTD Distributions
            {showDistributions ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </p>
          <p className="text-xl font-bold text-emerald-400">${(selectedInvestor.distributions / 1000).toFixed(0)}K</p>
          <p className="text-xs text-[#a0a0b0]">{selectedInvestor.ytdReturn}% yield</p>
        </div>
      </div>

      {showDistributions && (
        <div className="mb-4 bg-[#1a1a24] rounded-lg p-3 space-y-2">
          <p className="text-xs text-[#a0a0b0] font-medium mb-2">Distribution History</p>
          {distributionHistory.slice(0, 4).map((dist, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span className="text-[#a0a0b0]">{new Date(dist.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              <span className="text-white">${(dist.amount).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <div className="bg-[#1a1a24] rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[#a0a0b0] text-sm">Transparency Rating</p>
          <span className={`${selectedInvestor.transparencyScore >= 95 ? 'text-emerald-400' : selectedInvestor.transparencyScore >= 85 ? 'text-amber-400' : 'text-red-400'}`}>
            {selectedInvestor.transparencyScore}/100
          </span>
        </div>
        <div className="h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all"
            style={{ 
              width: `${selectedInvestor.transparencyScore}%`,
              backgroundColor: selectedInvestor.transparencyScore >= 95 ? '#00d084' : 
                              selectedInvestor.transparencyScore >= 85 ? '#ffb800' : '#ff4d4d'
            }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-[#a0a0b0]">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Audited Financials
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Monthly Reports
          </span>
        </div>
      </div>

      <button 
        onClick={() => onViewDetails(selectedInvestor)}
        className="w-full mt-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <Eye className="w-4 h-4" />
        View Full Portfolio
      </button>
    </div>
  );
};

const AINarrative = ({ onViewSources }: { onViewSources: () => void }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  const narrative = `**Monthly Portfolio Update — March 2025**

📊 **Financial Performance**
Portfolio NOI increased 3.2% MoM to $3.85M, driven by new lease at Tech Campus East (+$12K/mo). Cap rate compression in industrial assets offset by rising office vacancy concerns.

⚠️ **Key Variances**
- Riverside Commons maintenance exceeded budget by $18K (HVAC replacement)
- Industrial Park 7 operating costs down 8% vs. forecast
- Downtown Mixed-Use CAM reconciliation pending Q1 true-up

🔧 **Maintenance Trends**
24 work orders completed (avg resolution: 2.1 days). Preventive maintenance compliance at 94%. Flagged: Meridian Tower elevator modernization recommended for FY26 CapEx.

📈 **Market Intel**
Industrial demand remains robust (+12% YoY rental growth). Office sublease inventory increasing in CBD. Retail traffic recovering to 89% of pre-pandemic levels.`;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(narrative.replace(/\*\*/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          AI-Generated Monthly Update
        </h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleRefresh}
            className="p-1.5 hover:bg-[#1a1a24] rounded transition-colors"
            title="Regenerate"
          >
            <RefreshCw className={`w-4 h-4 text-[#a0a0b0] ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={handleCopy}
            className="p-1.5 hover:bg-[#1a1a24] rounded transition-colors"
            title="Copy"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#a0a0b0]" />}
          </button>
          <span className="text-xs text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded flex items-center gap-1">
            <Zap className="w-3 h-3" /> Auto-Generated
          </span>
        </div>
      </div>

      <div className={`prose prose-invert prose-sm max-w-none ${isRefreshing ? 'opacity-50' : ''}`}>
        {narrative.split('\n').map((line, idx) => {
          if (line.startsWith('**') && line.endsWith('**')) {
            return <h4 key={idx} className="text-white font-semibold mt-4 mb-2">{line.replace(/\*\*/g, '')}</h4>;
          }
          if (line.startsWith('📊') || line.startsWith('⚠️') || line.startsWith('🔧') || line.startsWith('📈')) {
            return <h4 key={idx} className="text-white font-semibold mt-4 mb-2">{line.replace(/\*\*/g, '')}</h4>;
          }
          if (line.startsWith('-')) {
            return <p key={idx} className="text-[#a0a0b0] text-sm ml-4 my-1">{line}</p>;
          }
          if (line.trim() === '') return null;
          return <p key={idx} className="text-[#a0a0b0] text-sm my-1">{line}</p>;
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#2a2a3a] flex items-center justify-between">
        <span className="text-xs text-[#a0a0b0]">Generated from 847 data points • Mar 10, 2025</span>
        <button 
          onClick={onViewSources}
          className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          <Eye className="w-3 h-3" /> View Sources
        </button>
      </div>
    </div>
  );
};

const PropertiesTable = ({ onViewAll, onSelectProperty }: { onViewAll: () => void; onSelectProperty: (prop: typeof properties[0]) => void }) => {
  const [sortField, setSortField] = useState<'name' | 'noi' | 'occupancy' | 'value'>('value');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sortedProperties = [...properties].sort((a, b) => {
    const mult = sortDir === 'asc' ? 1 : -1;
    return (a[sortField] > b[sortField] ? 1 : -1) * mult;
  });

  const handleSort = (field: typeof sortField) => {
    if (field === sortField) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ field }: { field: typeof sortField }) => {
    if (sortField !== field) return null;
    return sortDir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />;
  };

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Building2 className="w-5 h-5 text-amber-400" />
          Property Overview
        </h3>
        <button 
          onClick={onViewAll}
          className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          View All <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[#a0a0b0] border-b border-[#2a2a3a]">
              <th 
                className="text-left py-3 font-medium cursor-pointer hover:text-white"
                onClick={() => handleSort('name')}
              >
                <span className="flex items-center gap-1">Property <SortIcon field="name" /></span>
              </th>
              <th className="text-left py-3 font-medium">Type</th>
              <th className="text-right py-3 font-medium">Sq Ft</th>
              <th 
                className="text-right py-3 font-medium cursor-pointer hover:text-white"
                onClick={() => handleSort('occupancy')}
              >
                <span className="flex items-center justify-end gap-1">Occ % <SortIcon field="occupancy" /></span>
              </th>
              <th 
                className="text-right py-3 font-medium cursor-pointer hover:text-white"
                onClick={() => handleSort('noi')}
              >
                <span className="flex items-center justify-end gap-1">NOI <SortIcon field="noi" /></span>
              </th>
              <th 
                className="text-right py-3 font-medium cursor-pointer hover:text-white"
                onClick={() => handleSort('value')}
              >
                <span className="flex items-center justify-end gap-1">Value <SortIcon field="value" /></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedProperties.map((prop) => (
              <tr 
                key={prop.id} 
                className="border-b border-[#1a1a24] hover:bg-[#1a1a24] transition-colors cursor-pointer"
                onClick={() => onSelectProperty(prop)}
              >
                <td className="py-3 text-white font-medium">{prop.name}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    prop.type === 'Office' ? 'bg-blue-400/10 text-blue-400' :
                    prop.type === 'Industrial' ? 'bg-emerald-400/10 text-emerald-400' :
                    prop.type === 'Retail' ? 'bg-purple-400/10 text-purple-400' :
                    'bg-amber-400/10 text-amber-400'
                  }`}>
                    {prop.type}
                  </span>
                </td>
                <td className="py-3 text-right text-[#a0a0b0]">{prop.sqFt.toLocaleString()}</td>
                <td className="py-3 text-right">
                  <span className={prop.occupancy >= 95 ? 'text-emerald-400' : prop.occupancy >= 85 ? 'text-amber-400' : 'text-red-400'}>
                    {prop.occupancy}%
                  </span>
                </td>
                <td className="py-3 text-right text-white">${(prop.noi / 1000).toFixed(0)}K</td>
                <td className="py-3 text-right text-white">${(prop.value / 1000000).toFixed(1)}M</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const LeaseExpirations = ({ onViewLease }: { onViewLease: (lease: typeof leases[0]) => void }) => {
  const [filter, setFilter] = useState<'all' | 'expiring'>('all');
  
  const filteredLeases = filter === 'all' ? leases : leases.filter(l => l.status === 'expiring');

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5 text-rose-400" />
          Lease Expirations
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-2 py-1 text-xs rounded ${filter === 'all' ? 'bg-blue-500/20 text-blue-400' : 'text-[#a0a0b0] hover:text-white'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('expiring')}
            className={`px-2 py-1 text-xs rounded flex items-center gap-1 ${filter === 'expiring' ? 'bg-amber-500/20 text-amber-400' : 'text-[#a0a0b0] hover:text-white'}`}
          >
            <AlertTriangle className="w-3 h-3" />
            Expiring
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-[320px] overflow-y-auto">
        {filteredLeases.map((lease) => (
          <div 
            key={lease.id} 
            className="flex items-center gap-3 p-3 bg-[#1a1a24] rounded-lg hover:bg-[#1f1f2a] transition-colors cursor-pointer"
            onClick={() => onViewLease(lease)}
          >
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
              lease.status === 'expiring' ? 'bg-amber-400' : 'bg-emerald-400'
            }`} />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{lease.tenant}</p>
              <p className="text-xs text-[#a0a0b0]">{lease.property} • {lease.sqFt.toLocaleString()} SF</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-white text-sm">${(lease.monthlyRent / 1000).toFixed(1)}K/mo</p>
              <p className={`text-xs ${lease.status === 'expiring' ? 'text-amber-400' : 'text-[#a0a0b0]'}`}>
                {new Date(lease.expiry).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 bg-[#1a1a24] hover:bg-[#2a2a3a] text-white text-sm rounded-lg transition-colors flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" />
        Add New Lease
      </button>
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================

function App() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'analytics' | 'reports'>('portfolio');
  const [darkMode, setDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettingsPage, setShowSettingsPage] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  
  // Modals
  const [propertyModal, setPropertyModal] = useState<typeof properties[0] | null>(null);
  const [leaseModal, setLeaseModal] = useState<typeof leases[0] | null>(null);
  const [investorModal, setInvestorModal] = useState<typeof investors[0] | null>(null);
  const [sourcesModal, setSourcesModal] = useState(false);
  const [refiModal, setRefiModal] = useState(false);
  const [allPropertiesModal, setAllPropertiesModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleExport = () => {
    const data = {
      portfolio: portfolioData,
      properties,
      leases,
      investors,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vantage-portfolio-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portfolio data exported successfully', 'success');
  };

  const notifications = [
    { id: 1, title: 'Lease Expiring Soon', message: 'RetailCo Brands lease expires in 90 days', time: '2h ago', type: 'warning' },
    { id: 2, title: 'Document Processed', message: 'Q4 Rent Roll extraction complete', time: '5h ago', type: 'success' },
    { id: 3, title: 'Market Alert', message: 'Industrial cap rates compressed 15bps', time: '1d ago', type: 'info' },
  ];

  // Render main content based on active tab
  const renderContent = () => {
    if (showSettingsPage) {
      return <SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} showToast={showToast} />;
    }

    switch (activeTab) {
      case 'analytics':
        return <AnalyticsPage darkMode={darkMode} />;
      case 'reports':
        return <ReportsPage darkMode={darkMode} showToast={showToast} />;
      default:
        return (
          <>
            {/* Portfolio Summary Banner */}
            <div className={`bg-gradient-to-r ${darkMode ? 'from-blue-500/10 via-purple-500/10 to-pink-500/10 border-[#2a2a3a]' : 'from-blue-50 via-purple-50 to-pink-50 border-gray-200'} border rounded-xl p-6 mb-8`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Total Portfolio Value</p>
                  <h2 className="text-4xl font-bold">${(portfolioData.totalValue / 1000000).toFixed(0)}M</h2>
                  <p className="text-emerald-400 text-sm mt-1 flex items-center gap-1">
                    <ArrowUpRight className="w-4 h-4" />
                    +4.2% YTD
                  </p>
                </div>
                <div className="flex gap-8">
                  <div className="text-right">
                    <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Properties</p>
                    <p className="text-2xl font-bold">{portfolioData.properties}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Total Sq Ft</p>
                    <p className="text-2xl font-bold">{(portfolioData.totalSqFt / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Occupancy</p>
                    <p className="text-2xl font-bold text-emerald-400">{portfolioData.occupancy}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Executive Dashboard Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <MetricCard
                title="Portfolio NOI"
                value={`$${(portfolioData.totalNOI / 1000000).toFixed(2)}M`}
                subValue="annually"
                icon={DollarSign}
                trend="up"
                trendValue="+3.2% MoM"
                accentColor="green"
              />
              <MetricCard
                title="Cap Rate"
                value={`${portfolioData.capRate}%`}
                icon={PieChart}
                trend="down"
                trendValue="-15 bps"
                accentColor="blue"
              />
              <MetricCard
                title="WALT"
                value={`${portfolioData.walt} yrs`}
                subValue="weighted avg"
                icon={Clock}
                accentColor="yellow"
              />
              <MetricCard
                title="Loan Balance"
                value={`$${(portfolioData.loanBalance / 1000000).toFixed(1)}M`}
                subValue="65% LTV"
                icon={Shield}
                accentColor="red"
                onClick={() => setRefiModal(true)}
              />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                <PropertiesTable 
                  onViewAll={() => setAllPropertiesModal(true)} 
                  onSelectProperty={(prop) => setPropertyModal(prop)}
                />
                <AINarrative onViewSources={() => setSourcesModal(true)} />
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <RefiRiskGauge
                  loanMaturity={portfolioData.loanMaturity}
                  currentRate={portfolioData.currentRate}
                  marketRate={portfolioData.marketRate}
                  onViewDetails={() => setRefiModal(true)}
                />
                <DocumentUpload onUploadComplete={(data) => showToast(`Extracted ${(data as { extractedTenants: number }).extractedTenants} tenants successfully`, 'success')} />
                <InvestorPortal onViewDetails={(inv) => setInvestorModal(inv)} />
                <LeaseExpirations onViewLease={(lease) => setLeaseModal(lease)} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#0a0a0f] text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`border-b ${darkMode ? 'border-[#2a2a3a] bg-[#0a0a0f]/80' : 'border-gray-200 bg-white/80'} backdrop-blur-sm sticky top-0 z-40`}>
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setShowSettingsPage(false); setActiveTab('portfolio'); }}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Vantage</h1>
              <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Asset Intelligence Platform</p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md mx-8">
            <div className={`relative ${darkMode ? 'bg-[#12121a]' : 'bg-gray-100'} rounded-lg`}>
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search properties, tenants, documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 ${darkMode ? 'bg-transparent text-white placeholder-[#a0a0b0]' : 'bg-transparent text-gray-900 placeholder-gray-400'} text-sm focus:outline-none`}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(['portfolio', 'analytics', 'reports'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setShowSettingsPage(false); }}
                className={`px-4 py-2 text-sm capitalize transition-colors ${
                  activeTab === tab && !showSettingsPage
                    ? 'text-blue-400' 
                    : darkMode ? 'text-[#a0a0b0] hover:text-white' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
            <div className={`w-px h-6 ${darkMode ? 'bg-[#2a2a3a]' : 'bg-gray-200'}`} />
            
            {/* Dark mode toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-[#1a1a24]' : 'hover:bg-gray-100'}`}
            >
              {darkMode ? <Sun className="w-5 h-5 text-[#a0a0b0]" /> : <Moon className="w-5 h-5 text-gray-500" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-lg transition-colors relative ${darkMode ? 'hover:bg-[#1a1a24]' : 'hover:bg-gray-100'}`}
              >
                <Bell className={`w-5 h-5 ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              
              {showNotifications && (
                <div className={`absolute right-0 mt-2 w-80 ${darkMode ? 'bg-[#12121a] border-[#2a2a3a]' : 'bg-white border-gray-200'} border rounded-lg shadow-xl z-50`}>
                  <div className={`p-3 border-b ${darkMode ? 'border-[#2a2a3a]' : 'border-gray-200'}`}>
                    <h3 className="font-semibold">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map(notif => (
                      <div key={notif.id} className={`p-3 ${darkMode ? 'hover:bg-[#1a1a24]' : 'hover:bg-gray-50'} cursor-pointer border-b ${darkMode ? 'border-[#1a1a24]' : 'border-gray-100'}`}>
                        <p className="text-sm font-medium">{notif.title}</p>
                        <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>{notif.message}</p>
                        <p className={`text-xs ${darkMode ? 'text-[#606070]' : 'text-gray-400'} mt-1`}>{notif.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <button 
              onClick={() => setShowSettingsPage(!showSettingsPage)}
              className={`p-2 rounded-lg transition-colors ${showSettingsPage ? 'bg-blue-500/20 text-blue-400' : darkMode ? 'hover:bg-[#1a1a24] text-[#a0a0b0]' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <Settings className="w-5 h-5" />
            </button>

            <button 
              onClick={handleExport}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className={`border-t ${darkMode ? 'border-[#2a2a3a]' : 'border-gray-200'} mt-12`}>
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>© 2025 Vantage Asset Intelligence. All rights reserved.</p>
          <p className={`text-xs ${darkMode ? 'text-[#a0a0b0]' : 'text-gray-500'}`}>Last synced: {new Date().toLocaleString()}</p>
        </div>
      </footer>

      {/* MODALS */}
      
      {/* Property Detail Modal */}
      <Modal 
        isOpen={!!propertyModal} 
        onClose={() => setPropertyModal(null)} 
        title={propertyModal?.name || 'Property Details'}
        size="lg"
      >
        {propertyModal && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Type</p>
                <p className="text-white font-semibold">{propertyModal.type}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Square Feet</p>
                <p className="text-white font-semibold">{propertyModal.sqFt.toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Occupancy</p>
                <p className={`font-semibold ${propertyModal.occupancy >= 95 ? 'text-emerald-400' : propertyModal.occupancy >= 85 ? 'text-amber-400' : 'text-red-400'}`}>{propertyModal.occupancy}%</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Built</p>
                <p className="text-white font-semibold">{propertyModal.built}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Annual NOI</p>
                <p className="text-2xl font-bold text-emerald-400">${(propertyModal.noi).toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Current Value</p>
                <p className="text-2xl font-bold text-white">${(propertyModal.value / 1000000).toFixed(2)}M</p>
              </div>
            </div>

            <div className="bg-[#1a1a24] rounded-lg p-4">
              <p className="text-[#a0a0b0] text-xs mb-1">Address</p>
              <p className="text-white">{propertyModal.address}</p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2">
                <Edit3 className="w-4 h-4" /> Edit Property
              </button>
              <button className="flex-1 py-2 bg-[#1a1a24] hover:bg-[#2a2a3a] text-white rounded-lg transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> View Documents
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Lease Detail Modal */}
      <Modal 
        isOpen={!!leaseModal} 
        onClose={() => setLeaseModal(null)} 
        title={`Lease: ${leaseModal?.tenant || ''}`}
        size="md"
      >
        {leaseModal && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Property</p>
                <p className="text-white font-semibold">{leaseModal.property}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Square Feet</p>
                <p className="text-white font-semibold">{leaseModal.sqFt.toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Monthly Rent</p>
                <p className="text-emerald-400 font-semibold">${leaseModal.monthlyRent.toLocaleString()}</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Expiration</p>
                <p className={`font-semibold ${leaseModal.status === 'expiring' ? 'text-amber-400' : 'text-white'}`}>
                  {new Date(leaseModal.expiry).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="bg-[#1a1a24] rounded-lg p-4">
              <p className="text-[#a0a0b0] text-xs mb-2">Contact</p>
              <p className="text-white font-semibold">{leaseModal.contact}</p>
              <p className="text-blue-400 text-sm">{leaseModal.email}</p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors">
                Initiate Renewal
              </button>
              <button className="flex-1 py-2 bg-[#1a1a24] hover:bg-[#2a2a3a] text-white rounded-lg transition-colors">
                Send Notice
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Investor Detail Modal */}
      <Modal 
        isOpen={!!investorModal} 
        onClose={() => setInvestorModal(null)} 
        title={`Investor: ${investorModal?.name || ''}`}
        size="lg"
      >
        {investorModal && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Total Equity</p>
                <p className="text-2xl font-bold text-white">${(investorModal.equity / 1000000).toFixed(2)}M</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">Ownership</p>
                <p className="text-2xl font-bold text-blue-400">{investorModal.ownership}%</p>
              </div>
              <div className="bg-[#1a1a24] rounded-lg p-4">
                <p className="text-[#a0a0b0] text-xs mb-1">YTD Return</p>
                <p className="text-2xl font-bold text-emerald-400">{investorModal.ytdReturn}%</p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3">Distribution History</h4>
              <div className="bg-[#1a1a24] rounded-lg divide-y divide-[#2a2a3a]">
                {distributionHistory.map((dist, idx) => (
                  <div key={idx} className="flex justify-between p-3">
                    <span className="text-[#a0a0b0]">{new Date(dist.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    <span className="text-white font-medium">${dist.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Download K-1
            </button>
          </div>
        )}
      </Modal>

      {/* AI Sources Modal */}
      <Modal 
        isOpen={sourcesModal} 
        onClose={() => setSourcesModal(false)} 
        title="AI Analysis Sources"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-[#a0a0b0] text-sm">The AI narrative was generated from the following data sources:</p>
          
          <div className="grid grid-cols-2 gap-4">
            {aiSources.map((source, idx) => (
              <div key={idx} className="bg-[#1a1a24] rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-white font-semibold">{source.type}</h4>
                  <span className="text-xs text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">{source.count} items</span>
                </div>
                <ul className="space-y-1">
                  {source.items.map((item, i) => (
                    <li key={i} className="text-sm text-[#a0a0b0] flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-[#1a1a24] rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">Total Data Points Analyzed</p>
              <p className="text-[#a0a0b0] text-sm">Across all source categories</p>
            </div>
            <p className="text-3xl font-bold text-cyan-400">847</p>
          </div>
        </div>
      </Modal>

      {/* Refinancing Modal */}
      <Modal 
        isOpen={refiModal} 
        onClose={() => setRefiModal(false)} 
        title="Refinancing Analysis"
        size="lg"
      >
        <div className="space-y-6">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5" />
              <div>
                <h4 className="text-amber-400 font-semibold">Refinancing Recommended</h4>
                <p className="text-[#a0a0b0] text-sm mt-1">Current loan matures in 24 months with a rate delta of +1.85%. Consider refinancing options to lock in favorable terms.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1a1a24] rounded-lg p-4">
              <p className="text-[#a0a0b0] text-xs mb-1">Current Loan Balance</p>
              <p className="text-2xl font-bold text-white">${(portfolioData.loanBalance / 1000000).toFixed(1)}M</p>
            </div>
            <div className="bg-[#1a1a24] rounded-lg p-4">
              <p className="text-[#a0a0b0] text-xs mb-1">Estimated Refi Cost</p>
              <p className="text-2xl font-bold text-amber-400">$162K</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Refinancing Options</h4>
            <div className="space-y-3">
              {[
                { lender: 'JPMorgan Chase', rate: '6.25%', term: '10 yr', amount: '$34M', type: 'Fixed' },
                { lender: 'Wells Fargo', rate: '6.10%', term: '7 yr', amount: '$32M', type: 'Fixed' },
                { lender: 'CMBS Pool', rate: '5.95%', term: '10 yr', amount: '$35M', type: 'Fixed' },
              ].map((option, idx) => (
                <div key={idx} className="bg-[#1a1a24] rounded-lg p-4 flex items-center justify-between hover:bg-[#1f1f2a] cursor-pointer transition-colors">
                  <div>
                    <p className="text-white font-semibold">{option.lender}</p>
                    <p className="text-[#a0a0b0] text-sm">{option.term} {option.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-semibold">{option.rate}</p>
                    <p className="text-[#a0a0b0] text-sm">{option.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-semibold">
            Request Detailed Quotes
          </button>
        </div>
      </Modal>

      {/* All Properties Modal */}
      <Modal 
        isOpen={allPropertiesModal} 
        onClose={() => setAllPropertiesModal(false)} 
        title="All Properties"
        size="xl"
      >
        <div className="space-y-4">
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a0a0b0]" />
              <input
                type="text"
                placeholder="Search properties..."
                className="w-full pl-10 pr-4 py-2 bg-[#1a1a24] text-white placeholder-[#a0a0b0] text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
            <button className="px-4 py-2 bg-[#1a1a24] hover:bg-[#2a2a3a] text-white rounded-lg transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Property
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {properties.map(prop => (
              <div 
                key={prop.id} 
                className="bg-[#1a1a24] rounded-lg p-4 hover:bg-[#1f1f2a] cursor-pointer transition-colors"
                onClick={() => { setAllPropertiesModal(false); setPropertyModal(prop); }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-white font-semibold">{prop.name}</h4>
                    <p className="text-[#a0a0b0] text-sm">{prop.address}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    prop.type === 'Office' ? 'bg-blue-400/10 text-blue-400' :
                    prop.type === 'Industrial' ? 'bg-emerald-400/10 text-emerald-400' :
                    prop.type === 'Retail' ? 'bg-purple-400/10 text-purple-400' :
                    'bg-amber-400/10 text-amber-400'
                  }`}>
                    {prop.type}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-[#a0a0b0] text-xs">Value</p>
                    <p className="text-white font-medium">${(prop.value / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-[#a0a0b0] text-xs">NOI</p>
                    <p className="text-emerald-400 font-medium">${(prop.noi / 1000).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-[#a0a0b0] text-xs">Occupancy</p>
                    <p className={`font-medium ${prop.occupancy >= 95 ? 'text-emerald-400' : prop.occupancy >= 85 ? 'text-amber-400' : 'text-red-400'}`}>{prop.occupancy}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* CSS for animations */}
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;