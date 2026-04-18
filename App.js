import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Users, Package, DollarSign, Search, ShoppingCart, LogOut, Printer, BarCode3, Settings, Eye, EyeOff, Download, X } from 'lucide-react';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cart, setCart] = useState([]);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', username: '', password: '', role: 'cashier' });
  const [showPassword, setShowPassword] = useState({});

  // Load data from localStorage on mount
  const [inventory, setInventory] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);

  useEffect(() => {
    // Initialize data from localStorage
    const savedInventory = localStorage.getItem('inventory') ? JSON.parse(localStorage.getItem('inventory')) : [
      { id: 1, name: 'iPhone 15 Case', price: 25, stock: 45, category: 'Cases', barcode: '1001' },
      { id: 2, name: 'USB-C Cable', price: 12, stock: 120, category: 'Cables', barcode: '1002' },
      { id: 3, name: 'Screen Protector', price: 8, stock: 200, category: 'Protectors', barcode: '1003' },
      { id: 4, name: 'Wireless Charger', price: 35, stock: 32, category: 'Chargers', barcode: '1004' },
      { id: 5, name: 'Phone Stand', price: 15, stock: 78, category: 'Accessories', barcode: '1005' },
      { id: 6, name: 'Tempered Glass 9H', price: 10, stock: 156, category: 'Protectors', barcode: '1006' },
    ];
    
    const savedCustomers = localStorage.getItem('customers') ? JSON.parse(localStorage.getItem('customers')) : [
      { id: 1, name: 'John Owusu', phone: '+233 501 234 567', email: 'john@example.com', purchases: 5 },
      { id: 2, name: 'Ama Boateng', phone: '+233 502 345 678', email: 'ama@example.com', purchases: 3 },
      { id: 3, name: 'Kwesi Mensah', phone: '+233 503 456 789', email: 'kwesi@example.com', purchases: 8 },
    ];

    const savedStaff = localStorage.getItem('staff') ? JSON.parse(localStorage.getItem('staff')) : [
      { id: 1, name: 'Admin User', username: 'admin', password: 'admin', role: 'admin' },
      { id: 2, name: 'John Cashier', username: 'john', password: '1234', role: 'cashier' },
    ];

    setInventory(savedInventory);
    setCustomers(savedCustomers);
    setStaff(savedStaff);
    setSalesHistory(localStorage.getItem('salesHistory') ? JSON.parse(localStorage.getItem('salesHistory')) : []);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
  }, [salesHistory]);

  // Login handler
  const handleLogin = () => {
    const user = staff.find(s => s.username === loginForm.username && s.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setLoginForm({ username: '', password: '' });
    } else {
      alert('Invalid credentials. Try admin/admin or john/1234');
    }
  };

  // Barcode scanning
  const handleBarcodeSubmit = () => {
    if (!barcodeInput.trim()) return;
    const product = inventory.find(p => p.barcode === barcodeInput);
    if (product) {
      addToCart(product);
      setBarcodeInput('');
    } else {
      alert('Product not found');
      setBarcodeInput('');
    }
  };

  // Add to cart
  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      if (existing.qty < item.stock) {
        setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      } else {
        alert('Insufficient stock');
      }
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) removeFromCart(id);
    else setCart(cart.map(c => c.id === id ? { ...c, qty } : c));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = cartTotal * 0.15;
  const totalWithTax = cartTotal + tax;

  // Complete sale
  const completeSale = () => {
    const receipt = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      cashier: currentUser.name,
      items: cart,
      subtotal: cartTotal,
      tax: tax,
      total: totalWithTax,
    };

    // Update inventory
    const updatedInventory = inventory.map(item => {
      const cartItem = cart.find(c => c.id === item.id);
      return cartItem ? { ...item, stock: item.stock - cartItem.qty } : item;
    });
    setInventory(updatedInventory);

    // Add to sales history
    setSalesHistory([...salesHistory, receipt]);
    
    setLastReceipt(receipt);
    setShowReceipt(true);
    setCart([]);
  };

  // Add staff member
  const addStaffMember = () => {
    if (!newStaff.name || !newStaff.username || !newStaff.password) {
      alert('Please fill all fields');
      return;
    }
    const staffMember = { ...newStaff, id: Date.now() };
    setStaff([...staff, staffMember]);
    setNewStaff({ name: '', username: '', password: '', role: 'cashier' });
    setShowStaffForm(false);
  };

  // Print receipt
  const printReceipt = () => {
    window.print();
  };

  // Download receipt as text
  const downloadReceipt = () => {
    if (!lastReceipt) return;
    let content = `PHONE ACCESSORIES SHOP\n`;
    content += `================================\n`;
    content += `Receipt #${lastReceipt.id}\n`;
    content += `Date: ${lastReceipt.date}\n`;
    content += `Cashier: ${lastReceipt.cashier}\n`;
    content += `================================\n\n`;
    
    lastReceipt.items.forEach(item => {
      content += `${item.name}\n`;
      content += `  ₵${item.price} x ${item.qty} = ₵${(item.price * item.qty).toFixed(2)}\n`;
    });
    
    content += `\n================================\n`;
    content += `Subtotal: ₵${lastReceipt.subtotal.toFixed(2)}\n`;
    content += `Tax (15%): ₵${lastReceipt.tax.toFixed(2)}\n`;
    content += `TOTAL: ₵${lastReceipt.total.toFixed(2)}\n`;
    content += `================================\n`;
    content += `Thank you for your purchase!\n`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `receipt_${lastReceipt.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Login screen
  if (!currentUser) {
    return (
      <div style={{ background: 'linear-gradient(135deg, #E6F1FB 0%, #B5D4F4 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '0.5px solid #e0e0e0', width: '100%', maxWidth: '360px', boxShadow: '0 4px 6px rgba(0,0,0,0.07)' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '500', margin: '0 0 1.5rem 0', textAlign: 'center', color: '#333' }}>📱 Phone Accessories</h1>
          <p style={{ fontSize: '14px', color: '#666', textAlign: 'center', marginBottom: '2rem' }}>Sales Management System</p>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Username</label>
            <input 
              type="text" 
              value={loginForm.username}
              onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="admin" 
              style={{ width: '100%', padding: '10px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} 
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Password</label>
            <input 
              type="password" 
              value={loginForm.password}
              onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="••••••" 
              style={{ width: '100%', padding: '10px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} 
            />
          </div>

          <button 
            onClick={handleLogin}
            style={{ width: '100%', padding: '12px', background: '#185FA5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '500', cursor: 'pointer', fontSize: '14px', marginBottom: '1rem' }}>
            Sign In
          </button>

          <div style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '8px', fontSize: '12px', color: '#666' }}>
            <p style={{ margin: '0 0 6px 0', fontWeight: '500' }}>Demo credentials:</p>
            <p style={{ margin: '0 0 4px 0' }}>• admin / admin</p>
            <p style={{ margin: '0' }}>• john / 1234</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#f9fafb', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Receipt Modal */}
      {showReceipt && lastReceipt && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', maxWidth: '400px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#333' }}>Receipt</h2>
              <button onClick={() => setShowReceipt(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: '20px' }}>
                ✕
              </button>
            </div>

            <div style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '12px', color: '#333', fontFamily: 'monospace', textAlign: 'center' }}>
              <div style={{ marginBottom: '8px', fontWeight: '500' }}>PHONE ACCESSORIES SHOP</div>
              <div style={{ marginBottom: '12px', color: '#999', fontSize: '11px' }}>Receipt #{lastReceipt.id}</div>
              <div style={{ borderBottom: '1px dashed #ddd', paddingBottom: '8px', marginBottom: '8px' }}>
                <div>{lastReceipt.date}</div>
                <div>Cashier: {lastReceipt.cashier}</div>
              </div>

              {lastReceipt.items.map((item, i) => (
                <div key={i} style={{ marginBottom: '6px', textAlign: 'left' }}>
                  <div>{item.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#999' }}>
                    <span>₵{item.price} × {item.qty}</span>
                    <span>₵{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
              ))}

              <div style={{ borderTop: '1px dashed #ddd', paddingTop: '8px', marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Subtotal:</span>
                  <span>₵{lastReceipt.subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '11px', color: '#999' }}>
                  <span>Tax (15%):</span>
                  <span>₵{lastReceipt.tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '500', color: '#185FA5' }}>
                  <span>TOTAL:</span>
                  <span>₵{lastReceipt.total.toFixed(2)}</span>
                </div>
              </div>
              <div style={{ marginTop: '8px', color: '#999', fontSize: '11px' }}>Thank you!</div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={printReceipt} style={{ flex: 1, padding: '10px', background: '#185FA5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
                🖨️ Print
              </button>
              <button onClick={downloadReceipt} style={{ flex: 1, padding: '10px', background: '#f5f5f5', border: '0.5px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', color: '#333' }}>
                ⬇️ Download
              </button>
            </div>

            <button onClick={() => setShowReceipt(false)} style={{ width: '100%', marginTop: '8px', padding: '10px', background: 'transparent', border: '0.5px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', color: '#333' }}>
              New Sale
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ background: 'white', borderBottom: '0.5px solid #e0e0e0', padding: '1rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '20px', fontWeight: '500', margin: 0, color: '#333' }}>📱 Phone Accessories Shop</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ fontSize: '13px', color: '#666' }}>
              <div style={{ fontWeight: '500', color: '#333' }}>{currentUser.name}</div>
              <div style={{ fontSize: '12px' }}>{currentUser.role}</div>
            </div>
            <button onClick={() => setCurrentUser(null)} style={{ background: 'transparent', border: '0.5px solid #ddd', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#333' }}>
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ background: 'white', borderBottom: '0.5px solid #e0e0e0', padding: '0 1rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '2rem' }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'pos', label: 'Point of Sale', icon: '🛒' },
            { id: 'inventory', label: 'Inventory', icon: '📦' },
            { id: 'customers', label: 'Customers', icon: '👥' },
            ...(currentUser.role === 'admin' ? [{ id: 'staff', label: 'Staff', icon: '👨‍💼' }] : []),
            { id: 'sales', label: 'Sales History', icon: '📈' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid #185FA5' : 'none',
                padding: '1rem 0',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: activeTab === tab.id ? '500' : '400',
                color: activeTab === tab.id ? '#185FA5' : '#999',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1rem' }}>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '1.5rem', color: '#333' }}>Sales overview</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '2rem' }}>
              {[
                { label: "Today's sales", value: salesHistory.filter(s => s.date.startsWith(new Date().toLocaleDateString())).reduce((sum, s) => sum + s.total, 0).toFixed(2), icon: '💰' },
                { label: 'Total transactions', value: salesHistory.length, icon: '📈' },
                { label: 'Active products', value: inventory.length, icon: '📦' },
                { label: 'Total customers', value: customers.length, icon: '👥' },
              ].map((metric, i) => (
                <div key={i} style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '0.5px solid #e0e0e0' }}>
                  <div style={{ fontSize: '13px', color: '#999', marginBottom: '8px' }}>{metric.label}</div>
                  <div style={{ fontSize: '24px', fontWeight: '500', color: '#333' }}>₵{metric.value}</div>
                  <div style={{ fontSize: '20px', marginTop: '8px' }}>{metric.icon}</div>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', padding: '1.25rem', borderRadius: '12px', border: '0.5px solid #e0e0e0' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 1rem 0', color: '#333' }}>Recent sales</h3>
              {salesHistory.slice(-5).reverse().map((sale, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: i !== Math.min(4, salesHistory.length - 1) ? '0.5px solid #e0e0e0' : 'none' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>Receipt #{sale.id}</div>
                    <div style={{ fontSize: '12px', color: '#999' }}>{sale.date} • {sale.cashier}</div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '500', color: '#185FA5' }}>₵{sale.total.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* POS Tab */}
        {activeTab === 'pos' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2rem' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Barcode scanner</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text" 
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleBarcodeSubmit()}
                    placeholder="Scan barcode..." 
                    style={{ flex: 1, padding: '10px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px' }} 
                  />
                  <button onClick={handleBarcodeSubmit} style={{ padding: '10px 16px', background: '#185FA5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
                    📱 Scan
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <input type="text" placeholder="Search products..." style={{ width: '100%', padding: '8px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px' }} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
                {inventory.map(item => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    style={{
                      background: 'white',
                      border: '0.5px solid #e0e0e0',
                      padding: '12px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#185FA5'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                  >
                    <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>{item.name}</div>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#185FA5', marginBottom: '6px' }}>₵{item.price}</div>
                    <div style={{ fontSize: '11px', color: item.stock < 10 ? '#A32D2D' : '#999' }}>Stock: {item.stock}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cart */}
            <div style={{ width: '320px', background: 'white', padding: '1.25rem', borderRadius: '12px', border: '0.5px solid #e0e0e0', height: 'fit-content', position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 1rem 0', color: '#333', display: 'flex', alignItems: 'center', gap: '8px' }}>
                🛒 Cart
              </h3>
              
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#999', fontSize: '13px', padding: '2rem 0' }}>No items in cart</div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
                    {cart.map(item => (
                      <div key={item.id} style={{ background: '#f5f5f5', padding: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '12px', fontWeight: '500', color: '#333', marginBottom: '4px' }}>{item.name}</div>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                            <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: '20px', height: '20px', border: 'none', background: 'white', borderRadius: '2px', cursor: 'pointer', fontSize: '12px' }}>−</button>
                            <input type="number" value={item.qty} onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)} style={{ width: '28px', padding: '2px', border: '0.5px solid #ccc', borderRadius: '2px', textAlign: 'center', fontSize: '12px' }} />
                            <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: '20px', height: '20px', border: 'none', background: 'white', borderRadius: '2px', cursor: 'pointer', fontSize: '12px' }}>+</button>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '12px', fontWeight: '500', color: '#185FA5', marginBottom: '4px' }}>₵{(item.price * item.qty).toFixed(2)}</div>
                          <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#999', fontSize: '14px' }}>
                            🗑️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '0.5px solid #e0e0e0', paddingTop: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
                      <span style={{ color: '#999' }}>Subtotal</span>
                      <span style={{ color: '#333' }}>₵{cartTotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
                      <span style={{ color: '#999' }}>Tax (15%)</span>
                      <span style={{ color: '#333' }}>₵{tax.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: '0.5px solid #e0e0e0', fontSize: '16px', fontWeight: '500' }}>
                      <span>Total</span>
                      <span style={{ color: '#185FA5' }}>₵{totalWithTax.toFixed(2)}</span>
                    </div>
                  </div>

                  <button onClick={completeSale} style={{ width: '100%', marginTop: '1rem', padding: '12px', background: '#185FA5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '500', cursor: 'pointer', fontSize: '14px' }}>
                    Complete Sale
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#333' }}>Inventory management</h2>
            </div>

            <div style={{ background: 'white', borderRadius: '12px', border: '0.5px solid #e0e0e0', overflow: 'hidden' }}>
              <table style={{ width: '100%', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#f5f5f5', borderBottom: '0.5px solid #e0e0e0' }}>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Product</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Barcode</th>
                    <th style={{ padding: '12px', textAlign: 'center', color: '#999', fontWeight: '500', fontSize: '13px' }}>Stock</th>
                    <th style={{ padding: '12px', textAlign: 'center', color: '#999', fontWeight: '500', fontSize: '13px' }}>Price</th>
                    <th style={{ padding: '12px', textAlign: 'center', color: '#999', fontWeight: '500', fontSize: '13px' }}>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item, i) => (
                    <tr key={item.id} style={{ borderBottom: i !== inventory.length - 1 ? '0.5px solid #e0e0e0' : 'none' }}>
                      <td style={{ padding: '12px', color: '#333' }}>{item.name}</td>
                      <td style={{ padding: '12px', color: '#999', fontSize: '13px', fontFamily: 'monospace' }}>{item.barcode}</td>
                      <td style={{ padding: '12px', textAlign: 'center', color: item.stock < 50 ? '#A32D2D' : '#333' }}>
                        <span style={{ background: item.stock < 50 ? 'rgba(163, 45, 45, 0.1)' : 'rgba(24, 95, 165, 0.1)', padding: '4px 8px', borderRadius: '4px', fontSize: '13px', fontWeight: '500' }}>
                          {item.stock}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: '#333', fontWeight: '500' }}>₵{item.price}</td>
                      <td style={{ padding: '12px', textAlign: 'center', color: '#185FA5', fontWeight: '500' }}>₵{(item.stock * item.price).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#333' }}>Customer management</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '12px' }}>
              {customers.map(customer => (
                <div key={customer.id} style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '0.5px solid #e0e0e0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#185FA5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '500', fontSize: '14px' }}>
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>{customer.name}</div>
                      <div style={{ fontSize: '12px', color: '#999' }}>{customer.purchases} purchases</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#999', paddingTop: '12px', borderTop: '0.5px solid #e0e0e0' }}>
                    <div style={{ marginTop: '8px' }}><strong>Phone:</strong> {customer.phone}</div>
                    <div style={{ marginTop: '4px' }}><strong>Email:</strong> {customer.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Staff Tab (Admin only) */}
        {activeTab === 'staff' && currentUser.role === 'admin' && (
          <div>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#333' }}>Staff management</h2>
              <button onClick={() => setShowStaffForm(!showStaffForm)} style={{ background: '#185FA5', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: '500' }}>
                ➕ Add Staff
              </button>
            </div>

            {showStaffForm && (
              <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '0.5px solid #e0e0e0', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 1rem 0', color: '#333' }}>Add new staff member</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Full Name</label>
                    <input type="text" value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Username</label>
                    <input type="text" value={newStaff.username} onChange={(e) => setNewStaff({...newStaff, username: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '1rem' }}>
                  <div style={{ position: 'relative' }}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Password</label>
                    <input 
                      type={showPassword.new ? "text" : "password"} 
                      value={newStaff.password} 
                      onChange={(e) => setNewStaff({...newStaff, password: e.target.value})} 
                      style={{ width: '100%', padding: '8px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '6px', color: '#333' }}>Role</label>
                    <select value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: '0.5px solid #ccc', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }}>
                      <option value="cashier">Cashier</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={addStaffMember} style={{ padding: '10px 16px', background: '#185FA5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
                    Add Staff Member
                  </button>
                  <button onClick={() => setShowStaffForm(false)} style={{ padding: '10px 16px', background: 'transparent', border: '0.5px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', color: '#333' }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div style={{ background: 'white', borderRadius: '12px', border: '0.5px solid #e0e0e0', overflow: 'hidden' }}>
              <table style={{ width: '100%', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#f5f5f5', borderBottom: '0.5px solid #e0e0e0' }}>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Username</th>
                    <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((member, i) => (
                    <tr key={member.id} style={{ borderBottom: i !== staff.length - 1 ? '0.5px solid #e0e0e0' : 'none' }}>
                      <td style={{ padding: '12px', color: '#333' }}>{member.name}</td>
                      <td style={{ padding: '12px', color: '#999', fontSize: '13px', fontFamily: 'monospace' }}>{member.username}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ background: member.role === 'admin' ? 'rgba(24, 95, 165, 0.1)' : 'rgba(15, 110, 86, 0.1)', color: member.role === 'admin' ? '#185FA5' : '#0F6E56', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' }}>
                          {member.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Sales History Tab */}
        {activeTab === 'sales' && (
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '1.5rem', color: '#333' }}>Sales history</h2>
            
            {salesHistory.length === 0 ? (
              <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '0.5px solid #e0e0e0', textAlign: 'center', color: '#999' }}>
                No sales recorded yet
              </div>
            ) : (
              <div style={{ background: 'white', borderRadius: '12px', border: '0.5px solid #e0e0e0', overflow: 'hidden' }}>
                <table style={{ width: '100%', fontSize: '14px' }}>
                  <thead>
                    <tr style={{ background: '#f5f5f5', borderBottom: '0.5px solid #e0e0e0' }}>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Receipt ID</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Date</th>
                      <th style={{ padding: '12px', textAlign: 'left', color: '#999', fontWeight: '500', fontSize: '13px' }}>Cashier</th>
                      <th style={{ padding: '12px', textAlign: 'center', color: '#999', fontWeight: '500', fontSize: '13px' }}>Items</th>
                      <th style={{ padding: '12px', textAlign: 'right', color: '#999', fontWeight: '500', fontSize: '13px' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesHistory.slice().reverse().map((sale, i) => (
                      <tr key={sale.id} style={{ borderBottom: i !== salesHistory.length - 1 ? '0.5px solid #e0e0e0' : 'none' }}>
                        <td style={{ padding: '12px', color: '#333', fontFamily: 'monospace' }}>#{sale.id}</td>
                        <td style={{ padding: '12px', color: '#999', fontSize: '13px' }}>{sale.date}</td>
                        <td style={{ padding: '12px', color: '#333' }}>{sale.cashier}</td>
                        <td style={{ padding: '12px', textAlign: 'center', color: '#999' }}>{sale.items.length}</td>
                        <td style={{ padding: '12px', textAlign: 'right', color: '#185FA5', fontWeight: '500' }}>₵{sale.total.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
