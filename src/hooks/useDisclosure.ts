import { useCallback, useState } from 'react';

/** Small accessible disclosure state for menus and expandable navigation groups. */
export function useDisclosure(initial = false) {
  const [isOpen,setIsOpen] = useState(initial);
  const open = useCallback(() => setIsOpen(true),[]);
  const close = useCallback(() => setIsOpen(false),[]);
  const toggle = useCallback(() => setIsOpen(value => !value),[]);
  return {isOpen,open,close,toggle};
}
