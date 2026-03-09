import { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';
import AuthContext from '../context/AuthContext';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Edit3,
  Settings,
  Package,
  Clock,
  ArrowRight,
  Heart
} from 'lucide-react';
import toast from 'react-hot-toast';

const CustomerProfile = () => {
  const { user } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('user/');
      setProfileData(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('Error fetching profile');
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="dashboard-layout bg-milk-swirl">
      <Sidebar />
      <div className="main-content flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-50 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-[10px]">Loading Profile...</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-layout bg-milk-swirl">
      <Sidebar />
      <div className="main-content">
        <header className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="space-y-6 max-w-2xl relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-50/30 rounded-full blur-[100px] -z-10 select-none"></div>
              <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                <Settings size={14} /> Account Settings & Identity
              </div>
              <h1 className="text-7xl font-black text-slate-900 tracking-tight leading-[0.9] animate-fadeIn">
                Your <br/>
                <span className="text-blue-600 italic">Profile.</span>
              </h1>
              <p className="text-xl text-slate-400 font-medium max-w-lg leading-relaxed">
                Manage your personal information, delivery addresses, and account security.
              </p>
            </div>
          </div>
        </header>

        <div className="max-w-6xl space-y-12">
          <div className="glass-card-premium border-none shadow-premium-lg overflow-hidden relative group transition-all duration-700">
            {/* profile deco */}
            <div className="h-64 bg-slate-50 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5"></div>
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.05),transparent)] animate-pulse"></div>
               <div className="absolute bottom-0 left-0 w-full h-px bg-slate-100"></div>
              
              <div className="absolute -bottom-20 left-16 group-hover:-bottom-16 transition-all duration-700">
                <div className="w-40 h-40 bg-white p-3 shadow-2xl overflow-hidden rounded-[48px] border border-white">
                   <div className="w-full h-full bg-blue-50 flex items-center justify-center text-blue-600 rounded-[36px]">
                      <User size={80} strokeWidth={1.5} />
                   </div>
                </div>
              </div>
            </div>

            <div className="pt-32 pb-16 px-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-20">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black text-slate-900 tracking-tight uppercase">{profileData?.username}</h2>
                  <div className="flex flex-wrap items-center gap-6">
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-5 py-2 rounded-full uppercase tracking-[0.2em] border border-blue-100 shadow-sm">
                      {profileData?.role} Level Account
                    </span>
                    <span className="w-1.5 h-1.5 bg-slate-100 rounded-full"></span>
                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3">
                      <ShieldCheck size={16} className="text-green-500" /> Verified Member
                    </span>
                  </div>
                </div>
                <button className="btn-premium px-10 py-5 group">
                  <Edit3 size={20} className="group-hover:rotate-12 transition-transform" /> 
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Update Profile</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="space-y-10">
                  <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center gap-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    <div className="p-8 rounded-[32px] bg-slate-50/50 border border-transparent hover:border-blue-100 transition-all group/item cursor-pointer">
                       <div className="flex items-center gap-8">
                          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm group-hover/item:scale-110 transition-transform">
                             <Mail size={28} />
                          </div>
                          <div>
                             <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Email Address</p>
                             <p className="text-xl font-black text-slate-900 tracking-tight">{profileData?.email}</p>
                          </div>
                       </div>
                    </div>
                    <div className="p-8 rounded-[32px] bg-slate-50/50 border border-transparent hover:border-blue-100 transition-all group/item cursor-pointer">
                       <div className="flex items-center gap-8">
                          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm group-hover/item:scale-110 transition-transform">
                             <Phone size={28} />
                          </div>
                          <div>
                             <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Mobile Number</p>
                             <p className="text-xl font-black text-slate-900 tracking-tight">+91 98765 43210</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-10">
                  <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center gap-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Primary Delivery Node
                  </h3>
                  <div className="p-10 rounded-[40px] bg-slate-50/50 border border-transparent hover:border-blue-100 transition-all h-full group/item cursor-pointer">
                    <div className="flex items-start gap-8">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm group-hover/item:scale-110 transition-transform flex-shrink-0">
                        <MapPin size={28} />
                      </div>
                      <div className="space-y-6">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Default Shipping Address</p>
                        <p className="text-lg font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                          123, Dairy Avenue, Green Valley,<br />
                          Milk City, Karnataka - 560001
                        </p>
                        <button className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all">
                          Edit Address <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-16 border-t border-slate-50 grid grid-cols-1 sm:grid-cols-3 gap-12">
                <div className="p-10 rounded-[40px] bg-white border border-slate-50 text-center group/stat hover:shadow-xl transition-all duration-500">
                   <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em] mb-4 group-hover:text-blue-600 transition-colors">Total Orders</p>
                   <p className="text-6xl font-black text-slate-900 tracking-tighter leading-none">12</p>
                </div>
                <div className="p-10 rounded-[40px] bg-white border border-slate-50 text-center group/stat hover:shadow-xl transition-all duration-500">
                   <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em] mb-4 group-hover:text-blue-600 transition-colors">Active Plans</p>
                   <p className="text-6xl font-black text-slate-900 tracking-tighter leading-none">02</p>
                </div>
                <div className="p-10 rounded-[40px] bg-white border border-slate-50 text-center group/stat hover:shadow-xl transition-all duration-500">
                   <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em] mb-4 group-hover:text-blue-600 transition-colors">Member Since</p>
                   <p className="text-3xl font-black text-slate-900 tracking-tighter uppercase">MAR 2024</p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/10 rounded-full -translate-y-1/2 translate-x-1/2 -z-10 group-hover:scale-110 transition-transform duration-1000"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
