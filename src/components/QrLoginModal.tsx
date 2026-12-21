"use client";

import React, { useEffect, useRef, useState } from "react";
import { CameraOff, CheckCircle2, QrCode, X } from "lucide-react";

interface BarcodeDetectorLike {
  detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue?: string }>>;
}

declare global {
  interface Window {
    BarcodeDetector?: new (options?: { formats?: string[] }) => BarcodeDetectorLike;
  }
}

export function QrLoginModal({
  open,
  isAr,
  onClose,
  onDetected,
}: {
  open: boolean;
  isAr: boolean;
  onClose: () => void;
  onDetected: (idValue: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const [cameraError, setCameraError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const [detected, setDetected] = useState(false);

  const stopCamera = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      setCameraError("");
      setDetected(false);
      return;
    }

    let cancelled = false;

    const start = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(
          isAr
            ? "المتصفح لا يدعم فتح الكاميرا — يمكنك تجربة المسح التجريبي بالأسفل."
            : "Camera API is unavailable in this browser — use the demo scan below."
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
        }

        // Real QR detection when browser supports BarcodeDetector API
        if (window.BarcodeDetector) {
          const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
          const scanLoop = async () => {
            if (cancelled || !videoRef.current) return;
            try {
              const codes = await detector.detect(videoRef.current);
              const val = codes[0]?.rawValue?.trim();
              if (val) {
                setDetected(true);
                stopCamera();
                window.setTimeout(() => onDetected(val), 450);
                return;
              }
            } catch {
              // ignore transient frame errors
            }
            rafRef.current = requestAnimationFrame(scanLoop);
          };
          rafRef.current = requestAnimationFrame(scanLoop);
        }
      } catch {
        setCameraError(
          isAr
            ? "تعذّر الوصول للكاميرا (تأكد من السماح بالإذن أو استخدم المحاكاة بالأسفل)."
            : "Camera permission denied or no camera found. Use the demo scan below."
        );
      }
    };

    start();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [open, isAr, onDetected]);

  if (!open) return null;

  const handleDemoScan = (demoId: string) => {
    setDetected(true);
    stopCamera();
    window.setTimeout(() => onDetected(demoId), 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111F]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "تسجيل الدخول بمسح QR" : "QR Code Login Scanner"}
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#0A192F] border border-[#1E3A5F] text-white shadow-2xl overflow-hidden login-fade-up">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#1E3A5F] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-[#22D3EE]" />
            <span className="text-sm font-extrabold">
              {isAr ? "مسح رمز QR للدخول" : "Scan QR Code to Sign In"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="w-8 h-8 rounded-lg bg-[#112240] hover:bg-[#1E3A5F] flex items-center justify-center text-[#BAE6FD] cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Camera Viewport */}
        <div className="p-5 space-y-4">
          <div className="relative aspect-square w-full rounded-xl bg-[#07111F] border border-[#22D3EE]/35 overflow-hidden flex items-center justify-center">
            {detected ? (
              <div className="text-center space-y-2 p-4">
                <CheckCircle2 className="w-12 h-12 text-[#34D399] mx-auto" />
                <div className="text-sm font-extrabold text-[#34D399]">
                  {isAr ? "تمت قراءة البطاقة بنجاح!" : "QR Card Verified!"}
                </div>
              </div>
            ) : cameraError ? (
              <div className="text-center space-y-2.5 p-5 text-[#94A3B8]">
                <CameraOff className="w-10 h-10 mx-auto text-[#FBBF24]" />
                <p className="text-xs leading-relaxed">{cameraError}</p>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {/* Corner scanner frame */}
                <div className="pointer-events-none absolute inset-7 border-2 border-[#22D3EE]/70 rounded-2xl" />
                {/* Sweeping scan beam */}
                <div
                  className="pointer-events-none absolute left-7 right-7 h-[3px] scan-beam"
                  style={{
                    background: "linear-gradient(90deg, transparent, #22D3EE, transparent)",
                    boxShadow: "0 0 16px #22D3EE",
                  }}
                />
                {!cameraReady && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#07111F]/80 text-xs text-[#BAE6FD]">
                    {isAr ? "جاري فتح الكاميرا..." : "Opening camera..."}
                  </div>
                )}
              </>
            )}
          </div>

          <p className="text-[11px] text-[#94A3B8] text-center leading-relaxed">
            {isAr
              ? "وجّه الكاميرا نحو بطاقة الـ QR الجامعية لتسجيل الدخول تلقائياً."
              : "Point your camera at your university QR card to sign in automatically."}
          </p>

          {/* Clean Demo fallback for devices without camera / BarcodeDetector */}
          {!detected && (
            <button
              type="button"
              onClick={() => handleDemoScan("2024189")}
              className="w-full py-2.5 rounded-xl bg-[#133563] hover:bg-[#0EA5E9] border border-[#22D3EE]/40 text-xs font-extrabold text-[#E0F2FE] hover:text-white transition cursor-pointer"
            >
              {isAr ? "محاكاة مسح بطاقة طالب (Demo)" : "Simulate Student QR Scan (Demo)"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
