"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Square, Play, Trash2 } from "lucide-react";
import { speechKey } from "@/services/audio/speech-key";
import { deleteRecording, getRecording, saveRecording } from "@/services/audio/recordings";
import { say } from "@/services/audio/audio-manager";

/**
 * Record how a phrase should sound (e.g. "Zeke", "Akio", "Mama Charmaine").
 * The recording replaces the computer voice for that exact phrase everywhere
 * in the app. Stored privately in IndexedDB.
 */
export function Recorder({ phrase, label }: { phrase: string; label?: string }) {
  const key = speechKey(phrase);
  const [has, setHas] = useState(false);
  const [rec, setRec] = useState(false);
  const [err, setErr] = useState("");
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    void getRecording(key).then((b) => setHas(!!b));
  }, [key]);

  const start = async () => {
    setErr("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream);
      chunks.current = [];
      m.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      m.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks.current, { type: m.mimeType || "audio/webm" });
        if (blob.size > 0) {
          await saveRecording(key, blob);
          setHas(true);
        }
      };
      m.start();
      mr.current = m;
      setRec(true);
      timer.current = window.setTimeout(stop, 6000); // short clips only
    } catch {
      setErr("Microphone not available. Allow microphone access in the browser to record.");
    }
  };
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    mr.current?.state === "recording" && mr.current.stop();
    setRec(false);
  };
  const remove = async () => {
    await deleteRecording(key);
    setHas(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-cream p-2">
      <span className="min-w-32 flex-1 font-semibold">
        {label ?? phrase}
        {has && <span className="ml-2 rounded-full bg-mint-deep px-2 text-xs font-bold text-white">your voice</span>}
      </span>
      {rec ? (
        <button type="button" onClick={stop} className="flex h-11 items-center gap-1 rounded-xl bg-coral-deep px-3 font-bold text-white">
          <Square className="h-4 w-4" /> Stop
        </button>
      ) : (
        <button type="button" onClick={() => void start()} className="flex h-11 items-center gap-1 rounded-xl bg-grape-deep px-3 font-bold text-white">
          <Mic className="h-4 w-4" /> Record
        </button>
      )}
      <button type="button" onClick={() => void say(phrase)} className="flex h-11 items-center gap-1 rounded-xl bg-white px-3 font-bold" aria-label={`Play ${phrase}`}>
        <Play className="h-4 w-4" /> Play
      </button>
      {has && (
        <button type="button" onClick={() => void remove()} className="grid h-11 w-11 place-items-center rounded-xl bg-white" aria-label={`Delete recording of ${phrase}`}>
          <Trash2 className="h-4 w-4" />
        </button>
      )}
      {err && <p className="w-full text-sm text-coral-deep">{err}</p>}
    </div>
  );
}
