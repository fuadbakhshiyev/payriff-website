import { useRef, type DragEvent, type MouseEvent, type PointerEvent } from "react";

/** Mouse dragging for a horizontally scrolling row; touch and trackpads scroll natively. */
export function useDragScroll<T extends HTMLElement>() {
  const drag = useRef<{ x: number; left: number; lastX: number; lastTime: number; speed: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const end = (event: PointerEvent<T>) => {
    const state = drag.current;
    const node = event.currentTarget;
    drag.current = null;
    if (!state?.moved) return;
    suppressClick.current = true;
    const speed = event.timeStamp - state.lastTime < 80 ? state.speed : 0;
    const [first, second] = node.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    // Throw the row and settle on the nearest card.
    node.scrollTo({ left: Math.round((node.scrollLeft - speed * 260) / step) * step, behavior: "smooth" });
    setTimeout(() => {
      if (!drag.current) delete node.dataset.dragging;
    }, 700);
  };

  return {
    onPointerDown(event: PointerEvent<T>) {
      suppressClick.current = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const { clientX: x, timeStamp } = event;
      drag.current = { x, left: event.currentTarget.scrollLeft, lastX: x, lastTime: timeStamp, speed: 0, moved: false };
    },
    onPointerMove(event: PointerEvent<T>) {
      const state = drag.current;
      const node = event.currentTarget;
      if (!state) return;
      const { clientX: x, timeStamp } = event;
      if (!state.moved) {
        if (Math.abs(x - state.x) < 5) return;
        state.moved = true;
        node.setPointerCapture(event.pointerId);
        node.dataset.dragging = "";
      }
      node.scrollLeft = state.left - (x - state.x);
      const elapsed = timeStamp - state.lastTime;
      if (elapsed > 0) state.speed = 0.7 * ((x - state.lastX) / elapsed) + 0.3 * state.speed;
      state.lastX = x;
      state.lastTime = timeStamp;
    },
    onPointerUp: end,
    onPointerCancel: end,
    onDragStart: (event: DragEvent<T>) => event.preventDefault(),
    onClickCapture(event: MouseEvent<T>) {
      if (!suppressClick.current) return;
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };
}
