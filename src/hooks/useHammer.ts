import { useEffect, useRef, type RefObject } from 'react';
import Hammer from 'hammerjs';

export type HammerGestureHandlers = Partial<{
  tap: (event: HammerInput) => void;
  doubletap: (event: HammerInput) => void;
  press: (event: HammerInput) => void;
  pressup: (event: HammerInput) => void;
  pan: (event: HammerInput) => void;
  panstart: (event: HammerInput) => void;
  panmove: (event: HammerInput) => void;
  panend: (event: HammerInput) => void;
  panleft: (event: HammerInput) => void;
  panright: (event: HammerInput) => void;
  panup: (event: HammerInput) => void;
  pandown: (event: HammerInput) => void;
  swipe: (event: HammerInput) => void;
  swipeleft: (event: HammerInput) => void;
  swiperight: (event: HammerInput) => void;
  swipeup: (event: HammerInput) => void;
  swipedown: (event: HammerInput) => void;
  pinch: (event: HammerInput) => void;
  rotate: (event: HammerInput) => void;
}>;

export type UseHammerOptions = HammerOptions & {
  enabled?: boolean;
};

export const useHammer = <T extends HTMLElement>(
  handlers: HammerGestureHandlers,
  options: UseHammerOptions = {},
): RefObject<T | null> => {
  const ref = useRef<T | null>(null);
  const handlersRef = useRef(handlers);
  const optionsRef = useRef(options);
  handlersRef.current = handlers;
  optionsRef.current = options;

  const { enabled = true } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    const { enabled: _enabled, ...hammerOptions } = optionsRef.current;
    const manager = new Hammer(element, hammerOptions);

    const subscriptions = (
      Object.entries(handlersRef.current) as [keyof HammerGestureHandlers, ((event: HammerInput) => void) | undefined][]
    )
      .filter((entry): entry is [keyof HammerGestureHandlers, (event: HammerInput) => void] => Boolean(entry[1]))
      .map(([eventName, handler]) => {
        const wrapped = (event: HammerInput) => handler(event);
        manager.on(eventName, wrapped);
        return { eventName, wrapped };
      });

    return () => {
      subscriptions.forEach(({ eventName, wrapped }) => {
        manager.off(eventName, wrapped);
      });
      manager.destroy();
    };
  }, [enabled]);

  return ref;
};
