/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Globe, 
  Truck, 
  Warehouse, 
  Package, 
  ShieldCheck, 
  Tag, 
  Calculator, 
  Wallet, 
  CreditCard, 
  Users, 
  Database, 
  Settings, 
  HelpCircle,
  Search,
  RotateCcw,
  Calendar,
  ChevronDown,
  Filter,
  List,
  Grid,
  Plus,
  Zap,
  MoreHorizontal,
  Bell,
  Maximize2,
  User,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  X,
  ChevronUp,
  Copy,
  Download,
  FileDown,
  Paperclip,
  ArrowDown,
  Trash2,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Sidebar Items
const sidebarItems = [
  { icon: LayoutDashboard, label: '工作台' },
  { icon: FileText, label: '订单' },
  { icon: Globe, label: '贸易' },
  { icon: Truck, label: '运输', active: true },
  { icon: Warehouse, label: '仓库' },
  { icon: Package, label: '仓储' },
  { icon: ShieldCheck, label: '关务' },
  { icon: Tag, label: '报价' },
  { icon: Calculator, label: '计费' },
  { icon: Wallet, label: '财务' },
  { icon: CreditCard, label: '结算' },
  { icon: Users, label: '客商' },
  { icon: Database, label: '资源' },
  { icon: Settings, label: '设置' },
  { icon: HelpCircle, label: '帮助' },
];

// Status Tabs
const statusTabs = [
  { label: '订舱需求', key: 'requirement' },
  { type: 'separator' },
  { label: '订舱', key: 'booking' },
  { label: '配舱', key: 'allocation' },
  { label: '已完成', key: 'completed' },
  { label: '已作废', key: 'cancelled' },
  { type: 'separator' },
  { label: '跟单', key: 'followup' },
  { label: '拖车', key: 'truck' },
  { label: '作柜中', key: 'loading' },
  { label: '待补料', key: 'documentation' },
];

const visualLayoutTabs = ['followup', 'truck', 'loading', 'documentation'];

// Mock Shipment Data with sub-levels
const shipments = Array(8).fill(null).map((_, i) => ({
  id: i,
  customer: {
    name: '美国特斯拉',
    code: '(abc)',
    source: 'YM25020002',
    type: '代采'
  },
  booking: {
    status: '已配舱',
    so: '16563232564',
    company: '广州元盟'
  },
  space: {
    vessel: '马士基',
    etd: '2026-01-01',
    eta: '2026-02-01'
  },
  requirement: {
    type: '普货',
    loadingDate: '2026-01-01',
    releaseMethod: '电放'
  },
  port: {
    pol: '广州 (中国)',
    pod: '科伦坡 (斯里兰卡)',
    remarks: '--'
  },
  container: {
    type: '整柜',
    weight: '200KG/4CBM',
    spec: '40GP*2'
  },
  related: {
    sales: '张三',
    personnel: '马保国、陈城'
  },
  other: {
    submitTime: '2025-12-23 周一',
    reqNo: '5956565656565'
  },
  // Sub-level data
  children: [
    {
      id: `${i}-1`,
      name: '子订单 A',
      status: '待装柜',
      qty: '20GP*1',
      weight: '100KG/2CBM'
    },
    {
      id: `${i}-2`,
      name: '子订单 B',
      status: '已装柜',
      qty: '20GP*1',
      weight: '100KG/2CBM'
    }
  ]
}));

