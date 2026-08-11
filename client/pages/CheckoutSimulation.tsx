import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { CreditCard, ShoppingCart, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

export default function CheckoutSimulation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Simulates a user trying to pay and getting a timeout error
  const handlePayment = async (shouldFail: boolean) => {
    setLoading(true);
    setError(false);

    // Simulate network delay
    setTimeout(async () => {
      setLoading(false);
      
      if (shouldFail) {
        setError(true);
        
        // Log the drop-off event to our backend
        try {
          await fetch("/api/analytics/dropoff", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              sessionContext: {
                userAgent: navigator.userAgent,
                lastAction: "Clicked 'Pay Now' (Failed)",
                cartTotal: "4,500 TL",
                timeOnPage: "120s"
              },
              backendLogs: {
                errorCode: "504",
                service: "PaymentGateway_Ziraat",
                message: "Connection timed out after 14000ms"
              }
            })
          });
          
          toast({
            title: "Simülasyon Hata Fırlattı!",
            description: "Hata logu arka plana (AI paneline) gönderildi.",
            variant: "destructive",
          });
          
        } catch (err) {
          console.error("Failed to send dropoff log", err);
        }

      } else {
        toast({
          title: "Ödeme Başarılı",
          description: "Simülasyon başarıyla tamamlandı (hata fırlatılmadı).",
        });
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingCart className="w-8 h-8" />
            Sepetim
          </h1>
          <Button variant="outline" onClick={() => navigate("/")}>Ana Sayfa</Button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-4">
            <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="text-3xl">💻</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Apple MacBook Pro M3</h3>
              <p className="text-slate-500">14-inch, 16GB RAM, 512GB SSD</p>
              <p className="text-indigo-600 font-bold mt-1">72.000 TL</p>
            </div>
          </div>
          
          <div className="p-6 border-b border-slate-100 flex items-center gap-4">
             <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="text-3xl">🎧</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Sony WH-1000XM5</h3>
              <p className="text-slate-500">Gürültü Önleyici Kulaklık</p>
              <p className="text-indigo-600 font-bold mt-1">12.500 TL</p>
            </div>
          </div>

          <div className="p-6 bg-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm text-slate-500 mb-1">Toplam Ödenecek Tutar</p>
              <p className="text-3xl font-bold text-slate-900">84.500 TL</p>
            </div>
            
            <div className="flex flex-col gap-3 w-full md:w-auto">
              {error && (
                <div className="text-sm text-red-600 flex items-center gap-2 bg-red-50 p-2 rounded-md">
                  <AlertCircle className="w-4 h-4" />
                  Banka ile iletişim kurulamadı. (504)
                </div>
              )}
              
              <Button 
                size="lg" 
                className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200"
                onClick={() => handlePayment(true)}
                disabled={loading}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <AlertCircle className="w-5 h-5 mr-2" />}
                Ödemede Hata Ver (Drop-off)
              </Button>
              
              <Button 
                variant="outline"
                className="w-full"
                onClick={() => handlePayment(false)}
                disabled={loading}
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Başarılı Ödeme Yap
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
