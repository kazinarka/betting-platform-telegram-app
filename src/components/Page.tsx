import { useNavigate } from 'react-router-dom';
import { backButton } from '@telegram-apps/sdk-react';
import { PropsWithChildren, useEffect } from 'react';
import { NavBar } from '@/features/navBar';

export function Page({ children, back = true, navBar = true }: PropsWithChildren<{
  navBar?: boolean;
  back?: boolean
}>) {
  const navigate = useNavigate();

  useEffect(() => {
    if (back) {
      backButton.show();
      return backButton.onClick(() => {
        navigate(-1);
      });
    }
    backButton.hide();
  }, [back]);

  return <>
    {children}
    {navBar && <NavBar />}
  </>;
}