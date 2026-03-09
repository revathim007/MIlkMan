import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { Trash2, Edit, Plus, Search, Filter, Image as ImageIcon, CheckCircle, Package } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: '',
    image_url: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('products/'),
        api.get('categories/')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching data');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`products/${editingId}/`, formData);
        toast.success('Product updated');
      } else {
        await api.post('products/', formData);
        toast.success('Product created');
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', category: '', price: '', stock: '', description: '', image_url: '' });
      fetchData();
    } catch (error) {
      toast.error('Error saving product');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`products/${id}/`);
        toast.success('Product deleted');
        fetchData();
      } catch (error) {
        toast.error('Error deleting product');
      }
    }
  };

  return (
    <div className="dashboard-layout bg-milk-swirl">
      <Sidebar />
      <div className="main-content">
        <header className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-6 max-w-2xl relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-50/30 rounded-full blur-[100px] -z-10 select-none"></div>
              <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                <Package size={14} /> Global Inventory Control
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Catalog <br/>
                <span className="text-blue-600 italic">Inventory.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Manage your product catalog, monitor stock levels, and update pricing for the entire dairy network.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
              <div className="relative group flex-1 md:flex-none">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-blue-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="pl-16 pr-8 py-5 bg-white/80 backdrop-blur-xl border border-white rounded-[28px] text-sm font-bold focus:ring-8 focus:ring-blue-50 outline-none w-full md:w-80 transition-all shadow-premium-lg"
                />
              </div>
              <button 
                className="btn-premium px-10 py-5 group whitespace-nowrap"
                onClick={() => {
                  setShowModal(true);
                  setEditingId(null);
                  setFormData({ name: '', category: '', price: '', stock: '', description: '', image_url: '' });
                }}
              >
                <Plus size={22} className="group-hover:rotate-90 transition-transform duration-500" /> 
                <span>Add Product</span>
              </button>
            </div>
          </div>
        </header>

        {showModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
            <div className="glass-card-premium p-12 border-none shadow-2xl max-w-2xl w-full relative overflow-hidden animate-fadeIn">
              <div className="flex items-center gap-8 mb-12">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[32px] flex items-center justify-center shadow-inner">
                  {editingId ? <Edit size={36} /> : <Plus size={36} />}
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.1em]">Configure product details</p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="form-group md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Product Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-bold text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all"
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Category</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-bold text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all cursor-pointer"
                      value={formData.category} 
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Price (₹)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-bold text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all"
                      value={formData.price} 
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Stock Quantity</label>
                    <input 
                      type="number" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-bold text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all"
                      value={formData.stock} 
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      required 
                    />
                  </div>
                   <div className="form-group">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Image URL</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-bold text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all"
                      value={formData.image_url} 
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div className="form-group md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 block ml-2">Description</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 font-medium text-lg focus:ring-8 focus:ring-blue-50 outline-none transition-all h-32"
                      value={formData.description} 
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-6 pt-6">
                  <button type="submit" className="flex-1 btn-premium py-5 text-lg justify-center">Save Product</button>
                  <button type="button" className="px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-all" onClick={() => setShowModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Product Detail</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Category & Price</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Inventory Status</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="4" className="px-10 py-40 text-center">
                  <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl"></div>
                    <p className="text-slate-300 font-black uppercase tracking-widest text-[10px]">Loading Catalog...</p>
                  </div>
                </td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="4" className="px-10 py-40 text-center">
                  <Package size={64} className="text-slate-50 mx-auto mb-6" />
                  <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">No products in inventory</p>
                </td></tr>
              ) : products.map((prod) => (
                <tr key={prod.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-8">
                      <div className="w-20 h-20 bg-white border border-slate-50 rounded-[28px] overflow-hidden flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                        {prod.image_url ? (
                          <img src={prod.image_url} alt={prod.name} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={32} className="text-slate-200" strokeWidth={1} />
                        )}
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-xl tracking-tight mb-1 uppercase">{prod.name}</div>
                        <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest">SKU: #{prod.id * 1024}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="space-y-3">
                      <span className="inline-flex px-4 py-1.5 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100">
                        {prod.category_name || 'Uncategorized'}
                      </span>
                      <div className="text-3xl font-black text-slate-900 tracking-tighter">₹{prod.price}</div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-6">
                        <div className="w-40 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-100">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${prod.stock < 10 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]'}`}
                            style={{ width: `${Math.min(100, (prod.stock / 50) * 100)}%` }}
                          ></div>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${prod.stock < 10 ? 'text-rose-500' : 'text-slate-400'}`}>
                          {prod.stock} Units
                        </span>
                      </div>
                      <span className={`inline-flex items-center gap-2 px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full border w-fit ${prod.stock > 0 ? 'bg-green-50 text-green-600 border-green-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                        <CheckCircle size={10} /> {prod.stock > 0 ? 'Operational' : 'Depleted'}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-4">
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-transparent hover:border-blue-100 shadow-sm"
                        onClick={() => {
                          setEditingId(prod.id);
                          setFormData({
                            name: prod.name,
                            category: prod.category,
                            price: prod.price,
                            stock: prod.stock,
                            description: prod.description,
                            image_url: prod.image_url || ''
                          });
                          setShowModal(true);
                        }}
                      >
                        <Edit size={20} />
                      </button>
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100 shadow-sm"
                        onClick={() => deleteProduct(prod.id)}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
