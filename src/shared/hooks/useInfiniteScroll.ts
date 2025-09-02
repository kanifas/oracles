import { useEffect, useRef, useCallback } from 'react';

export const useInfiniteScroll = (onLoadMore: () => void, hasMore: boolean, isLoading: boolean) => {
  const currentElementRef = useRef<HTMLElement | null>(null);
  const loadTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isObservingRef = useRef(false);
  const initialLoadRef = useRef(true);
  const lastScrollYRef = useRef(typeof window !== 'undefined' ? window.scrollY : 0);

  const stateRef = useRef({
    hasMore,
    isLoading,
    onLoadMore
  });

  useEffect(() => {
    stateRef.current = {
      hasMore,
      isLoading,
      onLoadMore
    };
  }, [hasMore, isLoading, onLoadMore]);

  // Проверка положения элемента
  const checkElementPosition = useCallback(() => {
    if (!currentElementRef.current) return;

    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY > lastScrollYRef.current;
    lastScrollYRef.current = currentScrollY;

    // Пропускаем первую проверку после монтирования
    if (initialLoadRef.current) {
      initialLoadRef.current = false;
      return;
    }

    if (!isScrollingDown) return;

    const rect = currentElementRef.current.getBoundingClientRect();
    const distanceFromTop = rect.top;

    if (distanceFromTop < 250 && rect.width > 0 && rect.height > 0) {
      const currentState = stateRef.current;
      if (currentState.hasMore && !currentState.isLoading && !loadTimeoutRef.current) {
        loadTimeoutRef.current = setTimeout(() => {
          currentState.onLoadMore();
          loadTimeoutRef.current = null;
        }, 300);
      }
    }
  }, []);

  const setupObserver = useCallback((element: HTMLElement | null) => {
    if (!element) return;

    // Очищаем предыдущие обработчики если они есть
    if (isObservingRef.current) {
      window.removeEventListener('scroll', checkElementPosition);
      window.removeEventListener('resize', checkElementPosition);
      isObservingRef.current = false;
    }

    currentElementRef.current = element;

    // Проверяем размер элемента
    const checkElementSize = () => {
      const rect = element.getBoundingClientRect();

      if (rect.width > 0 && rect.height > 0) {
        // Сбрасываем флаг первоначальной загрузки при каждом новом элементе
        initialLoadRef.current = true;
        lastScrollYRef.current = window.scrollY;

        // Вешаем обработчики на скролл и ресайз
        window.addEventListener('scroll', checkElementPosition, { passive: true });
        window.addEventListener('resize', checkElementPosition, { passive: true });
        isObservingRef.current = true;

        // Первоначальная проверка (будет пропущена из-за initialLoadRef)
        checkElementPosition();

      } else {
        console.log('⏳ Элемент еще не готов, повторная проверка через 100ms');
        setTimeout(checkElementSize, 100);
      }
    };

    checkElementSize();
  }, [checkElementPosition]);

  // Очистка
  useEffect(() => {
    return () => {
      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
      if (isObservingRef.current) {
        window.removeEventListener('scroll', checkElementPosition);
        window.removeEventListener('resize', checkElementPosition);
      }
    };
  }, [checkElementPosition]);

  return { setupObserver };
};
