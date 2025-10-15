import { HashbrownProvider } from "@hashbrownai/react";


export function Providers({children}) {
    const url = "http://localhost:5000/api/chat"
  return (
    <HashbrownProvider url={url}>
      {children}
    </HashbrownProvider>
  )
}