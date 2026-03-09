import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import { 
  Trash2, 
  Edit, 
  Plus, 
  Tag, 
  Search, 
  ArrowRight, 
  Package, 
  Layers,
  CheckCircle,
  X,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('categories/');
      setCategories(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching categories');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`categories/${editingId}/`, formData);
        toast.success('Category updated');
      } else {
        await api.post('categories/', formData);
        toast.success('Category created');
      }
      setShowModal(false);
      setFormData({ name: '', description: '' });
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      toast.error('Error saving category');
    }
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`categories/${id}/`);
        toast.success('Category deleted');
        fetchCategories();
      } catch (error) {
        toast.error('Error deleting category');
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
                <Layers size={14} /> Product Classification Registry
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Catalog <br/>
                <span className="text-blue-600 italic">Segments.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Organize your dairy range into logical categories to improve consumer discovery and inventory management.
              </p>
            </div>
            <button 
              className="btn-premium px-10 py-5 group relative z-10"
              onClick={() => {
                setShowModal(true);
                setEditingId(null);
                setFormData({ name: '', description: '' });
              }}
            >
              <Plus size={22} className="group-hover:rotate-90 transition-transform duration-500" /> 
              <span>Create Category</span>
            </button>
          </div>
        </header>

        {showModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
            <div className="glass-card-premium p-12 border-none shadow-2xl max-w-xl w-full relative overflow-hidden animate-fadeIn">
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center shadow-sm">
                    <Tag size={28} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">{editingId ? 'Edit Category' : 'New Category'}</h2>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Segment Configuration</p>
                  </div>
                </div>
                <button onClick={() => setShowModal(false)} className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors flex items-center justify-center">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 ml-2">Category Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 focus:ring-8 focus:ring-blue-50 focus:border-blue-200 outline-none transition-all font-bold placeholder:text-slate-300"
                    placeholder="e.g. Fresh Milk, Artisan Cheese..."
                    value={formData.name} 
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 ml-2">Description</label>
                  <textarea 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-slate-900 focus:ring-8 focus:ring-blue-50 focus:border-blue-200 outline-none transition-all h-32 font-medium placeholder:text-slate-300"
                    placeholder="Describe the product range in this category..."
                    value={formData.description} 
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="flex gap-4 pt-6">
                  <button type="submit" className="flex-1 btn-premium py-5 justify-center">
                    {editingId ? 'Save Changes' : 'Create Segment'} <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Category Segment</th>
                <th className="px-10 py-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Functional Description</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="3" className="px-10 py-40 text-center">
                  <div className="animate-pulse space-y-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-[24px] mx-auto"></div>
                    <p className="text-slate-300 font-black uppercase tracking-[0.4em] text-[10px]">Syncing Registry...</p>
                  </div>
                </td></tr>
              ) : categories.length === 0 ? (
                <tr><td colSpan="3" className="px-10 py-40 text-center">
                  <Layers size={64} className="text-slate-100 mx-auto mb-6" />
                  <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Zero segments identified.</p>
                </td></tr>
              ) : categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-10 whitespace-nowrap">
                    <div className="flex items-center gap-6">
                       <div className="w-3 h-10 rounded-full bg-blue-600 group-hover:scale-y-125 transition-transform"></div>
                       <div className="font-black text-slate-900 text-lg tracking-tight uppercase">{cat.name}</div>
                    </div>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">{cat.description || 'General Purpose Segment'}</p>
                  </td>
                  <td className="px-10 py-10 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-4">
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-transparent hover:border-blue-100 shadow-sm"
                        onClick={() => {
                          setEditingId(cat.id);
                          setFormData({ name: cat.name, description: cat.description });
                          setShowModal(true);
                        }}
                      >
                        <Edit size={20} />
                      </button>
                      <button 
                        className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100 shadow-sm"
                        onClick={() => deleteCategory(cat.id)}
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

export default AdminCategories;
