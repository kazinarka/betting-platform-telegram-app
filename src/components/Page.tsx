import { useNavigate } from 'react-router-dom';
import { backButton } from '@telegram-apps/sdk-react';
import { PropsWithChildren, useEffect } from 'react';
import { NavBar } from '@/features/NavBar';

export type PageProps = PropsWithChildren<{
  hasNavBar?: boolean;
  hasBackButton?: boolean
}>

export function Page({ children, hasBackButton = true, hasNavBar = true }: PageProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (hasBackButton) {
      backButton.show();

      return backButton.onClick(() => {
        navigate(-1);
      });
    }

    backButton.hide();
  }, [hasBackButton]);

  return (
    <>
      {children}
      {hasNavBar && <NavBar />}
    </>
  );
}