import React from "react";

export const Container: React.FC<{children: React.ReactNode[], className: string}> = ({children, className}) => {
  return (
    <div className={className}>
      {children}
    </div>
  )
}