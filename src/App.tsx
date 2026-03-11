import { useState, useCallback } from 'react';
import {
  Building2,
  TrendingUp,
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
  Info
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
  walt: 4.8, // Weighted Average Lease Term in years
  loanBalance: 32500000,
  loanMaturity: '2027-03-15',
  currentRate: 5.25,
  marketRate: 7.1,
};

const properties = [
  { id: 1, name: 'Meridian Tower', type: 'Office', sqFt: 85000, occupancy: 96, noi: 892000, value: 11600000 },
  { id: 2, name: 'Riverside Commons', type: 'Retail', sqFt: 62000, occupancy: 88, noi: 485000, value: 6300000 },
  { id: 3, name: 'Industrial Park 7', type: 'Industrial', sqFt: 120000, occupancy: 100, noi: 720000, value: 9350000 },
  { id: 4, name: 'Tech Campus East', type: 'Office', sqFt: 45000, occupancy: 92, noi: 562000, value: 7300000 },
  { id: 5, name: 'Harbor Logistics', type: 'Industrial', sqFt: 78000, occupancy: 100, noi: 468000, value: 6100000 },
  { id: 6, name: 'Downtown Mixed-Use', type: 'Mixed', sqFt: 35000, occupancy: 89, noi: 723000, value: 9350000 },
];

const leases = [
  { tenant: 'Apex Technologies', property: 'Meridian Tower', sqFt: 25000, monthlyRent: 62500, expiry: '2026-08-31', status: 'current' },
  { tenant: 'Global Logistics Inc', property: 'Industrial Park 7', sqFt: 45000, monthlyRent: 31500, expiry: '2029-12-31', status: 'current' },
  { tenant: 'RetailCo Brands', property: 'Riverside Commons', sqFt: 18000, monthlyRent: 45000, expiry: '2025-06-30', status: 'expiring' },
  { tenant: 'MedTech Solutions', property: 'Tech Campus East', sqFt: 12000, monthlyRent: 36000, expiry: '2027-03-31', status: 'current' },
  { tenant: 'Urban Fitness', property: 'Downtown Mixed-Use', sqFt: 8000, monthlyRent: 28000, expiry: '2025-09-30', status: 'expiring' },
  { tenant: 'CloudScale Systems', property: 'Meridian Tower', sqFt: 18000, monthlyRent: 45000, expiry: '2028-01-31', status: 'current' },
];

const investors = [
  { name: 'Blackstone RE Fund IV', equity: 12500000, ownership: 25, distributions: 875000, transparencyScore: 98 },
  { name: 'Pacific Capital Partners', equity: 8750000, ownership: 17.5, distributions: 612500, transparencyScore: 95 },
  { name: 'Individual Accredited LP', equity: 3750000, ownership: 7.5, distributions: 262500, transparencyScore: 92 },
];

// ============================================
// COMPONENTS
// ============================================

// Metric Card Component
const MetricCard = ({ 
  title, 
  value, 
  subValue, 
  icon: Icon, 
  trend, 
  trendValue,
  accentColor = 'blue'
}: {
  title: string;
  value: string;
  subValue?: string;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  trendValue?: string;
  accentColor?: 'blue' | 'green' | 'yellow' | 'red';
}) => {
  const colorMap = {
    blue: 'text-blue-400',
    green: 'text-emerald-400',
    yellow: 'text-amber-400',
    red: 'text-red-400'
  };

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5 hover:border-[#3a3a4a] transition-colors">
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

// Refi Risk Gauge Component
const RefiRiskGauge = ({ 
  loanMaturity, 
  currentRate, 
  marketRate 
}: { 
  loanMaturity: string; 
  currentRate: number; 
  marketRate: number;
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
        <AlertTriangle className={`w-5 h-5 text-${risk.color}-400`} style={{ color: colorMap[risk.color] }} />
      </div>
      
      {/* Gauge */}
      <div className="relative h-4 bg-[#1a1a24] rounded-full overflow-hidden mb-4">
        <div 
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ 
            width: `${compositeRisk}%`,
            background: `linear-gradient(to right, #00d084, #ffb800, #ff4d4d)`
          }}
        />
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border-2"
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
    </div>
  );
};

