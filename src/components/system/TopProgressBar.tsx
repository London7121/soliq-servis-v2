import { useEffect, useState } from 'react';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { useNavigation } from 'react-router';

/**
 * Ekran tepasidagi ingichka yuklanish chizig'i.
 * Sahifa almashayotganda yoki backendga so'rov ketayotganda ko'rinadi
 * (eski versiyadagi to'liq ekranli loader o'rniga — kontentni to'smaydi).
 */
export function TopProgressBar() {
  const navigation = useNavigation();
  const fetching = useIsFetching();
  const mutating = useIsMutating();
  const active = navigation.state !== 'idle' || fetching > 0 || mutating > 0;

  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (active) {
      setVisible(true);
      setWidth(15);
      const timer = window.setInterval(() => {
        // Sekinlashib boruvchi o'sish — 90% dan oshmaydi
        setWidth((w) => (w < 90 ? w + (90 - w) * 0.12 : w));
      }, 200);
      return () => window.clearInterval(timer);
    }

    setWidth(100);
    const hide = window.setTimeout(() => {
      setVisible(false);
      setWidth(0);
    }, 300);
    return () => window.clearTimeout(hide);
  }, [active]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[2000] h-[3px] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="h-full bg-gradient-to-r from-tilla-400 via-tilla-300 to-firuza-300 shadow-[0_0_10px_rgba(210,162,59,0.6)] transition-[width] duration-300 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
