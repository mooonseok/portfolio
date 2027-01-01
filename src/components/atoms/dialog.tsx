import type { ComponentPropsWithRef } from 'react';

export function Dialog(props: ComponentPropsWithRef<'dialog'>) {
  return <dialog {...props} />;
}