// Document Upload Component
const DocumentUpload = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; status: string; extractedData?: object }[]>([]);
  const [processing, setProcessing] = useState(false);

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
    setProcessing(true);
    // Simulate AI extraction delay
    setTimeout(() => {
      const mockExtractedData = {
        documentType: fileName.includes('T-12') ? 'T-12 Statement' : 'Rent Roll',
        extractedTenants: 12,
        totalSqFt: 85000,
        grossPotentialRent: '$2,450,000',
        vacancyLoss: '$147,000',
        effectiveGrossIncome: '$2,303,000',
        confidence: '94.2%'
      };
      
      setUploadedFiles(prev => prev.map(f => 
        f.name === fileName 
          ? { ...f, status: 'extracted', extractedData: mockExtractedData }
          : f
      ));
      setProcessing(false);
    }, 2000);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      const newFile = { name: file.name, status: 'processing' };
      setUploadedFiles(prev => [...prev, newFile]);
      simulateExtraction(file.name);
    });
  }, []);

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-400" />
          Document Intelligence
        </h3>
        <span className="text-xs text-[#a0a0b0] bg-[#1a1a24] px-2 py-1 rounded">AI-Powered</span>
      </div>

      <div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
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
              <FileText className="w-5 h-5 text-blue-400" />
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

// Investor Portal Component
const InvestorPortal = () => {
  const [selectedInvestor, setSelectedInvestor] = useState(investors[0]);

  const getTransparencyColor = (score: number) => {
    if (score >= 95) return 'emerald';
    if (score >= 85) return 'amber';
    return 'red';
  };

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
          onChange={(e) => setSelectedInvestor(investors.find(i => i.name === e.target.value) || investors[0])}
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
        <div className="bg-[#1a1a24] rounded-lg p-4">
          <p className="text-[#a0a0b0] text-xs mb-1">YTD Distributions</p>
          <p className="text-xl font-bold text-emerald-400">${(selectedInvestor.distributions / 1000).toFixed(0)}K</p>
          <p className="text-xs text-[#a0a0b0]">7.0% yield</p>
        </div>
      </div>

      <div className="bg-[#1a1a24] rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[#a0a0b0] text-sm">Transparency Rating</p>
          <span className={`text-${getTransparencyColor(selectedInvestor.transparencyScore)}-400`}>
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
    </div>
  );
};

// AI Narrative Widget
const AINarrative = () => {
  const narrative = `
**Monthly Portfolio Update — March 2025**

📊 **Financial Performance**
Portfolio NOI increased 3.2% MoM to $3.85M, driven by new lease at Tech Campus East (+$12K/mo). Cap rate compression in industrial assets offset by rising office vacancy concerns.

⚠️ **Key Variances**
- Riverside Commons maintenance exceeded budget by $18K (HVAC replacement)
- Industrial Park 7 operating costs down 8% vs. forecast
- Downtown Mixed-Use CAM reconciliation pending Q1 true-up

🔧 **Maintenance Trends**
24 work orders completed (avg resolution: 2.1 days). Preventive maintenance compliance at 94%. Flagged: Meridian Tower elevator modernization recommended for FY26 CapEx.

📈 **Market Intel**
Industrial demand remains robust (+12% YoY rental growth). Office sublease inventory increasing in CBD. Retail traffic recovering to 89% of pre-pandemic levels.
  `.trim();

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          AI-Generated Monthly Update
        </h3>
        <span className="text-xs text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded flex items-center gap-1">
          <Zap className="w-3 h-3" /> Auto-Generated
        </span>
      </div>

      <div className="prose prose-invert prose-sm max-w-none">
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
          return <p key={idx} className="text-[#a0a0b0] text-sm my-1">{line}</p>;
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#2a2a3a] flex items-center justify-between">
        <span className="text-xs text-[#a0a0b0]">Generated from 847 data points • Mar 10, 2025</span>
        <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
          <Eye className="w-3 h-3" /> View Sources
        </button>
      </div>
    </div>
  );
};

