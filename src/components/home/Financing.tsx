'use client';
import { useRef, type ReactNode } from 'react';

export default function Financing({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" className="min-h-[54px] shrink-0 rounded border border-white px-5 font-semibold hover:bg-white hover:text-black" onClick={() => ref.current?.showModal()}>{label}</button>
      <dialog ref={ref} aria-labelledby="financing-title" className="m-auto w-[min(92vw,32rem)] bg-white p-6 text-black backdrop:bg-black/60 [--focus:black] sm:p-9">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="financing-title" className="text-2xl font-semibold tracking-tight">Lyon Financial</h2>
          <button type="button" aria-label="Close financing" className="h-11 w-11 text-3xl" onClick={() => ref.current?.close()}>×</button>
        </div>
        {children}
      </dialog>
    </>
  );
}
