import { Request, Response } from "express";

// In-memory store for drop-off logs to simulate a database for the dashboard
export const analyticsLogs: any[] = [];

// Simulated Mock AI Logic for Drop-off Analysis
const generateMockAIReport = (logData: any) => {
  // Simulate AI processing delay
  const isTimeout = logData.backendLogs?.errorCode === "504";

  return {
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    sessionContext: logData.sessionContext,
    backendLogs: logData.backendLogs,
    aiAnalysis: {
      severity: isTimeout ? "CRITICAL" : "MEDIUM",
      root_cause_summary: isTimeout
        ? "Kullanıcı ödeme adımında, Bank_API_X sağlayıcısına yapılan bağlantının zaman aşımına uğraması sebebiyle hata almış ve sepeti terk etmiştir."
        : "Sistemde geçici bir hata oluştu ve işlem başarısız oldu.",
      developer_report: {
        technical_details: isTimeout
          ? "Banka servisiyle iletişim kuran processPayment fonksiyonu 14 saniye boyunca yanıt alamamış ve bağlantı timeout'a düşmüştür."
          : "Bilinmeyen bir frontend hatası veya geçici ağ kopması.",
        failing_component: logData.backendLogs?.service || "unknown",
        suggested_fix: "Harici API çağrılarında maksimum timeout süresini daha düşük bir seviyeye (örn. 5000ms) çekin ve circuit-breaker kurgulayın."
      },
      marketing_report: {
        business_impact: "Ödeme sayfasında yaşanan kesinti doğrudan satış kaybına neden olmaktadır.",
        estimated_revenue_loss_per_user: logData.sessionContext?.cartTotal || "Bilinmiyor",
        customer_recovery_action: "Bu sorunu yaşayan kullanıcılara acilen %5 indirim içeren otomatik telafi e-postası gönderin."
      }
    }
  };
};

export const handleDropoffEvent = (req: Request, res: Response) => {
  try {
    const logData = req.body;
    
    // Simulate AI LLM Call
    const analysisReport = generateMockAIReport(logData);
    
    // Save to our in-memory database
    analyticsLogs.push(analysisReport);
    
    // --- ADDON: Discord / Slack Webhook Notifier ---
    // Simulate sending an HTTP POST to a webhook endpoint
    if (analysisReport.aiAnalysis.severity === "CRITICAL") {
      console.log(`[WEBHOOK ADDON] 🚀 ALERT SENT TO #dev-alerts: ${analysisReport.aiAnalysis.developer_report.technical_details}`);
      console.log(`[WEBHOOK ADDON] 💰 ALERT SENT TO #marketing-actions: ${analysisReport.aiAnalysis.marketing_report.customer_recovery_action}`);
    }
    // -----------------------------------------------
    
    // Keep only latest 50 logs
    if (analyticsLogs.length > 50) {
      analyticsLogs.shift();
    }

    res.status(200).json({ success: true, message: "Drop-off logged and analyzed via AI.", data: analysisReport });
  } catch (error) {
    console.error("Error processing drop-off event:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getAnalyticsDashboardLogs = (_req: Request, res: Response) => {
  // Return logs newest first
  res.status(200).json([...analyticsLogs].reverse());
};