// Properties Table
const PropertiesTable = () => {
  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Building2 className="w-5 h-5 text-amber-400" />
          Property Overview
        </h3>
        <button className="text-xs text-blue-400 hover:text-blue-300">View All →</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[#a0a0b0] border-b border-[#2a2a3a]">
              <th className="text-left py-3 font-medium">Property</th>
              <th className="text-left py-3 font-medium">Type</th>
              <th className="text-right py-3 font-medium">Sq Ft</th>
              <th className="text-right py-3 font-medium">Occ %</th>
              <th className="text-right py-3 font-medium">NOI</th>
              <th className="text-right py-3 font-medium">Value</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((prop) => (
              <tr key={prop.id} className="border-b border-[#1a1a24] hover:bg-[#1a1a24] transition-colors">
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

// Lease Expiration Component
const LeaseExpirations = () => {
  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5 text-rose-400" />
          Lease Expirations
        </h3>
        <span className="text-xs text-amber-400 bg-amber-400/10 px-2 py-1 rounded">
          2 expiring soon
        </span>
      </div>

      <div className="space-y-3">
        {leases.map((lease, idx) => (
          <div key={idx} className="flex items-center gap-3 p-3 bg-[#1a1a24] rounded-lg">
            <div className={`w-2 h-2 rounded-full ${
              lease.status === 'expiring' ? 'bg-amber-400' : 'bg-emerald-400'
            }`} />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{lease.tenant}</p>
              <p className="text-xs text-[#a0a0b0]">{lease.property} • {lease.sqFt.toLocaleString()} SF</p>
            </div>
            <div className="text-right">
              <p className="text-white text-sm">${(lease.monthlyRent / 1000).toFixed(1)}K/mo</p>
              <p className={`text-xs ${lease.status === 'expiring' ? 'text-amber-400' : 'text-[#a0a0b0]'}`}>
                {new Date(lease.expiry).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-[#2a2a3a] bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">HireUp</h1>
              <p className="text-xs text-[#a0a0b0]">Asset Intelligence Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm text-[#a0a0b0] hover:text-white transition-colors">
              Portfolio
            </button>
            <button className="px-4 py-2 text-sm text-[#a0a0b0] hover:text-white transition-colors">
              Analytics
            </button>
            <button className="px-4 py-2 text-sm text-[#a0a0b0] hover:text-white transition-colors">
              Reports
            </button>
            <div className="w-px h-6 bg-[#2a2a3a]" />
            <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors">
              Export
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Portfolio Summary Banner */}
        <div className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-[#2a2a3a] rounded-xl p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#a0a0b0] text-sm mb-1">Total Portfolio Value</p>
              <h2 className="text-4xl font-bold text-white">${(portfolioData.totalValue / 1000000).toFixed(0)}M</h2>
              <p className="text-emerald-400 text-sm mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                +4.2% YTD
              </p>
            </div>
            <div className="flex gap-8">
              <div className="text-right">
                <p className="text-[#a0a0b0] text-xs">Properties</p>
                <p className="text-2xl font-bold text-white">{portfolioData.properties}</p>
              </div>
              <div className="text-right">
                <p className="text-[#a0a0b0] text-xs">Total Sq Ft</p>
                <p className="text-2xl font-bold text-white">{(portfolioData.totalSqFt / 1000).toFixed(0)}K</p>
              </div>
              <div className="text-right">
                <p className="text-[#a0a0b0] text-xs">Occupancy</p>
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
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <PropertiesTable />
            <AINarrative />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <RefiRiskGauge
              loanMaturity={portfolioData.loanMaturity}
              currentRate={portfolioData.currentRate}
              marketRate={portfolioData.marketRate}
            />
            <DocumentUpload />
            <InvestorPortal />
            <LeaseExpirations />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3a] mt-12">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <p className="text-xs text-[#a0a0b0]">© 2025 HireUp Asset Intelligence. All rights reserved.</p>
          <p className="text-xs text-[#a0a0b0]">Last synced: {new Date().toLocaleString()}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
