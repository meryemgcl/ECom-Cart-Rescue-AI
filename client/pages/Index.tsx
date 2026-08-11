import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="text-center max-w-3xl space-y-8">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          AI-Powered Observability
        </h1>
        <p className="text-lg leading-8 text-slate-300">
          E-ticaret sepet terk (drop-off) analizörü simülasyonuna hoş geldiniz.
          Aşağıdan test etmek istediğiniz akışı seçin.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/checkout">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-indigo-600 hover:bg-indigo-700">
              🛒 Müşteri Olarak Test Et (Checkout)
            </Button>
          </Link>
          <Link to="/admin/observability">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 text-indigo-400 border-indigo-400 hover:bg-indigo-950">
              📊 AI Gözlem Paneline Git (Dashboard)
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
