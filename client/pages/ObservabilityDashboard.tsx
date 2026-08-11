import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Activity, AlertTriangle, Bug, Target, ArrowRight, Server, BrainCircuit, RefreshCw } from "lucide-react";

export default function ObservabilityDashboard() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analytics/logs");
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000); // Auto refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              <Activity className="w-8 h-8 text-indigo-500" />
              AI Observability Dashboard
            </h1>
            <p className="text-slate-500 mt-1">Real-time session drop-off and root cause analysis</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={fetchLogs}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Yenile
            </Button>
            <Button onClick={() => navigate("/")} className="bg-indigo-600 hover:bg-indigo-700">
              Ana Sayfa
            </Button>
          </div>
        </div>

        {logs.length === 0 && !loading && (
          <div className="text-center py-24 bg-slate-900 rounded-2xl border border-slate-800">
            <Server className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">Henüz Hata Logu Yok</h3>
            <p className="text-slate-500 mb-6">Checkout sayfasında hata fırlatarak sistemi test edebilirsiniz.</p>
            <Button onClick={() => navigate("/checkout")}>Checkout Simülasyonuna Git</Button>
          </div>
        )}

        <div className="grid gap-6">
          {logs.map((log) => (
            <div key={log.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              
              {/* Header */}
              <div className="border-b border-slate-800 p-4 sm:p-6 bg-slate-900/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${log.aiAnalysis.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-white">Drop-off Tespit Edildi</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${log.aiAnalysis.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 'bg-amber-500/20 text-amber-400 border border-amber-500/20'}`}>
                        {log.aiAnalysis.severity} SEVERITY
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{new Date(log.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
                  <div className="text-right">
                    <p className="text-slate-500 text-xs">Sepet Tutarı</p>
                    <p className="font-bold text-white">{log.sessionContext.cartTotal}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-800"></div>
                  <div className="text-right">
                    <p className="text-slate-500 text-xs">Hata Kodu</p>
                    <p className="font-bold text-red-400">{log.backendLogs.errorCode}</p>
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              <div className="p-4 sm:p-6 border-b border-slate-800 bg-indigo-950/20">
                <div className="flex items-start gap-3">
                  <BrainCircuit className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-indigo-300 mb-1">Yapay Zeka Kök Neden Analizi (Root Cause)</h4>
                    <p className="text-white text-lg leading-relaxed">{log.aiAnalysis.root_cause_summary}</p>
                  </div>
                </div>
              </div>

              {/* Dual Reports */}
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                
                {/* Developer Report */}
                <div className="p-4 sm:p-6 hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <Bug className="w-5 h-5 text-emerald-400" />
                    <h4 className="font-bold text-emerald-400">Yazılım Ekibi Raporu</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Bozulan Komponent</p>
                      <code className="bg-slate-950 text-rose-400 px-2 py-1 rounded border border-slate-800 font-mono text-sm">
                        {log.aiAnalysis.developer_report.failing_component}
                      </code>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Teknik Detay</p>
                      <p className="text-sm text-slate-300">{log.aiAnalysis.developer_report.technical_details}</p>
                    </div>
                    <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-lg p-3">
                      <p className="text-xs text-emerald-500 mb-1 uppercase tracking-wider font-semibold flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> Çözüm Önerisi
                      </p>
                      <p className="text-sm text-emerald-100">{log.aiAnalysis.developer_report.suggested_fix}</p>
                    </div>
                  </div>
                </div>

                {/* Marketing Report */}
                <div className="p-4 sm:p-6 hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-purple-400" />
                    <h4 className="font-bold text-purple-400">Pazarlama Ekibi Raporu</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Olası Gelir Kaybı</p>
                      <p className="text-2xl font-bold text-purple-300">
                        {log.aiAnalysis.marketing_report.estimated_revenue_loss_per_user}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">İş Etkisi (Business Impact)</p>
                      <p className="text-sm text-slate-300">{log.aiAnalysis.marketing_report.business_impact}</p>
                    </div>
                    <div className="bg-purple-950/30 border border-purple-900/50 rounded-lg p-3">
                      <p className="text-xs text-purple-500 mb-1 uppercase tracking-wider font-semibold flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> Müşteri Kurtarma Aksiyonu
                      </p>
                      <p className="text-sm text-purple-100">{log.aiAnalysis.marketing_report.customer_recovery_action}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