// Allocation Modal Component
const AllocationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-white rounded shadow-xl w-full max-w-[95vw] max-h-[95vh] overflow-hidden flex flex-col z-10"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-[14px] font-bold text-gray-800">配舱</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={18} />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {/* Search Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="flex items-center border border-gray-200 rounded h-8 overflow-hidden">
              <select className="bg-gray-50 px-2 text-[12px] border-r border-gray-200 h-full outline-none">
                <option>业务单号</option>
              </select>
              <input type="text" placeholder="请输入" className="px-2 text-[12px] w-32 outline-none" />
            </div>
            <select className="border border-gray-200 rounded h-8 px-2 text-[12px] outline-none min-w-[100px]">
              <option>业务类型</option>
            </select>
            <select className="border border-gray-200 rounded h-8 px-2 text-[12px] outline-none min-w-[100px]">
              <option>客户</option>
            </select>
            <select className="border border-gray-200 rounded h-8 px-2 text-[12px] outline-none min-w-[100px]">
              <option>货物类型</option>
            </select>
            <select className="border border-gray-200 rounded h-8 px-2 text-[12px] outline-none min-w-[100px]">
              <option>柜型</option>
            </select>
            <div className="flex items-center border border-gray-200 rounded h-8 overflow-hidden">
              <select className="bg-gray-50 px-2 text-[12px] border-r border-gray-200 h-full outline-none">
                <option>舱位需求时间</option>
              </select>
              <div className="flex items-center px-2 gap-1 text-[12px] text-gray-400">
                <span>开始日期</span>
                <span>→</span>
                <span>结束日期</span>
                <Calendar size={14} className="ml-1" />
              </div>
            </div>
            <button className="h-8 px-4 bg-blue-600 text-white rounded text-[12px] hover:bg-blue-700">查询</button>
            <button className="h-8 px-4 bg-gray-100 text-gray-600 rounded text-[12px] hover:bg-gray-200">重置</button>
          </div>

          {/* Info Bar */}
          <div className="bg-gray-50 p-3 rounded mb-4 flex flex-wrap items-center gap-x-8 gap-y-2 text-[12px]">
            <div className="flex items-center">
              <span className="text-gray-500 mr-2">可配柜型柜量：</span>
              <span className="text-gray-800 font-medium">40GP*3、20GP*1</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 mr-2">船司：</span>
              <span className="text-gray-800 font-medium">马士基航运有限公司</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 mr-2">航线：</span>
              <span className="text-gray-800 font-medium">A港-B港</span>
            </div>
            <div className="flex items-center">
              <span className="text-gray-500 mr-2">船名/航次：</span>
              <span className="text-gray-800 font-medium">A船/121</span>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-200 rounded">
            <div className="overflow-x-auto">
              <table className="w-full text-[12px] text-left border-collapse min-w-[1600px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 w-10 text-center"><input type="checkbox" className="rounded" /></th>
                    <th className="px-3 py-2 font-medium text-gray-600">业务单号</th>
                    <th className="px-3 py-2 font-medium text-gray-600">业务类型</th>
                    <th className="px-3 py-2 font-medium text-gray-600">客户</th>
                    <th className="px-3 py-2 font-medium text-gray-600">货物类型</th>
                    <th className="px-3 py-2 font-medium text-gray-600">航线</th>
                    <th className="px-3 py-2 font-medium text-gray-600">舱位需求时间</th>
                    <th className="px-3 py-2 font-medium text-gray-600">业务单重量</th>
                    <th className="px-3 py-2 font-medium text-gray-600">业务单体积</th>
                    <th className="px-3 py-2 font-medium text-gray-600 overflow-visible">
                      <div className="flex items-center gap-1">
                        <span>待配柜型柜量</span>
                        <div className="group relative flex items-center">
                          <HelpCircle size={14} className="text-gray-400 cursor-help" />
                          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-gray-800 text-white text-[10px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100]">
                            (需求数量-已配数量)
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-gray-800" />
                          </div>
                        </div>
                      </div>
                    </th>
                    <th className="px-3 py-2 font-medium text-gray-600">本次配舱柜型/柜量</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[...Array(10)].map((_, i) => (
                    <tr key={i} className={i === 0 ? "bg-blue-50/30" : "hover:bg-gray-50/50"}>
                      <td className="px-3 py-2 text-center">
                        <input type="checkbox" className="rounded" checked={i === 0} readOnly />
                      </td>
                      <td className="px-3 py-2 text-blue-600">RO12345678</td>
                      <td className="px-3 py-2">代采单</td>
                      <td className="px-3 py-2">深圳霖霖贸易有限公司</td>
                      <td className="px-3 py-2">普货</td>
                      <td className="px-3 py-2">A港-B港</td>
                      <td className="px-3 py-2">2024-01-01 16:40</td>
                      <td className="px-3 py-2">100KG</td>
                      <td className="px-3 py-2">1.236CBM</td>
                      <td className="px-3 py-2">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-orange-600 font-medium">20GP*1</span>
                          <span className="text-orange-600 font-medium">40GP*3</span>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-gray-200 rounded overflow-hidden h-7">
                            <span className="bg-gray-50 px-2 text-[11px] border-r border-gray-200 h-full flex items-center">20GP ×</span>
                            <input type="text" defaultValue={i === 0 ? "1" : ""} className="w-10 px-1 text-center outline-none" />
                          </div>
                          <div className="flex items-center border border-gray-200 rounded overflow-hidden h-7">
                            <span className="bg-gray-50 px-2 text-[11px] border-r border-gray-200 h-full flex items-center">40GP ×</span>
                            <input type="text" defaultValue={i === 0 ? "2" : ""} className="w-10 px-1 text-center outline-none" />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Table Footer Summary */}
            <div className="bg-orange-50/50 px-4 py-2 flex items-center justify-between text-[12px] border-t border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-gray-600">总数：100条</span>
                <span className="text-orange-600 font-medium">已选中 (1)</span>
              </div>
              <div className="font-bold text-gray-800">20GP*1、40GP*2</div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-end gap-2">
          <button 
            onClick={onClose}
            className="px-4 py-1.5 border border-gray-300 rounded text-[12px] text-gray-600 hover:bg-gray-50"
          >
            关闭
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-600 text-white rounded text-[12px] hover:bg-blue-700"
          >
            保存
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('海运舱');
  const [activeStatusTab, setActiveStatusTab] = useState('requirement');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterCollapsed, setIsFilterCollapsed] = useState(true);
  const [searchType, setSearchType] = useState('订舱需求编号');
  const [searchValue, setSearchValue] = useState('');
  const [expandedRows, setExpandedRows] = useState<number[]>([]); // Default no expansion
  const [modalType, setModalType] = useState<'none' | 'plus2' | 'plus5' | 'plus2_cutoff' | 'attachments' | 'import_parties' | 'add_party' | 'allocation_modal'>('none');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedShipmentId, setSelectedShipmentId] = useState<number | null>(null);
  const [openTabs, setOpenTabs] = useState<{id: string, title: string}[]>([{id: 'workspace', title: '舱位工作台'}]);
  const [activeTopTab, setActiveTopTab] = useState('workspace');

  // Sync search type when status tab changes
  useEffect(() => {
    if (activeStatusTab === 'booking' || activeStatusTab === 'allocation') {
      setSearchType('S/O号');
    } else {
      setSearchType('订舱需求编号');
    }
  }, [activeStatusTab]);

  const toggleRow = (id: number) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleOpenBusinessOrder = (sourceNo: string) => {
    const tabId = `business-${sourceNo}`;
    if (!openTabs.find(t => t.id === tabId)) {
      setOpenTabs([...openTabs, { id: tabId, title: `业务单 - ${sourceNo}` }]);
    }
    setActiveTopTab(tabId);
  };

  const handleNavigateAndSearch = (tab: string, value: string) => {
    setActiveStatusTab(tab);
    setSearchValue(value);
    // In a real app, this would trigger a search.
    // For demo, we just update the state.
  };

  const handleOpenBookingOrder = (bookingNo: string) => {
    const tabId = `booking-order-${bookingNo}`;
    if (!openTabs.find(t => t.id === tabId)) {
      setOpenTabs([...openTabs, { id: tabId, title: `订单列表 - ${bookingNo}` }]);
    }
    setActiveTopTab(tabId);
  };

  const closeTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    const newTabs = openTabs.filter(t => t.id !== tabId);
    setOpenTabs(newTabs);
    if (activeTopTab === tabId) {
      setActiveTopTab(newTabs[newTabs.length - 1].id);
    }
  };

  return (
    <div className="flex h-screen bg-[#F0F2F5] font-sans text-[#333]">
      {/* Sidebar */}
      <aside className="w-16 bg-[#1E293B] flex flex-col items-center py-4 space-y-6 flex-shrink-0">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4">
          K
        </div>
        {sidebarItems.map((item, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col items-center cursor-pointer group ${item.active ? 'text-blue-400' : 'text-gray-400'}`}
          >
            <item.icon size={20} className="group-hover:text-white transition-colors" />
            <span className="text-[10px] mt-1 group-hover:text-white transition-colors">{item.label}</span>
          </div>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center space-x-4 h-full">
            <div className="flex items-center h-full border-r border-gray-100 pr-4">
              <span className="text-sm font-medium text-gray-600 px-3 cursor-pointer">首页</span>
            </div>
            <div className="flex items-center h-full space-x-1">
              {openTabs.map(tab => (
                <div 
                  key={tab.id}
                  onClick={() => setActiveTopTab(tab.id)}
                  className={`flex items-center px-3 py-1 rounded-t-md border-t border-l border-r h-full cursor-pointer ${
                    activeTopTab === tab.id 
                      ? 'bg-gray-50 border-gray-200' 
                      : 'bg-white border-transparent hover:bg-gray-50'
                  }`}
                >
                  <span className={`text-sm ${activeTopTab === tab.id ? 'text-blue-600' : 'text-gray-600'}`}>
                    {tab.title}
                  </span>
                  {tab.id !== 'workspace' && (
                    <span 
                      onClick={(e) => closeTab(e, tab.id)}
                      className="ml-2 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full w-4 h-4 flex items-center justify-center"
                    >
                      ×
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Maximize2 size={18} className="text-gray-500 cursor-pointer hover:text-gray-700" />
            <div className="relative cursor-pointer group">
              <User size={18} className="text-gray-500 group-hover:text-gray-700" />
            </div>
            <div className="relative cursor-pointer group">
              <Database size={18} className="text-gray-500 group-hover:text-gray-700" />
            </div>
            <div className="relative cursor-pointer group">
              <Bell size={18} className="text-gray-500 group-hover:text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] px-1 rounded-full border border-white">99+</span>
            </div>
            <div className="h-4 w-px bg-gray-200 mx-1" />
            <div className="flex items-center space-x-1 cursor-pointer">
              <span className="text-sm text-gray-600">简体中文</span>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
            <div className="h-4 w-px bg-gray-200 mx-1" />
            <div className="flex items-center space-x-2 cursor-pointer">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border border-gray-100">
                <img src="https://picsum.photos/seed/user/32/32" alt="User" referrerPolicy="no-referrer" />
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        {activeTopTab === 'workspace' ? (
          <div className="flex-1 flex flex-col overflow-hidden relative">
            {/* Top Sticky Area (Tabs & Filters) */}
            <div className="p-2 space-y-1 border-b border-gray-100 bg-gray-50/50">
            {/* Sub Header Tabs */}
            <div className="flex items-center space-x-8 border-b border-gray-200 pb-2">
            {['海运舱', '空运舱'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-medium pb-2 relative transition-colors ${activeTab === tab ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Status Tabs */}
          <div className="flex items-center bg-white p-1 rounded-sm shadow-sm overflow-x-auto">
            <div className="flex items-center space-x-1">
              {statusTabs.map((tab, idx) => (
                tab.type === 'separator' ? (
                  <div key={idx} className="h-4 w-px bg-gray-200 mx-2" />
                ) : (
                  <button 
                    key={idx}
                    onClick={() => setActiveStatusTab(tab.key)}
                    className={`px-4 py-2 text-xs rounded-sm transition-colors whitespace-nowrap ${activeStatusTab === tab.key ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    {tab.label}
                  </button>
                )
              ))}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white p-2 rounded-sm shadow-sm space-y-1">
            <div className="flex flex-wrap items-center gap-4">
              {/* Always Visible Filters (Standard) */}
              <div className="flex items-center border border-gray-300 rounded overflow-hidden h-8">
                <div className="bg-gray-50 px-2 border-r border-gray-300 flex items-center h-full cursor-pointer relative group">
                  <span className="text-xs text-gray-500">{searchType}</span>
                  <ChevronDown size={12} className="ml-1 text-gray-400" />
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-sm py-1 hidden group-hover:block z-50 w-32">
                    {(activeStatusTab === 'booking' || activeStatusTab === 'allocation'
                      ? ['S/O号', '订舱需求编号', '来源业务单号'] 
                      : ['订舱需求编号', 'S/O号', '来源业务单号']
                    ).map(type => (
                      <div 
                        key={type}
                        onClick={() => setSearchType(type)}
                        className="px-3 py-1.5 text-xs hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
                      >
                        {type}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center relative">
                  <input 
                    type="text" 
                    placeholder="支持批量检索" 
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="px-2 text-xs outline-none w-48 h-full" 
                  />
                  <div className="flex items-center pr-2 space-x-1">
                    {searchValue && (
                      <button 
                        onClick={() => setSearchValue('')}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X size={12} />
                      </button>
                    )}
                    <button className="text-gray-400 hover:text-blue-600">
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center border border-gray-300 rounded overflow-hidden h-8">
                <div className="bg-gray-50 px-2 border-r border-gray-300 flex items-center h-full">
                  <span className="text-xs text-gray-500">客户</span>
                  <ChevronDown size={12} className="ml-1 text-gray-400" />
                </div>
                <input type="text" placeholder="请输入" className="px-2 text-xs outline-none w-32" />
              </div>

              <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-28 justify-between cursor-pointer">
                <span className="text-xs text-gray-400">待配舱</span>
                <ChevronDown size={12} className="text-gray-400" />
              </div>

              <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-28 justify-between cursor-pointer">
                <span className="text-xs text-gray-400">待配柜</span>
                <ChevronDown size={12} className="text-gray-400" />
              </div>

              <div className="flex items-center border border-gray-300 rounded overflow-hidden h-8">
                <div className="bg-gray-50 px-2 border-r border-gray-300 flex items-center h-full">
                  <span className="text-xs text-gray-500">放舱时间</span>
                </div>
                <div className="flex items-center px-2 space-x-2">
                  <input type="text" placeholder="开始日期" className="text-xs outline-none w-20" />
                  <span className="text-gray-300">→</span>
                  <input type="text" placeholder="结束日期" className="text-xs outline-none w-20" />
                  <Calendar size={14} className="text-gray-400" />
                </div>
              </div>

              <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-28 justify-between cursor-pointer">
                <span className="text-xs text-gray-400">航线</span>
                <ChevronDown size={12} className="text-gray-400" />
              </div>

              <div className="flex items-center space-x-2">
                <button className="bg-blue-600 text-white px-4 py-1 rounded text-xs h-8 flex items-center">
                  <Search size={14} className="mr-1" /> 查询
                </button>
                <button className="bg-gray-100 text-gray-600 px-4 py-1 rounded text-xs h-8 border border-gray-200">
                  重置
                </button>
              </div>

              <div 
                onClick={() => setIsFilterCollapsed(!isFilterCollapsed)}
                className="flex items-center text-blue-600 cursor-pointer hover:bg-blue-50 p-1 rounded transition-colors ml-auto"
              >
                {isFilterCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
              </div>
            </div>

            {/* Collapsible Filters (Additional/Less Common) */}
            {!isFilterCollapsed && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="flex flex-wrap items-center gap-4 pt-2 border-t border-gray-50"
              >
                <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-32 justify-between cursor-pointer">
                  <span className="text-xs text-gray-400">检索条件1</span>
                  <ChevronDown size={12} className="text-gray-400" />
                </div>

                <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-32 justify-between cursor-pointer">
                  <span className="text-xs text-gray-400">检索条件2</span>
                  <ChevronDown size={12} className="text-gray-400" />
                </div>

                <div className="flex items-center border border-gray-300 rounded h-8 px-2 w-32 justify-between cursor-pointer">
                  <span className="text-xs text-gray-400">检索条件3</span>
                  <ChevronDown size={12} className="text-gray-400" />
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Action Toolbar (Fixed above list) */}
        <div className="px-4 pt-2 pb-1 bg-gray-50 shrink-0 z-10">
          <div className="flex items-center justify-between bg-white p-1.5 rounded-sm shadow-sm">
            <div className="flex items-center space-x-2">
              {activeStatusTab === 'allocation' ? (
                <>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                    <List size={12} className="mr-1" /> 列表视图
                  </button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                    <Grid size={12} className="mr-1" /> 卡片视图
                  </button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">退舱</button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">配舱</button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">取消配舱</button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                    <Zap size={12} className="mr-1 text-orange-400" /> 加急
                  </button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                    <FileDown size={12} className="mr-1" /> 导出放舱单
                  </button>
                  <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">批量更新路由</button>
                </>
              ) : (
                <>
                  <div className="flex bg-gray-100 p-0.5 rounded">
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`flex items-center px-3 py-1 rounded text-xs ${viewMode === 'list' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500'}`}
                    >
                      <List size={14} className="mr-1" /> 列表视图
                    </button>
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`flex items-center px-3 py-1 rounded text-xs ${viewMode === 'grid' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500'}`}
                    >
                      <Grid size={14} className="mr-1" /> 卡片视图
                    </button>
                  </div>
                  <div className="h-4 w-px bg-gray-200 mx-2" />
                  {activeStatusTab === 'booking' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">订舱</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">放舱</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">退舱</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Copy size={12} className="mr-1" /> 复制
                      </button>
                      <button className="px-3 py-1 border border-red-200 rounded text-xs text-red-500 hover:bg-red-50">作废</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出订舱委托单
                      </button>
                    </>
                  ) : activeStatusTab === 'followup' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">新增拖车</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">取消拖车</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Copy size={12} className="mr-1" /> 复制
                      </button>
                      <button className="px-3 py-1 border border-red-200 rounded text-xs text-red-500 hover:bg-red-50">作废</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出拖车单
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">做柜</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出放舱单
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">补料</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Download size={12} className="mr-1" /> 下载订舱委托
                      </button>
                    </>
                  ) : activeStatusTab === 'truck' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">新增拖车</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">取消拖车</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Copy size={12} className="mr-1" /> 复制
                      </button>
                      <button className="px-3 py-1 border border-red-200 rounded text-xs text-red-500 hover:bg-red-50">作废</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出拖车单
                      </button>
                    </>
                  ) : activeStatusTab === 'loading' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">做柜</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出放舱单
                      </button>
                    </>
                  ) : activeStatusTab === 'documentation' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">补料</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Download size={12} className="mr-1" /> 下载订舱委托
                      </button>
                    </>
                  ) : activeStatusTab === 'completed' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Download size={12} className="mr-1" /> 下载订舱委托单
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Download size={12} className="mr-1" /> 下载订舱委托
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <FileDown size={12} className="mr-1" /> 导出预配舱单
                      </button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">批量更新路由状态</button>
                    </>
                  ) : activeStatusTab === 'cancelled' ? (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Copy size={12} className="mr-1" /> 复制
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">订舱</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">配舱</button>
                      <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50 flex items-center">
                        <Zap size={12} className="mr-1 text-orange-400" /> 加急
                      </button>
                      <button className="px-3 py-1 border border-red-200 rounded text-xs text-red-500 hover:bg-red-50">作废</button>
                    </>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <RotateCcw size={16} className="cursor-pointer hover:text-gray-600" />
              <Filter size={16} className="cursor-pointer hover:text-gray-600" />
              <Settings size={16} className="cursor-pointer hover:text-gray-600" />
              <Maximize2 size={16} className="cursor-pointer hover:text-gray-600" />
            </div>
          </div>
        </div>

        {/* List & Detail Area (Scrollable) */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0 overflow-auto px-3 pb-3 space-y-2">
            {/* Shipment Table */}
            <div className="bg-white rounded-sm shadow-sm overflow-hidden">
            {visualLayoutTabs.includes(activeStatusTab) ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                    <th className="p-3 w-10"><CheckSquare size={14} className="text-gray-300" /></th>
                    <th className="p-3 font-medium">货柜信息</th>
                    <th className="p-3 font-medium">舱位信息</th>
                    <th className="p-3 font-medium">订舱信息</th>
                    <th className="p-3 font-medium">关联时间</th>
                    <th className="p-3 font-medium">拖车信息</th>
                    <th className="p-3 font-medium">拖车信息</th>
                    <th className="p-3 font-medium">做柜信息</th>
                    <th className="p-3 font-medium">关联时间</th>
                    <th className="p-3 font-medium">提单信息</th>
                    <th className="p-3 font-medium">预配舱单</th>
                    <th className="p-3 font-medium">相关信息</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  {shipments.map((item, idx) => (
                    <tr 
                      key={idx} 
                      className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group"
                    >
                      <td className="p-3" onClick={(e) => e.stopPropagation()}><CheckSquare size={14} className="text-gray-300 group-hover:text-blue-400 cursor-pointer" /></td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-800">柜号：25121123</div>
                          <div className="text-gray-500">客户：{item.customer.name}</div>
                          <div className="text-[11px] text-gray-500">来源单号：<span onClick={(e) => { e.stopPropagation(); handleOpenBusinessOrder(item.customer.source); }} className="text-blue-600 cursor-pointer hover:underline">{item.customer.source}</span></div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-500">放舱号：</span>
                            <span className="text-gray-800">26262323</span>
                            <span className="bg-green-50 text-green-600 px-1 rounded text-[10px]">全部放舱</span>
                          </div>
                          <div className="text-gray-500">放舱公司：XX公司</div>
                          <div className="text-gray-400 text-[11px]">订舱备注：这是一段备注</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-800">航线：{item.port.pol}-{item.port.pod}</div>
                          <div className="text-gray-500">船名/航次：AAA/BB</div>
                          <div className="text-gray-500">船司：马士基</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">ETD：2026-01-01 13:20</div>
                          <div className="text-gray-500">ETA：2026-01-01 13:20</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">拖车公司：马士基</div>
                          <div className="text-gray-500">司机/电话：张三/1356232322</div>
                          <div className="text-gray-500">车牌：粤A23562</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">拖车委托状态：待拖车</div>
                          <div className="text-gray-500">截港时间：2026-01-01 13:20</div>
                          <div className="text-gray-500">预计装柜日期：2026-01-01</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">柜型：40HQ</div>
                          <div className="text-gray-500">做柜状态：待做柜</div>
                          <div className="text-red-500">截港倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">开闸时间：2025-12-12 03:49</div>
                          <div className="text-gray-500">截关时间：2025-12-12 03:49</div>
                          <div className="text-gray-500">截单时间：2025-12-12 03:49</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">补料状态：2025-12-12</div>
                          <div className="text-gray-500">签发/签收状态：已签发/待签收</div>
                          <div className="text-red-500">截单倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">预配舱单状态：已预配</div>
                          <div className="text-red-500">截关倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">相关人员：马国、陈城</div>
                          <div className="text-gray-500">业务备注：这是一段备注</div>
                          <div className="flex items-center space-x-1 text-blue-600 cursor-pointer">
                            <span>附件：</span>
                            <Paperclip size={12} />
                            <span>2</span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : activeStatusTab === 'requirement' ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                    <th className="p-3 w-10"><CheckSquare size={14} className="text-gray-300" /></th>
                    <th className="p-3 font-medium">基本信息</th>
                    <th className="p-3 font-medium">需求信息</th>
                    <th className="p-3 font-medium">需求信息</th>
                    <th className="p-3 font-medium">配舱信息</th>
                    <th className="p-3 font-medium">配舱信息（放舱）</th>
                    <th className="p-3 font-medium">配舱数量</th>
                    <th className="p-3 font-medium">截止时间</th>
                    <th className="p-3 font-medium">做柜信息</th>
                    <th className="p-3 font-medium">提单信息</th>
                    <th className="p-3 font-medium">预配舱单</th>
                    <th className="p-3 font-medium">相关信息</th>
                    <th className="p-3 font-medium">需求单信息</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  {shipments.map((item, idx) => (
                    <tr 
                      key={idx} 
                      onClick={() => { setIsDrawerOpen(true); setSelectedShipmentId(idx); }}
                      className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group cursor-pointer"
                    >
                      <td className="p-3" onClick={(e) => e.stopPropagation()}><CheckSquare size={14} className="text-gray-300 group-hover:text-blue-400 cursor-pointer" /></td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">客</div>
                            <span className="font-medium text-gray-800">{item.customer.name}</span>
                            <span className="text-gray-400 text-[10px]">{item.customer.code}</span>
                          </div>
                          <div className="text-[11px] text-gray-500">来源单号：<span onClick={(e) => { e.stopPropagation(); handleOpenBusinessOrder(item.customer.source); }} className="text-blue-600 cursor-pointer hover:underline">{item.customer.source}</span></div>
                          <div className="text-[11px] text-gray-400">需求备注：--</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-800">航线：{item.port.pol}-{item.port.pod}</div>
                          <div className="text-gray-500">柜型/柜量：40HQ*2</div>
                          <div className="text-gray-500">计划装柜时间：2026-01-01</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-800">出单方式：电放</div>
                          <div className="text-gray-500">体积/重量：2CBM/300KG</div>
                          <div className="text-gray-500">货物类型：普货</div>
                        </div>
                      </td>
                      <td className="p-3 relative overflow-hidden">
                        <motion.div 
                          whileHover={{ scale: 1.3 }}
                          style={{ originX: 1, originY: 0 }}
                          onClick={(e) => { e.stopPropagation(); setModalType('plus2'); }}
                          className="absolute top-0 right-0 w-8 h-8 cursor-pointer z-10"
                        >
                          <div className="absolute top-0 right-0 w-full h-full bg-orange-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}></div>
                          <span className="absolute top-0.5 right-0.5 text-white text-[9px] font-bold">+2</span>
                        </motion.div>
                        <div className="space-y-1">
                          <div className="text-gray-500">船司：马士基</div>
                          <div className="text-gray-500">船名航次：XXX船/航次</div>
                          <div className="text-gray-500">ETD/ETA：01-01/01-01</div>
                        </div>
                      </td>
                      <td className="p-3 relative overflow-hidden">
                        <motion.div 
                          whileHover={{ scale: 1.3 }}
                          style={{ originX: 1, originY: 0 }}
                          onClick={(e) => { e.stopPropagation(); setModalType('plus5'); }}
                          className="absolute top-0 right-0 w-8 h-8 cursor-pointer z-10"
                        >
                          <div className="absolute top-0 right-0 w-full h-full bg-orange-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}></div>
                          <span className="absolute top-0.5 right-0.5 text-white text-[9px] font-bold">+5</span>
                        </motion.div>
                        <div className="space-y-1">
                          <div className="text-gray-500">S/O号：SO33236565</div>
                          <div className="text-gray-500">放舱公司：XXX公司</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">20GP：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>)</div>
                          <div className="text-gray-500">40HQ：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">2</span>)</div>
                          <div className="text-gray-500">45HQ：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>)</div>
                        </div>
                      </td>
                      <td className="p-3 relative overflow-hidden">
                        <motion.div 
                          whileHover={{ scale: 1.3 }}
                          style={{ originX: 1, originY: 0 }}
                          onClick={(e) => { e.stopPropagation(); setModalType('plus2_cutoff'); }}
                          className="absolute top-0 right-0 w-8 h-8 cursor-pointer z-10"
                        >
                          <div className="absolute top-0 right-0 w-full h-full bg-orange-500" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}></div>
                          <span className="absolute top-0.5 right-0.5 text-white text-[9px] font-bold">+2</span>
                        </motion.div>
                        <div className="space-y-1">
                          <div className="text-gray-500">截关时间：12-12 03:49</div>
                          <div className="text-gray-500">截单时间：12-12 03:49</div>
                          <div className="text-gray-500">截港时间：12-12 03:49</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">待提柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          <div className="text-gray-500">待还柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          <div className="text-red-500">截港倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">待补料数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '6'); }} className="text-blue-600 cursor-pointer hover:underline">6</span></div>
                          <div className="text-gray-500">待签收数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '6'); }} className="text-blue-600 cursor-pointer hover:underline">6</span></div>
                          <div className="text-red-500">截单倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">待预配舱单数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          <div className="text-red-500">截关倒计时：40h:39m</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">相关人员：马保国、陈城</div>
                          <div className="text-gray-500 flex items-center relative group/booking">
                            <span>订舱单编码：</span>
                            <span 
                              onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-1'); }}
                              className="text-blue-600 font-medium cursor-pointer hover:underline"
                            >
                              DC25121123-1
                            </span>
                            <span className="ml-1 bg-orange-100 text-orange-600 px-1 rounded text-[10px] cursor-pointer">
                              +{idx % 2 === 0 ? 2 : 3}
                            </span>
                            <div 
                              className="absolute left-10 top-0 mt-0 hidden group-hover/booking:block bg-white border border-gray-200 shadow-lg rounded p-2 z-[60] min-w-[120px] cursor-default"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div 
                                onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-2'); }}
                                className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                              >
                                DC25121123-2
                              </div>
                              <div 
                                onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-3'); }}
                                className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                              >
                                DC25121123-3
                              </div>
                              {idx % 2 !== 0 && (
                                <div 
                                  onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-4'); }}
                                  className="text-blue-600 text-xs py-1 cursor-pointer hover:underline"
                                >
                                  DC25121123-4
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-gray-500 flex items-center">附件：<Paperclip size={12} className="mx-1 text-blue-600" /><span onClick={(e) => { e.stopPropagation(); setModalType('attachments'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-gray-500">需求提交时间：2025-01-23 周一</div>
                          <div className="text-gray-500">订舱需求单编码：55656232323</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : activeStatusTab === 'booking' || activeStatusTab === 'allocation' || activeStatusTab === 'completed' || activeStatusTab === 'cancelled' ? (
              activeStatusTab === 'booking' ? (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                      <th className="p-3 w-10"><CheckSquare size={14} className="text-gray-300" /></th>
                      <th className="p-3 font-medium">订舱单信息</th>
                      <th className="p-3 font-medium">订舱信息</th>
                      <th className="p-3 font-medium">船期</th>
                      <th className="p-3 font-medium">订舱柜量</th>
                      <th className="p-3 font-medium">配舱柜量</th>
                      <th className="p-3 font-medium">做柜信息</th>
                      <th className="p-3 font-medium">关联时间</th>
                      <th className="p-3 font-medium">相关信息</th>
                    </tr>
                  </thead>
                  <tbody className="text-[12px]">
                    {shipments.map((item, idx) => (
                      <tr 
                        key={idx} 
                        onClick={() => { setIsDrawerOpen(true); setSelectedShipmentId(idx); }}
                        className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group cursor-pointer"
                      >
                        <td className="p-3" onClick={(e) => e.stopPropagation()}><CheckSquare size={14} className="text-gray-300 group-hover:text-blue-400 cursor-pointer" /></td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">订舱号：</span>
                              <span className="text-gray-800">265623232</span>
                              <span className="bg-green-50 text-green-600 px-1 rounded text-[10px]">全部放舱</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">S/O号：</span>
                              <span className="text-gray-800">SO25121123</span>
                              <span onClick={(e) => { e.stopPropagation(); setModalType('plus5'); }} className="text-orange-500 font-medium cursor-pointer">+5</span>
                            </div>
                            <div className="text-gray-400 text-[11px]">订舱备注：这里是一段很长的备注</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">航线：</span>
                              <span className="text-gray-800">A港-B港</span>
                              <span className="bg-green-50 text-green-600 px-1 rounded text-[10px]">已开船</span>
                            </div>
                            <div className="text-gray-500">船名/航次：A船/121</div>
                            <div className="text-gray-500">船司：XXX船司</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">ETA：2025-12-12</div>
                            <div className="text-gray-500">ETD：2025-12-12</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">20GP：2（待放<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>）</div>
                            <div className="text-gray-500">40HQ：2（待放<span onClick={(e) => e.stopPropagation()} className="text-gray-800">2</span>）</div>
                            <div className="text-gray-500">45HQ：2（待放<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>）</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">20GP：2（待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>）</div>
                            <div className="text-gray-500">40HQ：2（待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">2</span>）</div>
                            <div className="text-gray-500">45HQ：2（待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>）</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">待提柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                            <div className="text-gray-500">待还柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                            <div className="text-gray-500">待上船柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">开闸时间：2025-12-12 03:49</div>
                            <div className="text-gray-500">截单时间：2025-12-12 03:49</div>
                            <div className="text-gray-500">截关时间：2025-12-12 03:49</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">相关人员：马保国、陈城</div>
                            <div className="text-gray-500 flex items-center relative group/booking">
                              <span>订舱单编码：</span>
                              <span 
                                onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-1'); }}
                                className="text-blue-600 font-medium cursor-pointer hover:underline"
                              >
                                DC25121123-1
                              </span>
                              <span className="ml-1 bg-orange-100 text-orange-600 px-1 rounded text-[10px] cursor-pointer">
                                +{idx % 2 === 0 ? 2 : 3}
                              </span>
                              <div 
                                className="absolute left-10 top-0 mt-0 hidden group-hover/booking:block bg-white border border-gray-200 shadow-lg rounded p-2 z-[60] min-w-[120px] cursor-default"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div 
                                  onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-2'); }}
                                  className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                                >
                                  DC25121123-2
                                </div>
                                <div 
                                  onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-3'); }}
                                  className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                                >
                                  DC25121123-3
                                </div>
                                {idx % 2 !== 0 && (
                                  <div 
                                    onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-4'); }}
                                    className="text-blue-600 text-xs py-1 cursor-pointer hover:underline"
                                  >
                                    DC25121123-4
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="text-gray-500 flex items-center">附件：<Paperclip size={12} className="mx-1 text-blue-600" /><span onClick={(e) => { e.stopPropagation(); setModalType('attachments'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                      <th className="p-3 w-10"><CheckSquare size={14} className="text-gray-300" /></th>
                      <th className="p-3 font-medium">舱位信息</th>
                      <th className="p-3 font-medium">订舱信息</th>
                      <th className="p-3 font-medium">关联时间</th>
                      <th className="p-3 font-medium">关联时间</th>
                      <th className="p-3 font-medium">配舱信息</th>
                      <th className="p-3 font-medium">作柜信息</th>
                      <th className="p-3 font-medium">提单信息</th>
                      <th className="p-3 font-medium">预配舱单</th>
                      <th className="p-3 font-medium">相关信息</th>
                    </tr>
                  </thead>
                  <tbody className="text-[12px]">
                    {shipments.map((item, idx) => (
                      <tr 
                        key={idx} 
                        onClick={() => { setIsDrawerOpen(true); setSelectedShipmentId(idx); }}
                        className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group cursor-pointer"
                      >
                        <td className="p-3" onClick={(e) => e.stopPropagation()}><CheckSquare size={14} className="text-gray-300 group-hover:text-blue-400 cursor-pointer" /></td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">放舱号：</span>
                              <span onClick={(e) => e.stopPropagation()} className="text-blue-600 cursor-pointer">{item.booking.so}-1</span>
                              <span className="bg-green-50 text-green-600 px-1 rounded text-[10px]">全部放舱</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="text-gray-500">客户：</span>
                              <span className="text-gray-800">{item.customer.name}</span>
                              <span onClick={(e) => { e.stopPropagation(); setModalType('plus5'); }} className="text-orange-500 font-medium cursor-pointer">+5</span>
                            </div>
                            <div className="text-gray-400 text-[11px] truncate max-w-[150px]">订舱备注：{item.port.remarks}</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">航线：</span>
                              <span className="text-gray-800">{item.port.pol}-{item.port.pod}</span>
                              <span className="bg-green-50 text-green-600 px-1 rounded text-[10px]">已开船</span>
                            </div>
                            <div className="text-gray-500">船名/航次：{item.space.vessel}/121</div>
                            <div className="text-gray-500">船司：XXX船司</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">ETA：2025-12-12 03:49</div>
                            <div className="text-gray-500">ETD：2025-12-12 03:49</div>
                            <div className="text-gray-500">开闸时间：2025-12-12 03:49</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">截单时间：2025-12-12 03:49</div>
                            <div className="text-gray-500">截单时间：2025-12-12 03:49</div>
                            <div className="text-gray-500">截港时间：2025-12-12 03:49</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">40HQ：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>)</div>
                            <div className="text-gray-500">20GP：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>)</div>
                            <div className="text-gray-500">45HQ：2 (待配<span onClick={(e) => e.stopPropagation()} className="text-gray-800">1</span>)</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">待提柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                            <div className="text-gray-500">待还柜数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('loading', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                            <div className="text-red-500">截港倒计时：40h:39m</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">待补料数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '6'); }} className="text-blue-600 cursor-pointer hover:underline">6</span></div>
                            <div className="text-gray-500">待签收数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '6'); }} className="text-blue-600 cursor-pointer hover:underline">6</span></div>
                            <div className="text-red-500">截单倒计时：40h:39m</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">待预配舱单数：<span onClick={(e) => { e.stopPropagation(); handleNavigateAndSearch('documentation', '2'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                            <div className="text-red-500">截关倒计时：40h:39m</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <div className="text-gray-500">相关人员：马保国、陈城</div>
                            <div className="text-gray-500 flex items-center relative group/booking">
                              <span>订舱单编码：</span>
                              <span 
                                onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-1'); }}
                                className="text-blue-600 font-medium cursor-pointer hover:underline"
                              >
                                DC25121123-1
                              </span>
                              <span className="ml-1 bg-orange-100 text-orange-600 px-1 rounded text-[10px] cursor-pointer">
                                +{idx % 2 === 0 ? 2 : 3}
                              </span>
                              <div 
                                className="absolute left-10 top-0 mt-0 hidden group-hover/booking:block bg-white border border-gray-200 shadow-lg rounded p-2 z-[60] min-w-[120px] cursor-default"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div 
                                  onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-2'); }}
                                  className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                                >
                                  DC25121123-2
                                </div>
                                <div 
                                  onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-3'); }}
                                  className="text-blue-600 text-xs py-1 border-b border-gray-100 cursor-pointer hover:underline"
                                >
                                  DC25121123-3
                                </div>
                                {idx % 2 !== 0 && (
                                  <div 
                                    onClick={(e) => { e.stopPropagation(); handleOpenBookingOrder('DC25121123-4'); }}
                                    className="text-blue-600 text-xs py-1 cursor-pointer hover:underline"
                                  >
                                    DC25121123-4
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="text-gray-500 flex items-center">附件：<Paperclip size={12} className="mx-1 text-blue-600" /><span onClick={(e) => { e.stopPropagation(); setModalType('attachments'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                    <th className="p-3 w-10"><CheckSquare size={14} className="text-gray-300" /></th>
                    <th className="p-3 font-medium">客户信息</th>
                    <th className="p-3 font-medium">配舱信息</th>
                    <th className="p-3 font-medium">配舱信息（放舱）</th>
                    <th className="p-3 font-medium">订舱需求</th>
                    <th className="p-3 font-medium">订舱需求</th>
                    <th className="p-3 font-medium">订舱需求</th>
                    <th className="p-3 font-medium">相关信息</th>
                    <th className="p-3 font-medium">需求单信息</th>
                  </tr>
                </thead>
                <tbody className="text-[12px]">
                  {shipments.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <tr 
                        onClick={() => { setIsDrawerOpen(true); setSelectedShipmentId(idx); }}
                        className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors group cursor-pointer"
                      >
                        <td className="p-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center space-x-1">
                            <button 
                              onClick={(e) => { e.stopPropagation(); toggleRow(item.id); }}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              {expandedRows.includes(item.id) ? (
                                <ChevronDown size={14} />
                              ) : (
                                <ChevronRight size={14} />
                              )}
                            </button>
                            <CheckSquare size={14} className="text-gray-300 group-hover:text-blue-400 cursor-pointer" />
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center text-orange-600 font-bold text-[10px]">客</div>
                            <span className="font-medium text-gray-800">{item.customer.name}</span>
                            <span className="text-gray-400 text-[10px]">{item.customer.code}</span>
                          </div>
                          <div className="mt-1 text-[11px] text-gray-500">
                            来源单号：<span onClick={(e) => { e.stopPropagation(); handleOpenBusinessOrder(item.customer.source); }} className="text-blue-600 cursor-pointer hover:underline">{item.customer.source}</span>
                          </div>
                          <div className="text-[11px] text-gray-500">上游业务：{item.customer.type}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">配舱状态：<span className="text-green-600">● {item.booking.status}</span></div>
                          <div className="text-gray-500">S/O号：{item.booking.so}</div>
                          <div className="text-gray-500">放舱公司：{item.booking.company}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">船司：{item.space.vessel}</div>
                          <div className="text-gray-500">ETD：{item.space.etd}</div>
                          <div className="text-gray-500">ETA：{item.space.eta}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">货物类型：{item.requirement.type}</div>
                          <div className="text-gray-500">预计装柜时间：{item.requirement.loadingDate}</div>
                          <div className="text-gray-500">出单方式：{item.requirement.releaseMethod}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">始发港：{item.port.pol}</div>
                          <div className="text-gray-500">目的港：{item.port.pod}</div>
                          <div className="text-gray-500">需求备注：{item.port.remarks}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">订舱类型：{item.container.type}</div>
                          <div className="text-gray-500">体积/重量：{item.container.weight}</div>
                          <div className="text-gray-500">柜型/柜量：{item.container.spec}</div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">业务员：{item.related.sales}</div>
                          <div className="text-gray-500">相关人员：{item.related.personnel}</div>
                          <div className="text-gray-500 flex items-center">附件：<Paperclip size={12} className="mx-1 text-blue-600" /><span onClick={(e) => { e.stopPropagation(); setModalType('attachments'); }} className="text-blue-600 cursor-pointer hover:underline">2</span></div>
                        </td>
                        <td className="p-3">
                          <div className="text-gray-500">需求提交时间：{item.other.submitTime}</div>
                          <div className="text-gray-500">订舱需求单编码：{item.other.reqNo}</div>
                        </td>
                      </tr>
                      {/* Sub-level rows */}
                      <AnimatePresence>
                        {expandedRows.includes(item.id) && (
                          <motion.tr
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-gray-50/50"
                          >
                            <td colSpan={9} className="p-0">
                              <div className="pl-12 pr-4 py-2 space-y-2">
                                {item.children.map((child) => (
                                  <div key={child.id} className="flex items-center justify-between bg-white p-3 rounded border border-gray-100 shadow-sm">
                                    <div className="flex items-center space-x-4">
                                      <div className="flex flex-col">
                                        <span className="text-xs font-medium text-gray-700">{child.name}</span>
                                        <span className="text-[10px] text-gray-400">ID: {child.id}</span>
                                      </div>
                                      <div className="h-4 w-px bg-gray-200" />
                                      <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 uppercase">状态</span>
                                        <span className="text-xs text-blue-600 font-medium">{child.status}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-8">
                                      <div className="flex flex-col items-end">
                                        <span className="text-[10px] text-gray-400 uppercase">柜型柜量</span>
                                        <span className="text-xs text-gray-600">{child.qty}</span>
                                      </div>
                                      <div className="flex flex-col items-end">
                                        <span className="text-[10px] text-gray-400 uppercase">体积/重量</span>
                                        <span className="text-xs text-gray-600">{child.weight}</span>
                                      </div>
                                      <button className="text-blue-600 hover:underline text-xs">查看详情</button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </motion.tr>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer Bar */}
          {activeStatusTab === 'requirement' ? (
            <div className="bg-[#FFFBE6] p-2 border border-[#FFE58F] rounded-sm flex items-center text-xs text-gray-600">
              <span className="mr-4">已选中 <span className="text-orange-600 font-bold">(11)</span></span>
              <span className="mr-4">舱位需求量：60</span>
              <span>待配舱量：60</span>
            </div>
          ) : activeStatusTab === 'booking' ? (
            <div className="bg-[#FFFBE6] p-2 border border-[#FFE58F] rounded-sm flex items-center text-xs text-gray-600">
              <span className="mr-4">已选中 <span className="text-orange-600 font-bold">(11)</span></span>
              <span className="mr-4">舱位数：120</span>
              <span className="mr-4">待放舱数：60</span>
              <span>预配舱位数：100</span>
            </div>
          ) : ['allocation', 'completed', 'cancelled'].includes(activeStatusTab) ? (
            <div className="bg-[#FFFBE6] p-2 border border-[#FFE58F] rounded-sm flex items-center text-xs text-gray-600">
              <span className="mr-4">已选中 <span className="text-orange-600 font-bold">(11)</span></span>
              <span className="mr-4">舱位数:120</span>
              <span className="mr-4">待放舱数:60</span>
              <span className="mr-4">待配舱数:60</span>
              <span className="mr-4">待补料数:60</span>
              <span>待预配舱单数:60</span>
            </div>
          ) : visualLayoutTabs.includes(activeStatusTab) ? (
            <div className="bg-[#FFFBE6] p-2 border border-[#FFE58F] rounded-sm flex items-center text-xs text-gray-600">
              <span className="mr-4">已选中 <span className="text-orange-600 font-bold">(11)</span></span>
              <span className="mr-4">货柜数：120</span>
              <span>待拖车：60</span>
            </div>
          ) : (
            <div className="bg-[#FFFBE6] p-2 border border-[#FFE58F] rounded-sm flex items-center text-xs text-gray-600">
              <span className="mr-4">已选中 <span className="text-orange-600 font-bold">(11)</span></span>
              <span className="mr-4">舱位数：120</span>
              <span className="mr-4">预配舱位数：80</span>
              <span>已放舱数：50</span>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-end space-x-2 py-4">
            <span className="text-xs text-gray-500">共120条</span>
            <div className="flex items-center space-x-1">
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-400">
                <ChevronLeft size={16} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded text-xs">1</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50">2</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50">3</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50">4</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50">5</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50">6</button>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-400">
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex items-center border border-gray-200 rounded px-2 py-1 text-xs text-gray-600 cursor-pointer">
              20条/页 <ChevronDown size={14} className="ml-1 text-gray-400" />
            </div>
            <div className="flex items-center text-xs text-gray-500">
              跳至 <input type="text" className="w-8 border border-gray-200 rounded mx-1 text-center outline-none" /> 页
            </div>
          </div>
          <ShipmentDetailDrawer 
            isOpen={isDrawerOpen} 
            onClose={() => setIsDrawerOpen(false)} 
            shipmentId={selectedShipmentId} 
            activeStatusTab={activeStatusTab}
            setModalType={setModalType}
          />
        </div>
        </div>
        </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">业务单详情</h2>
              <p className="text-gray-600 mb-6 flex items-center justify-center space-x-2">
                <span>来源单号:</span>
                <span className="font-mono bg-gray-100 px-2 py-1 rounded text-blue-600">{activeTopTab.replace('business-', '')}</span>
              </p>
              <div className="max-w-md text-sm text-gray-500 bg-gray-50 p-4 rounded text-left">
                <p className="mb-2"><strong>提示：</strong></p>
                <p>这是一个演示页面。在实际系统中，这里将展示该业务单的详细信息，包括但不限于：</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>客户信息与联系方式</li>
                  <li>货物详细清单与规格</li>
                  <li>运输路线与时间节点</li>
                  <li>相关财务与结算数据</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Plus Two / Plus Five Modal */}
      <AnimatePresence>
        {modalType === 'allocation_modal' ? (
          <AllocationModal isOpen={true} onClose={() => setModalType('none')} />
        ) : modalType !== 'none' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalType('none')}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative bg-white rounded-lg shadow-xl w-full ${modalType === 'plus5' || modalType === 'plus2_cutoff' ? 'max-w-4xl' : modalType === 'attachments' ? 'max-w-2xl' : modalType === 'import_parties' ? 'max-w-6xl' : 'max-w-3xl'} overflow-hidden`}
            >
              {modalType === 'import_parties' ? (
                <>
                  <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center">
                      <Plus size={16} className="mr-2 text-blue-600" />
                      引用收/发/通信息
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setModalType('add_party')}
                        className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700 transition-colors"
                      >
                        新增收/发/通
                      </button>
                      <button 
                        onClick={() => setModalType('none')}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <X size={18} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200 text-[11px] text-gray-500 uppercase tracking-wider">
                            <th className="p-3 w-10">选择</th>
                            <th className="p-3 font-medium">发货人 (Shipper)</th>
                            <th className="p-3 font-medium">收货人 (Consignee)</th>
                            <th className="p-3 font-medium">通知人 (Notify Party)</th>
                          </tr>
                        </thead>
                        <tbody className="text-[11px]">
                          {[1, 2, 3].map((i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-blue-50/30 cursor-pointer transition-all group">
                              <td className="p-3">
                                <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-blue-500">
                                  <div className="w-2 h-2 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100" />
                                </div>
                              </td>
                              <td className="p-3 align-top">
                                <div className="text-[12px] font-bold text-gray-800">Guangzhou Tesla Trading Co., Ltd. {i}</div>
                                <div className="text-[11px] text-gray-500 mt-1 leading-relaxed">5.Room E98,3105,No.76,Huan Avenue East, Yuexiu District, Guangzhou</div>
                                <div className="flex items-center space-x-4 mt-1 text-[10px] text-gray-400">
                                  <span>TEL: 020-8905661</span>
                                  <span>TIN: 189022989</span>
                                </div>
                              </td>
                              <td className="p-3 align-top">
                                <div className="text-[12px] font-bold text-gray-800">US Logistics Solutions Inc. {i}</div>
                                <div className="text-[11px] text-gray-500 mt-1 leading-relaxed">123 Logistics Way, Long Beach, CA 90802, USA</div>
                                <div className="flex items-center space-x-4 mt-1 text-[10px] text-gray-400">
                                  <span>TEL: +1 562-555-0123</span>
                                  <span>TIN: US99887766</span>
                                </div>
                              </td>
                              <td className="p-3 align-top">
                                <div className="text-[12px] font-bold text-gray-800">SAME AS CONSIGNEE</div>
                                <div className="text-[11px] text-gray-500 mt-1 leading-relaxed">123 Logistics Way, Long Beach, CA 90802, USA</div>
                                <div className="flex items-center space-x-4 mt-1 text-[10px] text-gray-400">
                                  <span>TEL: +1 562-555-0123</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-8 flex justify-end space-x-3">
                      <button onClick={() => setModalType('none')} className="px-6 py-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50">取消</button>
                      <button onClick={() => setModalType('none')} className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">确认引用</button>
                    </div>
                  </div>
                </>
              ) : modalType === 'add_party' ? (
                <>
                  <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center">
                      <Plus size={16} className="mr-2 text-blue-600" />
                      新增收/发/通信息
                    </h3>
                    <button 
                      onClick={() => setModalType('import_parties')}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <X size={18} className="text-gray-500" />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500">系统组合ID</label>
                        <input type="text" disabled placeholder="主键落库时自动生成" className="w-full h-9 border border-gray-200 rounded px-3 text-sm bg-gray-50 text-gray-400" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500">助记码</label>
                        <input type="text" placeholder="客户助记码，用于快速检索出目标信息" className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500 flex items-center">类型 <span className="text-red-500 ml-1">*</span></label>
                        <select className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500 bg-white">
                          <option>发货人</option>
                          <option>收货人</option>
                          <option>通知人</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500 flex items-center">名称 / name <span className="text-red-500 ml-1">*</span></label>
                        <input type="text" placeholder="Guangzhou Tesla Trading Co., Ltd." className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                      <div className="space-y-1 col-span-2">
                        <label className="text-[12px] text-gray-500 flex items-center">地址 / Address <span className="text-red-500 ml-1">*</span></label>
                        <textarea rows={2} placeholder="Room E98,3105,No.76,Huan Avenue East, Yuexiu District, Guangzhou" className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-blue-500 resize-none" />
                      </div>
                      <div className="space-y-1 col-span-2">
                        <label className="text-[12px] text-gray-500 flex items-center">详细地址 <span className="text-red-500 ml-1">*</span></label>
                        <textarea rows={2} placeholder="请输入详细地址" className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-blue-500 resize-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500">邮箱 / Email</label>
                        <input type="email" placeholder="Lily@163.com" className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500 flex items-center">电话 / Tel <span className="text-red-500 ml-1">*</span></label>
                        <input type="text" placeholder="020-8905661" className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] text-gray-500">TIN (纳税人识别号)</label>
                        <input type="text" placeholder="189022989" className="w-full h-9 border border-gray-200 rounded px-3 text-sm focus:outline-none focus:border-blue-500" />
                      </div>
                    </div>
                    <div className="mt-8 flex justify-end space-x-3">
                      <button onClick={() => setModalType('import_parties')} className="px-6 py-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50">取消</button>
                      <button onClick={() => setModalType('none')} className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">保存</button>
                    </div>
                  </div>
                </>
              ) : modalType === 'attachments' ? (
                <>
                  <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center">
                      <Paperclip size={16} className="mr-2 text-blue-600" />
                      附件清单
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button className="flex items-center px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors">
                        <Download size={14} className="mr-1" />
                        批量下载
                      </button>
                      <button 
                        onClick={() => setModalType('none')}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        <X size={18} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {[
                        { name: '订舱委托书.pdf', size: '1.2MB', date: '2025-12-12' },
                        { name: '装箱清单.xlsx', size: '450KB', date: '2025-12-12' },
                        { name: '商业发票.pdf', size: '890KB', date: '2025-12-12' },
                      ].map((file, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors group">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-600">
                              <FileText size={16} />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-gray-800">{file.name}</div>
                              <div className="text-[10px] text-gray-400">{file.size} • {file.date}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="px-2 py-1 text-[10px] text-blue-600 hover:bg-blue-50 rounded border border-blue-100">预览</button>
                            <button className="px-2 py-1 text-[10px] text-blue-600 hover:bg-blue-50 rounded border border-blue-100">下载</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                    <h3 className="text-sm font-bold text-gray-800">
                      {modalType === 'plus2' ? '配舱详细信息' : modalType === 'plus5' ? '配舱详细信息（放舱）' : '截止时间详细信息'}
                    </h3>
                    <button onClick={() => setModalType('none')} className="text-gray-400 hover:text-gray-600">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-[12px] text-gray-500">
                        {modalType === 'plus5' && <th className="p-3 font-medium">S/O</th>}
                        <th className="p-3 font-medium">{modalType === 'plus5' || modalType === 'plus2_cutoff' ? '放船公司' : '船司'}</th>
                        <th className="p-3 font-medium">船名</th>
                        <th className="p-3 font-medium">航次</th>
                        {modalType === 'plus2_cutoff' ? (
                          <>
                            <th className="p-3 font-medium">截关时间</th>
                            <th className="p-3 font-medium">截单时间</th>
                            <th className="p-3 font-medium">截港时间</th>
                          </>
                        ) : (
                          <>
                            <th className="p-3 font-medium">ETD</th>
                            <th className="p-3 font-medium">ETA</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody className="text-[12px]">
                      {modalType === 'plus2' ? (
                        <>
                          <tr className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="p-3 text-gray-800">马士基 (MSK)</td>
                            <td className="p-3 text-gray-800">MSC ISABELLA</td>
                            <td className="p-3 text-gray-800">304W</td>
                            <td className="p-3 text-gray-800">2026-01-01 13:20</td>
                            <td className="p-3 text-gray-800">2026-01-20 08:00</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="p-3 text-gray-800">地中海航运 (MSC)</td>
                            <td className="p-3 text-gray-800">MSC GÜLSÜN</td>
                            <td className="p-3 text-gray-800">305W</td>
                            <td className="p-3 text-gray-800">2026-01-05 10:00</td>
                            <td className="p-3 text-gray-800">2026-01-25 14:00</td>
                          </tr>
                        </>
                      ) : modalType === 'plus5' ? (
                        <>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="p-3 text-gray-800 font-medium">SO{33236565 + i}</td>
                              <td className="p-3 text-gray-800">{i <= 2 ? '放船公司 A' : '放船公司 B'}</td>
                              <td className="p-3 text-gray-800">{i <= 2 ? 'MSC ISABELLA' : 'MSC GÜLSÜN'}</td>
                              <td className="p-3 text-gray-800">{i <= 2 ? '304W' : '305W'}</td>
                              <td className="p-3 text-gray-800">{i <= 2 ? '2026-01-01 13:20' : '2026-01-05 10:00'}</td>
                              <td className="p-3 text-gray-800">{i <= 2 ? '2026-01-20 08:00' : '2026-01-25 14:00'}</td>
                            </tr>
                          ))}
                        </>
                      ) : (
                        <>
                          {[1, 2].map((i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="p-3 text-gray-800">{i === 1 ? '放船公司 A' : '放船公司 B'}</td>
                              <td className="p-3 text-gray-800">{i === 1 ? 'MSC ISABELLA' : 'MSC GÜLSÜN'}</td>
                              <td className="p-3 text-gray-800">{i === 1 ? '304W' : '305W'}</td>
                              <td className="p-3 text-gray-800">2026-02-0{i} 10:00</td>
                              <td className="p-3 text-gray-800">2026-02-0{i} 12:00</td>
                              <td className="p-3 text-gray-800">2026-02-0{i} 14:00</td>
                            </tr>
                          ))}
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="pt-6 text-center">
                  <button 
                    onClick={() => setModalType('none')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
                  >
                    确定
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
</div>
);
}

function ShipmentDetailDrawer({ isOpen, onClose, shipmentId, activeStatusTab, setModalType }: { isOpen: boolean, onClose: () => void, shipmentId: number | null, activeStatusTab: string, setModalType: (type: 'none' | 'plus2' | 'plus5' | 'plus2_cutoff' | 'attachments' | 'import_parties' | 'add_party' | 'allocation_modal') => void }) {
  const [isSoEditable, setIsSoEditable] = useState(false);
  const [isContainerEditable, setIsContainerEditable] = useState(false);
  const [activeInnerTab, setActiveInnerTab] = useState('allocation');
  const [truckType, setTruckType] = useState<'头程' | '尾程'>('头程');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-40 flex justify-end overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full bg-gray-50 h-full flex shadow-2xl overflow-hidden"
          >
            {/* Sidebar */}
            <div className="w-72 bg-white border-r border-gray-200 flex flex-col">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-800">
                  {activeStatusTab === 'requirement' ? '需求单' : '订舱单'}
                </h3>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className={`p-3 rounded-lg border cursor-pointer transition-all ${i === 1 ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-100 hover:border-blue-200'}`}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        {activeStatusTab === 'booking' && <input type="checkbox" className="w-3 h-3 rounded border-gray-300" defaultChecked={i === 1} />}
                        <span className="text-[12px] font-medium text-gray-700">
                          {activeStatusTab === 'allocation' ? `放舱号：SO25121123-${i}` : '订舱号：265623232'}
                        </span>
                      </div>
                      <span className="text-[10px] text-green-600 bg-green-50 px-1 rounded">全部放舱</span>
                    </div>
                    <div className="text-[12px] text-gray-500 mb-1 flex items-center">
                      {activeStatusTab === 'allocation' ? '客户：XXX公司' : 'S/O号：SO25121123'} 
                      {activeStatusTab !== 'allocation' && <span className="ml-1 text-orange-500 font-bold text-[10px]">+5</span>}
                      {activeStatusTab === 'allocation' && <span className="ml-auto text-orange-500 font-bold text-[10px]">+5</span>}
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">订舱备注：这里是一段很长的备注</div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-gray-100 text-[12px] text-gray-500">
                共120条
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Header & Stepper */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-1">
                      {activeStatusTab === 'requirement' ? '海运舱位需求单' : 
                       activeStatusTab === 'allocation' ? (activeInnerTab === 'customer' ? '海运订舱单详情-客户' : '海运订舱单详情-配舱') : '新增海运订舱单'}
                    </h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      {activeStatusTab === 'allocation' ? (
                        <span className="text-xs text-gray-500">S/O号：S5662323266</span>
                      ) : (
                        <div className="flex items-center space-x-1">
                          <User size={14} className="text-blue-500" />
                          <span>KH01/林林景</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Stepper */}
                  <div className="flex justify-center flex-1 mx-8 bg-[#e2eafc] pt-6 pb-10 px-8 rounded-lg">
                    <div className="flex justify-between items-center w-full max-w-4xl relative">
                      {/* Background Line */}
                      <div className="absolute left-0 right-0 top-[7px] h-[2px] bg-gray-300" />
                      
                      {[
                        { label: '1.创建(11)', status: 'completed', subItems: [] },
                        { label: '2.配舱 (9/11)', status: 'completed', subItems: ['2.1 现舱 (9/9)', '2.2 新增订舱 (2/2)'] },
                        { label: '3.拖车 (3/3)', status: 'upcoming', subItems: ['3.1 拖车 (3/3)', '3.2 提空柜 (3/3)', '3.3 还重柜 (2/3)'] },
                        { label: '4.提单 (2/3)', status: 'upcoming', subItems: ['4.1 补料 (2/3)', '4.2 预配舱单 (2/3)', '4.3 签发 (2/3)', '4.4 签收 (2/3)'] },
                        { label: '5.运输中', status: 'upcoming', subItems: ['5.1 装船(x/y)', '5.2 已离港', '5.3 已到港'] },
                        { label: '6.尾程管理', status: 'upcoming', subItems: ['6.1 拖车(x/y)', '6.2 提重柜(x/y)', '6.3 还空柜(x/y)'] },
                        { label: '7.结算', status: 'upcoming', subItems: [] },
                        { label: '8.完成', status: 'upcoming', subItems: [] },
                      ].map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center relative group cursor-pointer z-10">
                        <div className={`w-4 h-4 rounded-full ${
                          step.status === 'completed' ? 'bg-blue-500' : 'bg-gray-300'
                        }`} />
                        <span className={`absolute top-6 whitespace-nowrap text-[12px] font-bold ${
                          step.status === 'completed' ? 'text-gray-800' : 'text-gray-600'
                        }`}>{step.label}</span>
                        
                        {/* Hover Sub-items */}
                        {step.subItems.length > 0 && (
                          <div className="absolute top-10 left-1/2 -translate-x-1/2 pt-2 hidden group-hover:block z-50">
                            <div className="bg-[#f5f5f5] rounded p-3 shadow-lg whitespace-nowrap min-w-[140px]">
                              <div className="relative">
                                <div className="absolute left-[5px] top-1.5 bottom-1.5 w-[1px] bg-gray-400" />
                                <div className="space-y-3 relative z-10">
                                  {step.subItems.map((sub, sIdx) => (
                                    <div key={sIdx} className="flex items-center space-x-2">
                                      <div className={`w-3 h-3 rounded-full ${step.status === 'completed' ? 'bg-blue-500' : 'bg-gray-400'}`} />
                                      <span className="text-xs text-gray-700">{sub}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    </div>
                  </div>

                  {activeStatusTab === 'allocation' && (
                    <button className="ml-4 px-3 py-1 border border-gray-200 rounded text-[12px] hover:bg-gray-50 text-gray-600">
                      导出订舱单
                    </button>
                  )}
                </div>

                {activeStatusTab === 'allocation' && (
                  <div className="flex items-center space-x-6 border-b border-gray-200">
                    {[
                      { id: 'allocation', label: '配舱 (3/6)' },
                      { id: 'customer', label: '客户A (2)' },
                      { id: 'mbl', label: 'M单1 (1)' }
                    ].map((t) => (
                      <button 
                        key={t.id} 
                        onClick={() => setActiveInnerTab(t.id)}
                        className={`pb-2 text-sm font-medium relative transition-colors ${activeInnerTab === t.id ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        {t.label}
                        {activeInnerTab === t.id && <motion.div layoutId="innerTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
                      </button>
                    ))}
                  </div>
                )}

                {/* Sections */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  {activeInnerTab === 'customer' ? (
                    <div className="space-y-6">
                      {/* 基本信息 */}
                      <div className="p-4 border-b border-gray-50">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-1 h-4 bg-blue-500 rounded-full" />
                            <h4 className="font-bold text-gray-800 flex items-center">
                              基本信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                            </h4>
                          </div>
                          <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">编辑</button>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                          <DetailField label="舱单分单号" value="HZ202308310001-1" />
                          <DetailField label="客户名称" value="深圳XX公司" />
                          <DetailField label="唛头" value="KV001" />
                          <DetailField label="相关人员" value="马飞飞" />
                          <DetailField label="收款方式" value="到付-10天" />
                          <DetailField label="配舱时间" value="2026-01-01" />
                          <DetailField label="订舱备注" value="--" />
                          <DetailField label="业务人员" value="李大钊" />
                        </div>
                      </div>

                      {/* 订舱信息 */}
                      <div className="p-4 border-b border-gray-50">
                        <div className="flex items-center space-x-2 mb-4">
                          <div className="w-1 h-4 bg-blue-500 rounded-full" />
                          <h4 className="font-bold text-gray-800 flex items-center">
                            订舱信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                          </h4>
                        </div>
                        <div className="overflow-x-auto mb-4">
                          <table className="w-full text-left border-collapse text-[11px]">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase">
                                <th className="p-2 font-medium">序号</th>
                                <th className="p-2 font-medium">ETD</th>
                                <th className="p-2 font-medium">ETA</th>
                                <th className="p-2 font-medium">航程天数</th>
                                <th className="p-2 font-medium">截单时间</th>
                                <th className="p-2 font-medium">柜型/对应参考价格</th>
                                <th className="p-2 font-medium">船期状态</th>
                                <th className="p-2 font-medium">舱位状态</th>
                                <th className="p-2 font-medium">放舱类型</th>
                                <th className="p-2 font-medium">截关时间</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-gray-50">
                                <td className="p-2">1</td>
                                <td className="p-2">2024-03-20 周一</td>
                                <td className="p-2">2024-03-20 周一</td>
                                <td className="p-2">40</td>
                                <td className="p-2">2024-03-20 周一</td>
                                <td className="p-2">40HQ/ 3,000.00USD <span className="text-orange-500 font-bold">+2</span></td>
                                <td className="p-2 text-green-600">有效</td>
                                <td className="p-2 text-green-600">可接</td>
                                <td className="p-2">即期</td>
                                <td className="p-2">2024-03-20 周一</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="grid grid-cols-3 gap-y-2 text-[11px] text-gray-600">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">截单时间：</span>
                            <span>2024-01-01 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">截关时间：</span>
                            <span>2024-01-01 周一 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">开闸时间：</span>
                            <span>2024-01-01 周一 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">ATD：</span>
                            <span>2024-01-01</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">ATA：</span>
                            <span>2024-01-01</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">目的港提柜日期：</span>
                            <span>2024-01-01 周一</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400">目的港还柜日期：</span>
                            <span>2024-01-01 周一</span>
                          </div>
                        </div>
                      </div>

                      {/* 作柜信息 */}
                      <div className="p-4 border-b border-gray-50">
                        <div className="flex items-center space-x-2 mb-4">
                          <div className="w-1 h-4 bg-blue-500 rounded-full" />
                          <h4 className="font-bold text-gray-800 flex items-center">
                            作柜信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                          </h4>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-[10px] whitespace-nowrap">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase">
                                <th className="p-2 font-medium">序号</th>
                                <th className="p-2 font-medium">柜型</th>
                                <th className="p-2 font-medium">柜号</th>
                                <th className="p-2 font-medium">封铅号</th>
                                <th className="p-2 font-medium">来源单号</th>
                                <th className="p-2 font-medium">预计装柜日期</th>
                                <th className="p-2 font-medium">货物类型</th>
                                <th className="p-2 font-medium">提单号</th>
                                <th className="p-2 font-medium">配货重</th>
                                <th className="p-2 font-medium">空载重</th>
                                <th className="p-2 font-medium">体积</th>
                                <th className="p-2 font-medium">提柜时间</th>
                                <th className="p-2 font-medium">提柜地点</th>
                                <th className="p-2 font-medium">还柜时间</th>
                                <th className="p-2 font-medium">还柜地点</th>
                                <th className="p-2 font-medium">MBL号</th>
                                <th className="p-2 font-medium">关联HBL号</th>
                                <th className="p-2 font-medium">提单签收状态</th>
                                <th className="p-2 font-medium">提重柜时间</th>
                                <th className="p-2 font-medium">还空柜时间</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[1, 2, 3, 4].map((i) => (
                                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                                  <td className="p-2">{i}</td>
                                  <td className="p-2">20GP</td>
                                  <td className="p-2">123565537</td>
                                  <td className="p-2">DOS20240401</td>
                                  <td className="p-2">DOS20240401</td>
                                  <td className="p-2">2026-01-01</td>
                                  <td className="p-2">普货</td>
                                  <td className="p-2">21454448484</td>
                                  <td className="p-2">50KG</td>
                                  <td className="p-2">50KG</td>
                                  <td className="p-2">40m³</td>
                                  <td className="p-2">2024-01-01 周一</td>
                                  <td className="p-2">广州</td>
                                  <td className="p-2">2024-01-01</td>
                                  <td className="p-2">珠海</td>
                                  <td className="p-2">357646858679</td>
                                  <td className="p-2">5346464765865</td>
                                  <td className="p-2 text-green-600">已签收</td>
                                  <td className="p-2">2026-01-01 13:00</td>
                                  <td className="p-2">2026-01-01 13:00</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* 拖车信息 */}
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-1 h-4 bg-blue-500 rounded-full" />
                            <h4 className="font-bold text-gray-800 flex items-center">
                              拖车信息（柜号：123565898、12364672478） <ChevronDown size={14} className="ml-1 text-gray-400" />
                            </h4>
                          </div>
                          <button className="px-3 py-1 border border-gray-200 rounded text-xs text-gray-600 hover:bg-gray-50">导出拖车委托单</button>
                        </div>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <DetailField label="拖车类型" value="头程" />
                          <DetailField label="拖车公司" value="满满车队" />
                          <DetailField label="联系人/电话" value="--" />
                          <DetailField label="到付" value="--" />
                          <DetailField label="司机电话" value="--" />
                          <DetailField label="车牌号/白牌号" value="-- / --" />
                          <DetailField label="车型" value="--" />
                          <DetailField label="柜号/封签号" value="AAAA/CX1323" />
                          <DetailField label="拖车备注" value="--" />
                          <DetailField label="附件" value={<div className="flex items-center text-blue-600 cursor-pointer"><Paperclip size={12} className="mr-1" /> 2</div>} />
                        </div>
                        <div className="space-y-2 border-t border-gray-50 pt-4">
                          <div className="grid grid-cols-3 text-[11px]">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">装箱地点1：</span>
                              <span>宁波集港物流园</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">联系人/电话：</span>
                              <span>张三/135600232131</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">装柜时间：</span>
                              <span>2025-12-30 00 : 12</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 text-[11px]">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">装箱地点2：</span>
                              <span>义乌集港物流园</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">联系人/电话：</span>
                              <span>张三/135600232131</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-400">装柜时间：</span>
                              <span>2025-12-30 00 : 12</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Footer Actions for Customer Tab */}
                      <div className="p-4 bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <span className="text-blue-600 font-bold text-sm cursor-pointer hover:underline">MBL号：123456</span>
                          <span className="text-gray-600 text-sm cursor-pointer hover:text-blue-600">分单-A</span>
                          <span className="text-gray-600 text-sm cursor-pointer hover:text-blue-600">分单-B</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button className="px-4 py-1.5 border border-gray-200 rounded text-sm text-gray-600 hover:bg-white">下载预配舱单</button>
                          <button className="px-4 py-1.5 border border-gray-200 rounded text-sm text-gray-600 hover:bg-white">下载补料</button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* 基本信息 / 委托信息 */}
                      <div className="p-4 border-b border-gray-50">
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-1 h-4 bg-blue-500 rounded-full" />
                      <h4 className="font-bold text-gray-800 flex items-center">
                        {activeStatusTab === 'allocation' ? '基本信息' : '委托信息'} <ChevronDown size={14} className="ml-1 text-gray-400" />
                      </h4>
                    </div>
                    {activeStatusTab === 'allocation' ? (
                      <div className="grid grid-cols-4 gap-4">
                        <DetailField label="订舱单编码" value="HZ202308310001" />
                        <DetailField label="放舱公司" value="广州鼎尚有限公司" />
                        <DetailField label="出单方式" value="正文" />
                        <DetailField label="相关人员" value="马飞飞" />
                        <DetailField label="booking No." value="--" />
                        <DetailField label="收款方式" value="到付-10天" />
                        <DetailField label="订舱时间" value="2026-01-01" />
                        <DetailField label="合约号" value="165232325656" />
                        <DetailField label="货物类型" value="--" />
                        <DetailField label="预计装货日期" value="--" />
                        <DetailField label="订舱凭证" value={<span className="text-blue-600 cursor-pointer">订单凭证.PNG</span>} />
                        <DetailField label="订舱备注" value="--" />
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-4">
                        <DetailField label="委托人(客户)" value="大周电力" required />
                        <DetailField label="联系人/电话" value="张三 / 13562323641" />
                        <DetailField label="业务员/相关人员" value="ZS / LS" />
                        <DetailField label="业务委托日期" value="2024-01-01 周一" />
                        <DetailField label="业务类型" value="FOB" />
                        <DetailField label="来源订单" value="主单号" />
                        <DetailField label="货物类型" value="普货" />
                        <DetailField label="业务备注" value="委托单操作时的备注" />
                      </div>
                    )}
                  </div>

                  {/* 订舱信息 */}
                  <div className="p-4 border-b border-gray-50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-1 h-4 bg-blue-500 rounded-full" />
                        <h4 className="font-bold text-gray-800 flex items-center">
                          订舱信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                        </h4>
                      </div>
                      <div className="flex items-center space-x-2">
                        {activeStatusTab !== 'allocation' && <span className="text-[11px] text-gray-400">配舱完成时间：2024-01-01 10:30:20</span>}
                        {activeStatusTab === 'booking' && (
                          <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 border border-blue-200 text-blue-600 rounded text-[12px] hover:bg-blue-50 flex items-center">
                              <Sparkles size={14} className="mr-1" /> 智能识别
                            </button>
                            <button className="px-3 py-1 bg-blue-600 text-white rounded text-[12px] hover:bg-blue-700 flex items-center">
                              <Plus size={14} className="mr-1" /> 选择船期表
                            </button>
                          </div>
                        )}
                        {activeStatusTab === 'requirement' && (
                          <>
                            <button className="px-3 py-1 border border-gray-200 rounded text-[12px] hover:bg-gray-50">订舱</button>
                            <button className="px-3 py-1 border border-gray-200 rounded text-[12px] hover:bg-gray-50">配舱</button>
                          </>
                        )}
                      </div>
                    </div>

                    {activeStatusTab === 'allocation' ? (
                      <div className="space-y-4">
                        <div className="border border-gray-100 rounded-lg overflow-hidden">
                          <table className="w-full text-[11px] text-left border-collapse">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500">
                                <th className="p-2 font-medium">序号</th>
                                <th className="p-2 font-medium">船名</th>
                                <th className="p-2 font-medium">航次</th>
                                <th className="p-2 font-medium">航线</th>
                                <th className="p-2 font-medium">船司</th>
                                <th className="p-2 font-medium">ETD</th>
                                <th className="p-2 font-medium">ETA</th>
                                <th className="p-2 font-medium">中转港</th>
                                <th className="p-2 font-medium">航程天数</th>
                                <th className="p-2 font-medium">柜型/参考价格</th>
                                <th className="p-2 font-medium">船期状态</th>
                                <th className="p-2 font-medium">船位状态</th>
                                <th className="p-2 font-medium">放舱类型</th>
                                <th className="p-2 font-medium">附加服务</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-gray-50 hover:bg-gray-50/50">
                                <td className="p-2">1</td>
                                <td className="p-2">东方之星号</td>
                                <td className="p-2">AA</td>
                                <td className="p-2">A港-B港</td>
                                <td className="p-2">--</td>
                                <td className="p-2">2026-01-01 周一</td>
                                <td className="p-2">2026-01-01 周一</td>
                                <td className="p-2">C港</td>
                                <td className="p-2">7</td>
                                <td className="p-2">
                                  <div className="flex flex-col">
                                    <span>40HQ/ 3,000.00USD <span className="text-orange-500">+2</span></span>
                                  </div>
                                </td>
                                <td className="p-2"><span className="text-green-600 bg-green-50 px-1 rounded">有效</span></td>
                                <td className="p-2"><span className="text-white bg-red-500 px-1 rounded">爆仓</span></td>
                                <td className="p-2">即期</td>
                                <td className="p-2">--</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="grid grid-cols-4 gap-x-4 gap-y-2 text-[11px]">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">截单时间：</span>
                            <span className="text-gray-700">2024-01-01 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">截关时间：</span>
                            <span className="text-gray-700">2024-01-01 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">开闸日期：</span>
                            <span className="text-gray-700">2024-01-01 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">开始时间：</span>
                            <span className="text-gray-700">2024-01-01 13:25</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">ATD：</span>
                            <span className="text-gray-700">2024-01-01</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-400 w-20">ATA：</span>
                            <span className="text-gray-700">2024-01-01</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-x-4 gap-y-3">
                        <DetailField label="订舱单编码" value="YWHL20251222" required />
                        <DetailField label="始发港/目的港" value="EVER FIT / EVER FIT" required />
                        <DetailField label="预计装货日期" value="2024-01-01 周一" required />
                        <DetailField label="ETA" value="2024-01-01 周一" />
                        <DetailField label="ETD" value="2024-01-01 周一" />
                        <DetailField label="船名/航次" value="EVER FIT / EVER FIT" />
                        <DetailField label="船公司" value="EVER FIT" />
                        <DetailField label="卸货港/中转港" value="EVER FIT / EVER FIT" />
                        <DetailField label="开航时间" value="2024-01-01 10:30:20" />
                        <DetailField label="截单" value="2024-01-01 10:30:20" />
                        <DetailField label="截关" value="2024-01-01 10:30:20" />
                        <DetailField label="航程天数" value="13" />
                        <DetailField label="开舱时间" value="2024-01-01 10:30:20" />
                        <DetailField label="放舱公司" value="EVER FIT" />
                        <DetailField label="付款方式" value="到付 10 天" />
                        <DetailField label="出单方式" value="电放" />
                        <DetailField label="ATA" value="2024-01-01 周一" />
                        <DetailField label="ATD" value="2024-01-01 周一" />
                        <DetailField label="订舱备注" value="" placeholder={activeStatusTab === 'requirement' ? "" : "请输入"} />
                      </div>
                    )}
                    
                    {/* Container Table (Requirement/Booking only) */}
                    {activeStatusTab !== 'allocation' && (
                      <div className="mt-6">
                        <div className="flex items-center space-x-4 mb-2 text-[12px]">
                          <span className="font-bold text-gray-700">柜型柜量</span>
                          <span className="text-gray-500">40HQ* 2</span>
                          <span className="text-gray-500">20GP* 1</span>
                        </div>
                        <div className="border border-gray-100 rounded-lg overflow-hidden">
                          <table className="w-full text-[11px] text-left border-collapse">
                            <thead>
                              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500">
                                <th className="p-2 font-medium">序号</th>
                                <th className="p-2 font-medium">
                                  <div className="flex items-center space-x-1">
                                    <span>S/O号</span>
                                    {activeStatusTab === 'booking' && (
                                      <div 
                                        onClick={() => setIsSoEditable(!isSoEditable)}
                                        className={`w-6 h-3 rounded-full relative cursor-pointer transition-colors ${isSoEditable ? 'bg-blue-600' : 'bg-gray-300'}`}
                                      >
                                        <div className={`absolute top-0.5 w-2 h-2 bg-white rounded-full transition-all ${isSoEditable ? 'right-0.5' : 'left-0.5'}`} />
                                      </div>
                                    )}
                                  </div>
                                </th>
                                <th className="p-2 font-medium">
                                  <div className="flex items-center space-x-1">
                                    <span>柜型</span>
                                    {activeStatusTab === 'booking' && (
                                      <div 
                                        onClick={() => setIsContainerEditable(!isContainerEditable)}
                                        className={`w-6 h-3 rounded-full relative cursor-pointer transition-colors ${isContainerEditable ? 'bg-blue-600' : 'bg-gray-300'}`}
                                      >
                                        <div className={`absolute top-0.5 w-2 h-2 bg-white rounded-full transition-all ${isContainerEditable ? 'right-0.5' : 'left-0.5'}`} />
                                      </div>
                                    )}
                                  </div>
                                </th>
                                <th className="p-2 font-medium">柜号</th>
                                <th className="p-2 font-medium">封签号</th>
                                <th className="p-2 font-medium">
                                  <div className="flex items-center space-x-1">
                                    <span>提单号</span>
                                    {activeStatusTab === 'booking' && (
                                      <button className="flex items-center space-x-0.5 p-0.5 hover:bg-gray-200 rounded transition-colors text-blue-600" title="复制填充">
                                        <span className="text-[10px] font-normal">复制填充</span>
                                        <ArrowDown size={12} />
                                      </button>
                                    )}
                                  </div>
                                </th>
                                <th className="p-2 font-medium">重量</th>
                                <th className="p-2 font-medium">体积</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[1, 2].map((i) => (
                                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                                  <td className="p-2">{i}</td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      defaultValue="SO1131313131" 
                                      disabled={activeStatusTab === 'requirement' || !isSoEditable}
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                  <td className="p-2">
                                    <select 
                                      className="bg-transparent border-none p-0 focus:ring-0 disabled:text-gray-500 disabled:opacity-100 disabled:bg-transparent disabled:cursor-not-allowed"
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable}
                                    >
                                      <option>20GP</option>
                                      <option selected>40HQ</option>
                                    </select>
                                  </td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      placeholder={activeStatusTab === 'booking' && isContainerEditable ? "请输入" : ""} 
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable} 
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      placeholder={activeStatusTab === 'booking' && isContainerEditable ? "请输入" : ""} 
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable} 
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      placeholder={activeStatusTab === 'booking' && isContainerEditable ? "请输入" : ""} 
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable} 
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      placeholder={activeStatusTab === 'booking' && isContainerEditable ? "请输入" : ""} 
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable} 
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                  <td className="p-2">
                                    <input 
                                      type="text" 
                                      placeholder={activeStatusTab === 'booking' && isContainerEditable ? "请输入" : ""} 
                                      disabled={activeStatusTab === 'requirement' || !isContainerEditable} 
                                      className="bg-transparent border-none p-0 w-full focus:ring-0 disabled:text-gray-500 disabled:bg-transparent disabled:cursor-not-allowed" 
                                    />
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {activeStatusTab === 'booking' && (
                          <div className="mt-4">
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {activeStatusTab === 'allocation' && (
                    <div className="p-4 border-b border-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-1 h-4 bg-blue-500 rounded-full" />
                          <h4 className="font-bold text-gray-800 flex items-center">
                            配舱信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                          </h4>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2 text-[11px]">
                            <span className="text-gray-400">柜型柜量</span>
                            <span className="text-gray-700 font-medium">40HQ* 2</span>
                            <span className="text-gray-700 font-medium">20GP* 1</span>
                          </div>
                          <button 
                            onClick={() => setModalType('allocation_modal')}
                            className="px-3 py-1 border border-gray-200 rounded text-[12px] hover:bg-gray-50 text-gray-600"
                          >
                            配舱
                          </button>
                        </div>
                      </div>
                      <div className="border border-gray-100 rounded-lg overflow-x-auto">
                        <table className="w-full text-[10px] text-left border-collapse min-w-[1200px]">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500">
                              <th className="p-2 font-medium">序号</th>
                              <th className="p-2 font-medium">客户</th>
                              <th className="p-2 font-medium">业务单号</th>
                              <th className="p-2 font-medium">柜型</th>
                              <th className="p-2 font-medium">柜号</th>
                              <th className="p-2 font-medium">封签号</th>
                              <th className="p-2 font-medium">提单号</th>
                              <th className="p-2 font-medium">配货重</th>
                              <th className="p-2 font-medium">体积</th>
                              <th className="p-2 font-medium">唛头</th>
                              <th className="p-2 font-medium">配舱状态</th>
                              <th className="p-2 font-medium">做柜状态</th>
                              <th className="p-2 font-medium">补料状态</th>
                              <th className="p-2 font-medium">预配舱单状态</th>
                              <th className="p-2 font-medium">提单签收状态</th>
                              <th className="p-2 font-medium">提重柜日期</th>
                              <th className="p-2 font-medium">还空柜日期</th>
                              <th className="p-2 font-medium">备注</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[1, 2, 3, 4, 5].map((i) => (
                              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                                <td className="p-2">{i}</td>
                                <td className="p-2">{i === 1 ? '--' : 'BBBA客户'}</td>
                                <td className="p-2">{i === 1 ? '--' : '45364758'}</td>
                                <td className="p-2">20GP</td>
                                <td className="p-2">{i === 1 ? '--' : '454454'}</td>
                                <td className="p-2">{i === 1 ? '--' : '454454'}</td>
                                <td className="p-2">{i === 1 ? '--' : '55555'}</td>
                                <td className="p-2">{i === 1 ? '--' : '500KG'}</td>
                                <td className="p-2">{i === 1 ? '--' : '28CBM'}</td>
                                <td className="p-2">{i === 1 ? '--' : 'AA'}</td>
                                <td className="p-2"><span className="text-green-600">已配舱</span></td>
                                <td className="p-2"><span className={i === 3 ? 'text-red-500' : 'text-green-600'}>{i === 3 ? '做柜中' : '已做柜'}</span></td>
                                <td className="p-2"><span className="text-green-600">已补料</span></td>
                                <td className="p-2"><span className="text-green-600">已预配</span></td>
                                <td className="p-2"><span className="text-green-600">已签收</span></td>
                                <td className="p-2">--</td>
                                <td className="p-2">--</td>
                                <td className="p-2">--</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activeStatusTab === 'booking' && (
                    <>
                      {/* 收/发/通信息 (Cargo Info) */}
                      <div className="p-4 border-b border-gray-50">
                        <div className="flex items-center space-x-2 mb-4">
                          <div className="w-1 h-4 bg-blue-500 rounded-full" />
                          <h4 className="font-bold text-gray-800 flex items-center">
                            收/发/通信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                          </h4>
                          <button 
                            onClick={() => setModalType('import_parties')}
                            className="ml-auto px-3 py-1 bg-blue-600 text-white rounded text-[12px] hover:bg-blue-700"
                          >
                            引用收/发/通信息
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { title: '发货人', color: 'blue', icon: '发' },
                            { title: '收货人', color: 'blue', icon: '收' },
                            { title: '通知人', color: 'blue', icon: '通' }
                          ].map((card, idx) => (
                            <div key={idx} className="border border-gray-100 rounded-lg p-3 bg-white shadow-sm relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-8 h-8 opacity-10">
                                <FileText size={32} className="text-blue-600" />
                              </div>
                              <div className="flex items-center space-x-2 mb-2">
                                <div className={`w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-[10px] font-bold`}>{card.icon}</div>
                                <span className="text-[12px] font-bold text-gray-700">{card.title}</span>
                              </div>
                              <div className="text-[11px] text-gray-500 space-y-1">
                                <p className="font-medium text-gray-700">Guangzhou Tesla Trading Co., Ltd.</p>
                                <p>5.Room E98,3105,No.76,Huan Avenue East, Yuexiu District, Guangzhou</p>
                                <p>Lily@163.com</p>
                                <p>TEL: 020-8905661</p>
                                <p>TIN: 189022989</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center space-x-2">
                          <span className="text-[11px] text-gray-500 whitespace-nowrap">订舱货物描述：</span>
                          <input 
                            type="text" 
                            placeholder="请输入" 
                            className="flex-1 h-8 border border-gray-200 rounded px-2 text-[12px] focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* 拖车信息 (Trucking only) */}
                  {activeStatusTab === 'booking' && (
                    <div className="p-4 bg-orange-50/30 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-1 h-4 bg-blue-500 rounded-full" />
                          <h4 className="font-bold text-gray-800">拖车信息</h4>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[12px] text-gray-500">是否拖车</span>
                          <div className="w-8 h-4 bg-blue-600 rounded-full relative cursor-pointer">
                            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="flex-1 space-y-3">
                          {/* Row 1 */}
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">拖车类型：</span>
                              <div className="flex items-center space-x-3">
                                <label className="flex items-center space-x-1 text-[11px] text-gray-700 cursor-pointer">
                                  <input 
                                    type="radio" 
                                    name="truckType" 
                                    checked={truckType === '头程'} 
                                    onChange={() => setTruckType('头程')}
                                    className="w-3 h-3 text-blue-600" 
                                  />
                                  <span>头程</span>
                                </label>
                                <label className="flex items-center space-x-1 text-[11px] text-gray-700 cursor-pointer">
                                  <input 
                                    type="radio" 
                                    name="truckType" 
                                    checked={truckType === '尾程'} 
                                    onChange={() => setTruckType('尾程')}
                                    className="w-3 h-3 text-blue-600" 
                                  />
                                  <span>尾程</span>
                                </label>
                              </div>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">拖车公司：</span>
                              <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                <option>满满车队</option>
                              </select>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">联系人/电话：</span>
                              <div className="flex-1 flex items-center space-x-1">
                                <input type="text" value="张三" className="w-1/3 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                <span className="text-gray-400">/</span>
                                <input type="text" value="13562323641" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                              </div>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">付款方式：</span>
                              <div className="flex-1 flex items-center space-x-1">
                                <select className="w-1/3 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                  <option>到付</option>
                                </select>
                                <input type="text" value="10" className="w-1/4 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                <span className="text-[11px] text-gray-500">天</span>
                              </div>
                            </div>
                          </div>

                          {/* Row 2 */}
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">司机电话：</span>
                              <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                <option>刘某 13809662540</option>
                              </select>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              {truckType === '头程' ? (
                                <>
                                  <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">车牌号/白牌号：</span>
                                  <div className="flex-1 flex items-center space-x-1">
                                    <input type="text" value="浙B2K800" className="w-1/2 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                    <span className="text-gray-400">/</span>
                                    <input type="text" value="1053594" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                  </div>
                                </>
                              ) : (
                                <>
                                  <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">车牌号：</span>
                                  <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                    <option>浙B2K800</option>
                                  </select>
                                </>
                              )}
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">车型：</span>
                              <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                <option>请选择</option>
                              </select>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">拖车备注：</span>
                              <input type="text" placeholder="请输入" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                            </div>
                          </div>

                          {/* Row 3 (Tail-end specific) */}
                          {truckType === '尾程' && (
                            <div className="grid grid-cols-12 gap-2 items-center">
                              <div className="col-span-3 flex items-center space-x-2">
                                <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">提重柜时间：</span>
                                <div className="flex-1 relative">
                                  <input type="text" value="2025-12-30 00 : 12" className="w-full h-7 text-[11px] border border-gray-200 rounded px-1 pr-6" />
                                  <Calendar size={12} className="absolute right-1.5 top-1.5 text-gray-400" />
                                </div>
                              </div>
                              <div className="col-span-3 flex items-center space-x-2">
                                <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">还空柜时间：</span>
                                <div className="flex-1 relative">
                                  <input type="text" value="2025-12-30 00 : 12" className="w-full h-7 text-[11px] border border-gray-200 rounded px-1 pr-6" />
                                  <Calendar size={12} className="absolute right-1.5 top-1.5 text-gray-400" />
                                </div>
                              </div>
                              <div className="col-span-3 flex items-center space-x-2">
                                <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">柜号/封铅号：</span>
                                <div className="flex-1 flex items-center space-x-1">
                                  <input type="text" value="1053963" className="w-1/2 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                  <span className="text-gray-400">/</span>
                                  <input type="text" value="1053594" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                </div>
                              </div>
                              <div className="col-span-3 flex items-center space-x-2">
                                <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">附件：</span>
                                <button className="px-3 h-7 bg-orange-500 text-white rounded text-[11px] hover:bg-orange-600">上传附件</button>
                              </div>
                            </div>
                          )}

                          {/* Loading Point 1 */}
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">装箱地点1：</span>
                              <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                <option>宁波集港物流园</option>
                              </select>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">联系人/电话：</span>
                              <div className="flex-1 flex items-center space-x-1">
                                <input type="text" value="张三" className="w-1/3 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                <span className="text-gray-400">/</span>
                                <input type="text" value="13562323641" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                              </div>
                            </div>
                            <div className="col-span-4 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">装柜时间：</span>
                              <div className="flex-1 flex items-center space-x-2">
                                <input type="checkbox" checked className="w-3 h-3 text-blue-600 rounded" />
                                <div className="flex-1 relative">
                                  <input type="text" value="2025-12-30 00 : 12" className="w-full h-7 text-[11px] border border-gray-200 rounded px-1 pr-6" />
                                  <Calendar size={12} className="absolute right-1.5 top-1.5 text-gray-400" />
                                </div>
                              </div>
                            </div>
                            <div className="col-span-2 flex items-center space-x-1 pl-2">
                              <button className="p-1 border border-gray-200 rounded bg-white hover:bg-gray-50"><Plus size={12} className="text-gray-600" /></button>
                              <button className="p-1 border border-gray-200 rounded bg-white hover:bg-gray-50"><Trash2 size={12} className="text-gray-600" /></button>
                            </div>
                          </div>

                          {/* Loading Point 2 */}
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">装箱地点2：</span>
                              <select className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1 bg-white">
                                <option>宁波集港物流园</option>
                              </select>
                            </div>
                            <div className="col-span-3 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">联系人/电话：</span>
                              <div className="flex-1 flex items-center space-x-1">
                                <input type="text" value="张三" className="w-1/3 h-7 text-[11px] border border-gray-200 rounded px-1" />
                                <span className="text-gray-400">/</span>
                                <input type="text" value="13562323641" className="flex-1 h-7 text-[11px] border border-gray-200 rounded px-1" />
                              </div>
                            </div>
                            <div className="col-span-4 flex items-center space-x-2">
                              <span className="text-[11px] text-gray-500 whitespace-nowrap w-20 text-right">装柜时间：</span>
                              <div className="flex-1 flex items-center space-x-2">
                                <input type="checkbox" checked className="w-3 h-3 text-blue-600 rounded" />
                                <div className="flex-1 relative">
                                  <input type="text" value="2025-12-30 00 : 12" className="w-full h-7 text-[11px] border border-gray-200 rounded px-1 pr-6" />
                                  <Calendar size={12} className="absolute right-1.5 top-1.5 text-gray-400" />
                                </div>
                              </div>
                            </div>
                            <div className="col-span-2 flex items-center space-x-1 pl-2">
                              <button className="p-1 border border-gray-200 rounded bg-white hover:bg-gray-50"><Plus size={12} className="text-gray-600" /></button>
                              <button className="p-1 border border-gray-200 rounded bg-white hover:bg-gray-50"><Trash2 size={12} className="text-gray-600" /></button>
                            </div>
                          </div>
                        </div>

                        {/* Far Right Buttons */}
                        <div className="flex flex-col items-center space-y-2 pt-1 min-w-[40px]">
                          {truckType === '头程' ? (
                            <>
                              <button className="p-1.5 border border-gray-200 rounded bg-white hover:bg-gray-50"><Plus size={14} className="text-gray-600" /></button>
                              <button className="p-1.5 border border-gray-200 rounded bg-white hover:bg-gray-50"><Trash2 size={14} className="text-gray-600" /></button>
                            </>
                          ) : (
                            <>
                              <button className="p-1.5 border border-gray-200 rounded bg-white hover:bg-gray-50"><Trash2 size={14} className="text-gray-600" /></button>
                              <span className="text-[11px] text-blue-500 cursor-pointer hover:underline pt-2">收起</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStatusTab === 'requirement' && (
                    /* 跟单信息 */
                    <div className="p-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <div className="w-1 h-4 bg-blue-500 rounded-full" />
                        <h4 className="font-bold text-gray-800 flex items-center">
                          跟单信息 <ChevronDown size={14} className="ml-1 text-gray-400" />
                          <Settings size={14} className="ml-2 text-blue-500 cursor-pointer" />
                          <span className="ml-1 text-[11px] text-blue-500 font-normal cursor-pointer">配置跟单要求</span>
                        </h4>
                      </div>
                      <div className="flex items-center space-x-8 text-[12px]">
                        <span className="text-gray-500">跟单要求：</span>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                          <span className="text-gray-700">清单+提单确认是否发国外</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                          <span className="text-gray-700">国外确认</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                          <span className="text-gray-700">最终确认是否发代理</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Buttons */}
              {activeStatusTab === 'booking' && (
                <div className="p-4 border-t border-gray-100 bg-white flex justify-center space-x-3">
                  <button onClick={onClose} className="px-10 py-2 border border-gray-200 rounded text-sm hover:bg-gray-50">取消</button>
                  <button className="px-10 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">保存草稿</button>
                  <button className="px-10 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">确认订舱</button>
                </div>
              )}
              {activeStatusTab === 'allocation' && (
                <div className="p-4 border-t border-gray-100 bg-white flex justify-center">
                  <button onClick={onClose} className="px-20 py-1.5 border border-gray-200 rounded text-sm hover:bg-gray-50 text-gray-600">
                    返回
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DetailField({ label, value, required, placeholder }: { label: string, value: string, required?: boolean, placeholder?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-[11px] text-gray-500 flex items-center">
        {required && <span className="text-red-500 mr-1">*</span>}
        {label}：
      </label>
      <div className="relative">
        <input 
          type="text" 
          readOnly 
          value={value} 
          placeholder={placeholder}
          className="w-full bg-gray-50 border border-gray-200 rounded px-2 py-1.5 text-[12px] text-gray-800 focus:outline-none"
        />
        {label.includes('日期') || label.includes('时间') || label.includes('截关') || label.includes('截单') ? (
          <Calendar size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
        ) : label.includes('港') || label.includes('人') || label.includes('类型') || label.includes('方式') || label.includes('公司') ? (
          <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
        ) : null}
      </div>
    </div>
  );
}
