/* eslint-disable react/prop-types, no-unused-vars */
import React, { useCallback, useEffect, useRef, useState } from "react";
// Legacy build includes polyfills for older browsers (e.g. older Safari)
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.min.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

/**
 * View-only PDF viewer: renders each page to a canvas (no browser PDF
 * toolbar, so no download/print buttons). Zoom 1 = page fits the width.
 */
const PdfViewer = ({ src }) => {
  const scrollRef = useRef(null);
  const pagesRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [error, setError] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);

  // Load the document
  useEffect(() => {
    let cancelled = false;
    const task = pdfjsLib.getDocument(src);
    setPdf(null);
    setError(null);
    task.promise.then(
      (doc) => !cancelled && setPdf(doc),
      (err) => !cancelled && setError(err)
    );
    return () => {
      cancelled = true;
      task.destroy();
    };
  }, [src]);

  // Track the available width so "fit width" follows window resizes
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setContainerWidth(Math.floor(entry.contentRect.width))
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Render all pages at the current zoom
  useEffect(() => {
    if (!pdf || !containerWidth || !pagesRef.current) return;
    let cancelled = false;
    const renderTasks = [];
    const host = pagesRef.current;
    host.replaceChildren();

    (async () => {
      const dpr = window.devicePixelRatio || 1;
      for (let n = 1; n <= pdf.numPages && !cancelled; n++) {
        const page = await pdf.getPage(n);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        const cssScale = (containerWidth / base.width) * zoom;
        const viewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(base.width * cssScale)}px`;
        canvas.style.height = `${Math.floor(base.height * cssScale)}px`;
        canvas.className = "block mx-auto mb-3 bg-white shadow";
        canvas.setAttribute("aria-label", `Page ${n} of ${pdf.numPages}`);
        host.appendChild(canvas);

        const task = page.render({
          canvasContext: canvas.getContext("2d"),
          viewport,
        });
        renderTasks.push(task);
        try {
          await task.promise;
        } catch {
          return; // cancelled
        }
      }
    })();

    return () => {
      cancelled = true;
      renderTasks.forEach((t) => t.cancel());
    };
  }, [pdf, zoom, containerWidth]);

  const zoomBy = useCallback(
    (delta) =>
      setZoom((z) =>
        Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(z + delta).toFixed(2)))
      ),
    []
  );

  const btn =
    "px-3 py-1 rounded bg-white/15 hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-white";

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex items-center justify-center gap-2 px-3 py-2 bg-green-700 text-white text-sm">
        <button
          type="button"
          className={btn}
          onClick={() => zoomBy(-ZOOM_STEP)}
          disabled={zoom <= MIN_ZOOM}
          aria-label="Zoom out"
        >
          <i className="fas fa-search-minus" aria-hidden="true"></i>
        </button>
        <span className="w-14 text-center tabular-nums" aria-live="polite">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          className={btn}
          onClick={() => zoomBy(ZOOM_STEP)}
          disabled={zoom >= MAX_ZOOM}
          aria-label="Zoom in"
        >
          <i className="fas fa-search-plus" aria-hidden="true"></i>
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => setZoom(1)}
          disabled={zoom === 1}
        >
          Fit width
        </button>
        {pdf && (
          <span className="ml-3 opacity-80">
            {pdf.numPages} page{pdf.numPages > 1 ? "s" : ""}
          </span>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-auto bg-gray-100 select-none"
        onContextMenu={(e) => e.preventDefault()}
      >
        {error && (
          <p className="p-6 text-center text-red-700">
            Sorry, this document could not be loaded.
          </p>
        )}
        {!pdf && !error && (
          <p className="p-6 text-center text-gray-600">Loading document…</p>
        )}
        <div ref={pagesRef} className="w-max min-w-full" />
      </div>
    </div>
  );
};

export default PdfViewer;
